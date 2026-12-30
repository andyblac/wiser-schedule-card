import { days, MAX_SCHEDULE_SLOTS_PER_DAY, SPECIAL_TIMES } from '../const';
import type { Schedule, ScheduleDay, ScheduleSlot } from '../types';
import type { HomeAssistant } from 'custom-card-helpers';
import { localizeForHass } from '../localize/localize';

export class ScheduleImportError extends Error {
  public cause?: unknown;

  constructor(
    message: string,
    public translationKey = 'wiser.import.invalid_file',
    public placeholders: Record<string, string> = {},
  ) {
    super(message);
  }
}

export function scheduleImportErrorMessage(hass: HomeAssistant | undefined, error: unknown): string {
  // Keep parser/API diagnostics in English; show translated validation text in the dialog.
  console.error('Unable to import Wiser schedule', (error as ScheduleImportError)?.cause || error);
  if (error instanceof ScheduleImportError) {
    const key = error.translationKey;
    const text = key.startsWith('ui.') ? hass?.localize(key, error.placeholders) : localizeForHass(hass, key);
    if (text && text !== key) return text;
  }
  return localizeForHass(hass, 'wiser.import.invalid_file');
}

export function scheduleExportName(name: string, type = ''): string {
  const safeName = name.replace(/[^a-z0-9_-]/gi, '_') || 'schedule';
  const safeType = type.replace(/[^a-z0-9_-]/gi, '_');
  return `${safeType ? `${safeType}-` : ''}${safeName}.json`;
}

export function scheduleExportJson(schedule: Schedule): string {
  const passiveRange = schedule.PassiveRange === true;
  const passiveControl = schedule.PassiveControl === true;
  const passiveData = passiveRange || passiveControl;
  const scheduleData = schedule.ScheduleData.map((day) => ({
    day: day.day,
    slots: day.slots.map((slot) => {
      const specialTime = SPECIAL_TIMES.includes(slot.SpecialTime)
        ? slot.SpecialTime
        : SPECIAL_TIMES.includes(slot.Time)
          ? slot.Time
          : '';
      return {
        Time: specialTime || slot.Time,
        Setpoint: slot.Setpoint,
        ...(passiveData ? { UpperSetpoint: slot.UpperSetpoint } : {}),
        ...(passiveControl
          ? {
              PassiveScheduled: Boolean(slot.PassiveScheduled),
              PassiveMode: slot.PassiveMode,
              PassiveStrategy: slot.PassiveStrategy,
            }
          : {}),
        SpecialTime: specialTime,
      };
    }),
  }));
  return JSON.stringify(
    {
      format: 'wiser-schedule',
      version: passiveData ? 2 : 1,
      schedule: {
        Name: schedule.Name,
        Type: schedule.Type,
        SubType: schedule.SubType,
        ...(passiveRange ? { PassiveRange: true } : {}),
        ...(passiveControl ? { PassiveControl: true } : {}),
        ScheduleData: scheduleData,
      },
    },
    null,
    2,
  );
}

export function importScheduleFile(text: string, target: Schedule): Schedule {
  let file;
  try {
    file = JSON.parse(text);
  } catch (cause) {
    const error = new ScheduleImportError('Invalid Wiser schedule JSON.');
    error.cause = cause;
    throw error;
  }
  if (!file || file.format !== 'wiser-schedule' || ![1, 2].includes(file.version))
    throw new ScheduleImportError('Unsupported schedule file.', 'wiser.import.invalid_file');
  const source = file.schedule;
  const kind = (target.SubType || target.Type).toLowerCase();
  if (!source || (source.SubType || source.Type)?.toLowerCase() !== kind)
    throw new ScheduleImportError('This file is for a different schedule type.', 'wiser.import.wrong_type');
  const passiveRange = file.version === 2 && source.PassiveRange === true;
  const passiveControl = file.version === 2 && source.PassiveControl === true;
  const passiveData = passiveRange || passiveControl;
  if (passiveData && kind !== 'heating')
    throw new ScheduleImportError('Passive scheduling requires a heating schedule.', 'wiser.import.heating_required');
  if (passiveRange && !passiveControl && target.PassiveRange !== true)
    throw new ScheduleImportError(
      'This schedule does not use a Passive Mode temperature range.',
      'wiser.import.passive_unsupported',
    );
  if (passiveControl && target.Capabilities?.PassiveControl !== true)
    throw new ScheduleImportError(
      'This Wiser integration does not support Passive Mode scheduling.',
      'wiser.import.passive_unsupported',
    );
  if (!Array.isArray(source.ScheduleData) || source.ScheduleData.length !== 7)
    throw new ScheduleImportError('The file must contain all seven days.', 'wiser.import.week_required');
  const seen = new Set<string>();
  let count = 0;
  const data: ScheduleDay[] = source.ScheduleData.map((day) => {
    if (
      !days.includes(day.day) ||
      seen.has(day.day) ||
      !Array.isArray(day.slots) ||
      day.slots.length > MAX_SCHEDULE_SLOTS_PER_DAY
    )
      throw new ScheduleImportError('Invalid schedule days or slots.', 'wiser.import.invalid_periods');
    seen.add(day.day);
    const times = new Set<string>();
    return {
      day: day.day,
      slots: day.slots.map((slot) => {
        const timeSpecial = SPECIAL_TIMES.includes(slot.Time) ? slot.Time : '';
        const fieldSpecial = SPECIAL_TIMES.includes(slot.SpecialTime) ? slot.SpecialTime : '';
        if ((slot.SpecialTime && !fieldSpecial) || (timeSpecial && fieldSpecial && timeSpecial !== fieldSpecial))
          throw new ScheduleImportError('Invalid special time.', 'wiser.import.invalid_special_time');
        const specialTime = fieldSpecial || timeSpecial;
        const special = Boolean(specialTime);
        const time = specialTime || slot.Time;
        if (
          (!special && !/^([01]\d|2[0-3]):[0-5]\d$/.test(slot.Time)) ||
          (special && !['lighting', 'shutters'].includes(kind)) ||
          times.has(time)
        )
          throw new ScheduleImportError('Invalid or duplicate slot time.', 'wiser.import.invalid_time');
        times.add(time);
        const value = String(slot.Setpoint);
        const number = Number(value);
        const valid =
          kind === 'heating'
            ? Number.isFinite(number) && (number === -20 || (number >= 5 && number <= 30))
            : ['lighting', 'shutters'].includes(kind)
              ? Number.isFinite(number) && number >= 0 && number <= 100
              : ['On', 'Off'].includes(value);
        if (!valid) throw new ScheduleImportError('Invalid schedule setting.', 'wiser.import.invalid_setting');
        const result: ScheduleSlot = { Time: time, Setpoint: value, SpecialTime: specialTime };
        if (passiveData) {
          const scheduled = passiveControl ? slot.PassiveScheduled : false;
          const hasUpper = slot.UpperSetpoint !== undefined && slot.UpperSetpoint !== null && slot.UpperSetpoint !== '';
          const upper = Number(slot.UpperSetpoint);
          if (
            (passiveRange && !passiveControl && !hasUpper) ||
            (passiveControl && typeof scheduled !== 'boolean') ||
            (hasUpper && (!Number.isFinite(upper) || (upper !== -20 && (upper < 5 || upper > 30)) || upper < number)) ||
            (scheduled &&
              (!hasUpper ||
                typeof slot.PassiveMode !== 'boolean' ||
                !['modulating', 'temperature_limiter'].includes(slot.PassiveStrategy)))
          )
            throw new ScheduleImportError('Invalid passive schedule setting.', 'wiser.import.invalid_passive_setting');
          if (hasUpper) result.UpperSetpoint = upper;
          if (passiveControl) {
            result.PassiveScheduled = scheduled;
            if (scheduled) {
              result.PassiveMode = slot.PassiveMode;
              result.PassiveStrategy = slot.PassiveStrategy;
            }
          }
        }
        count++;
        return result;
      }),
    };
  });
  if (!count) throw new ScheduleImportError('The schedule has no time slots.', 'wiser.import.empty_schedule');
  const imported = { ...target, ScheduleData: data };
  if (passiveControl) {
    imported.PassiveControl = true;
    imported.PassiveRange = true;
    imported.PassiveRangeType ??= 'scheduled';
    imported.MinUpperSetpoint ??= 5;
    imported.MaxUpperSetpoint ??= 30;
  } else if (passiveRange) {
    delete imported.PassiveControl;
    imported.PassiveRange = true;
  } else {
    delete imported.PassiveControl;
    delete imported.PassiveRange;
    delete imported.PassiveRangeType;
    delete imported.MinUpperSetpoint;
    delete imported.MaxUpperSetpoint;
  }
  return imported;
}
