import { HomeAssistant, NumberFormat, TimeFormat } from 'custom-card-helpers';
import type { Schedule } from '../types';
import { localizeForHass } from '../localize/localize';
import { formatScheduleValue } from './format-number';
import { formatTime } from './date-time/format_time';

/** Format hub wall-clock values without changing schedule data or shifting their day. */
export function formatScheduleChangeTime(hass: HomeAssistant, date: string, time: string): string {
  const locale = hass.locale || {
    language: hass.language || hass.selectedLanguage || 'en',
    number_format: NumberFormat.language,
    time_format: TimeFormat.system,
  };
  const [hour, minute] = time.split(':').map(Number);
  // A fixed local date preserves the programmed clock time, including on DST transition days.
  const clock = formatTime(new Date(2000, 0, 1, hour, minute), locale);
  const day = new Intl.DateTimeFormat(locale.language, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(date + 'T00:00:00Z'));
  return `${day} · ${clock}`;
}

export function formatScheduleSetting(
  hass: HomeAssistant,
  schedule: Schedule,
  kind: string,
  setpoint: string | number,
): string {
  // Presets are user text, even when a name matches a standard state such as "On".
  if (schedule.PresetOptions?.some((preset) => preset.name.toLowerCase() === String(setpoint).toLowerCase())) {
    return String(setpoint);
  }
  const state = String(setpoint).toLowerCase();
  if (state === 'unknown') return localizeForHass(hass, 'wiser.heating.unknown');
  if (state === 'unavailable') return localizeForHass(hass, 'wiser.moments.unavailable');
  if (schedule.Type.toLowerCase() === 'onoff' && ['on', 'off'].includes(state)) {
    return localizeForHass(hass, `wiser.labels.${state}`);
  }
  if (kind === 'heating' && Number(setpoint) === -20) {
    return localizeForHass(hass, 'wiser.editor.frost_protection');
  }
  const unit = ['heating', 'hotwater'].includes(kind) ? '°C' : ['lighting', 'shutters'].includes(kind) ? '%' : '';
  return formatScheduleValue(hass, setpoint, unit);
}

/** Translate presentation labels only; API type identifiers remain untouched. */
export function scheduleTypeLabel(hass: HomeAssistant | undefined, type: string, subtype?: string): string {
  const kind = (subtype || type).replace(/[ _-]/g, '').toLowerCase();
  const native = (
    {
      heating: 'component.climate.entity_component._.state_attributes.hvac_action.state.heating',
      lighting: 'panel.light',
      shutters: 'ui.panel.lovelace.editor.features.types.area-controls.controls_options.cover-shutter',
      onoff: 'ui.card.water_heater.on_off',
    } as Record<string, string>
  )[kind];
  if (native) {
    const translated = hass?.localize(native);
    if (translated && translated !== native) return translated;
  }
  if (['heating', 'hotwater', 'lighting', 'shutters', 'onoff'].includes(kind)) {
    return localizeForHass(hass, `wiser.home.${kind}`);
  }
  // Unknown API types have no known translation; preserve the original identifier.
  return subtype || type;
}
