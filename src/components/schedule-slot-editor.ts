import { customElement } from './register-element';
/* eslint-disable @typescript-eslint/explicit-module-boundary-types */
/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-non-null-assertion */
import { LitElement, html, css, TemplateResult, CSSResultGroup } from 'lit';
import { property, state } from 'lit/decorators.js';
import { HomeAssistant } from 'custom-card-helpers';
import { nativeControlStyle } from '../styles';
import { mdiRadiatorOff, mdiUnfoldMoreVertical } from '@mdi/js';
import type {
  WiserScheduleCardConfig,
  ScheduleSlot,
  Schedule,
  ScheduleDay,
  SunTimes,
  ScheduleTimelineRow,
  ScheduleTimelinePeriod,
} from '../types';
import {
  color_map,
  find_previous_slot,
  getLocale,
  get_end_time,
  get_setpoint,
  isHex,
  stringTimeToSeconds,
} from '../helpers';
import {
  HEATING_TYPES,
  MAX_SCHEDULE_SLOTS_PER_DAY,
  SEC_PER_DAY,
  day_short_width,
  days,
  DefaultSetpoint,
  SetpointUnits,
  SPECIAL_TIMES,
  SUPPORT_SPECIAL_TIMES,
  SPECIAL_DAYS,
  weekdays,
  weekends,
} from '../const';
import './dialog-delete-confirm';
import { roundTime, stringToTime, timeToString, timeToStringShort } from '../data/date-time/time';
import { formatTime } from '../data/date-time/format_time';
import { stringToDate } from '../data/date-time/string_to_date';
import './variable-slider';
import './time-bar';
import { localizeForHass } from '../localize/localize';
import { formatScheduleValue } from '../data/format-number';

@customElement('wiser-schedule-slot-editor')
export class ScheduleSlotEditor extends LitElement {
  private localize(key: string, search = '', replace = ''): string {
    return localizeForHass(this.hass, key, search, replace);
  }
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) config?: WiserScheduleCardConfig;

  @property({ attribute: false }) schedule?: Schedule;
  @property({ attribute: false }) timelineRows?: ScheduleTimelineRow[];
  @property() timelineTimeZone = 'UTC';
  @property({ attribute: false }) suntimes?: SunTimes;

  @property({ attribute: false }) editMode = false;
  @property({ attribute: false }) editable = false;
  @property({ attribute: false }) compactCopyPlacement = false;

  @state() _activeSlot = -99;
  @state() _activeDay = '';
  @state() _show_short_days = false;
  @state() _dropDay = '';
  @state() private _editingBoundary?: { day: ScheduleDay; index: number; end: boolean };
  @state() private _dragGhost?: {
    left: number;
    top: number;
    width: number;
    height: number;
    background: string;
    colour: string;
    label: string;
    valid: boolean;
  };

  schedule_type?: string = HEATING_TYPES[0];
  activeMarker: number | null = 0;
  isDragging = false;
  currentTime = 0;
  timer = 0;
  timeout = 0;
  zoomFactor = 1;

  @state() rangeMin = 0; //lower bound of zoomed timeframe

  @state() rangeMax: number = SEC_PER_DAY; //upper bound of zoomed timeframe

  @state() stepSize = 5;

  constructor() {
    super();
    this.initialise();
  }

  async initialise(): Promise<boolean> {
    if (this.schedule) {
      this.schedule_type = this.schedule.Type;
    }
    return true;
  }

  protected shouldUpdate(): boolean {
    if (!this.editMode) {
      this._activeSlot = -99;
      this._activeDay = '';
      this._editingBoundary = undefined;
    }
    return true;
  }

  public clearSelection(): void {
    this._activeSlot = -99;
    this._activeDay = '';
    this._dropDay = '';
    this._editingBoundary = undefined;
    this._dragGhost = undefined;
    this.isDragging = false;
  }

  public selectPeriod(day: string, slot: number): void {
    const scheduleDay = this.schedule?.ScheduleData.find((item) => item.day === day);
    if (!this.editMode || !scheduleDay || slot < 0 || slot >= scheduleDay.slots.length) return;
    this._activeDay = day;
    this._activeSlot = slot;
  }

  private get scheduleTypeKey(): string {
    for (const type of [this.schedule_type, this.schedule?.SubType, this.schedule?.Type]) {
      const supported = HEATING_TYPES.find((candidate) => candidate.toLowerCase() === type?.toLowerCase());
      if (supported) return supported;
    }
    return HEATING_TYPES[0];
  }

  private get passiveTemperatureRange(): boolean {
    return Boolean(this.schedule?.PassiveRange && this.scheduleTypeKey === 'Heating');
  }

  private get supportsScheduledPassiveControl(): boolean {
    return Boolean(this.schedule?.Capabilities?.PassiveControl && this.scheduleTypeKey === 'Heating');
  }

  private effectivePassiveMode(slot?: ScheduleSlot): boolean {
    if (!slot) return false;
    return slot.PassiveScheduled ? Boolean(slot.PassiveMode) : Boolean(this.schedule?.PassiveControlDefaults?.Enabled);
  }

  private effectivePassiveStrategy(slot?: ScheduleSlot): NonNullable<ScheduleSlot['PassiveStrategy']> {
    return slot?.PassiveStrategy || this.schedule?.PassiveControlDefaults?.Strategy || 'modulating';
  }

  private enableScheduledPassiveControl(slot: ScheduleSlot): void {
    if (!this.schedule) return;
    // Once the schedule controls the room switch, inherited periods must keep
    // their existing mode instead of following the last period's live state.
    for (const day of this.schedule.ScheduleData) {
      for (const item of day.slots) {
        if (item.PassiveScheduled) continue;
        const enabled = this.effectivePassiveMode(item);
        const strategy = this.effectivePassiveStrategy(item);
        item.PassiveScheduled = true;
        item.PassiveMode = enabled;
        item.PassiveStrategy = strategy;
        item.UpperSetpoint ??= item.Setpoint;
      }
    }
    slot.PassiveScheduled = true;
    slot.UpperSetpoint ??= slot.Setpoint;
    this.schedule.PassiveRange = true;
    this.schedule.PassiveRangeType ??= 'scheduled';
    this.schedule.MinUpperSetpoint ??= 5;
    this.schedule.MaxUpperSetpoint ??= 30;
    this.schedule.PassiveControl = true;
  }

  private updateScheduledPassiveControl(value: 'off' | NonNullable<ScheduleSlot['PassiveStrategy']>): void {
    const slot = this.activeSlot();
    if (!slot || !this.schedule || !this.supportsScheduledPassiveControl) return;
    const strategy = value === 'off' ? this.effectivePassiveStrategy(slot) : value;
    this.enableScheduledPassiveControl(slot);
    slot.PassiveMode = value !== 'off';
    slot.PassiveStrategy = strategy;
    this.dispatchEvent(new CustomEvent('scheduleChanged', { detail: { schedule: this.schedule } }));
    this.requestUpdate();
  }

  private scheduledPassiveOffTemperature(slot: ScheduleSlot): string | number {
    return slot.PassiveStrategy === 'temperature_limiter' ? slot.Setpoint : (slot.UpperSetpoint ?? slot.Setpoint);
  }

  public get canAddPeriod(): boolean {
    if (!this.editMode || !this._activeDay || this._activeSlot < -1) return false;
    const day = this.schedule?.ScheduleData.find((item) => item.day === this._activeDay);
    return Boolean(day && day.slots.length < MAX_SCHEDULE_SLOTS_PER_DAY);
  }

  public get canDeletePeriod(): boolean {
    return Boolean(this.editMode && this._activeDay && this._activeSlot >= 0);
  }

  public addPeriod(): void {
    if (this.canAddPeriod) this._addSlot();
  }

  public deletePeriod(): void {
    if (this.canDeletePeriod) this._removeSlot();
  }

  protected updated(): void {
    this.dispatchEvent(
      new CustomEvent('period-state', {
        detail: { canAdd: this.canAddPeriod, canDelete: this.canDeletePeriod },
      }),
    );
  }

  render(): TemplateResult {
    const fullWidth = parseFloat(getComputedStyle(this).getPropertyValue('width'));
    this._show_short_days = fullWidth < day_short_width;
    if (this.hass && this.config && this.timelineRows) {
      const rows = this.timelineRows;
      const sharedAxis = rows.every((row) => row.end - row.start === rows[0].end - rows[0].start);
      const axis = (row: ScheduleTimelineRow) =>
        html`<div class="wrapper" style="display:flex;height:28px;">
          <div class="day dated">&nbsp;</div>
          <wiser-time-bar
            style="width:100%"
            .hass=${this.hass}
            .rangeStart=${row.start}
            .rangeEnd=${row.end}
            .timeZone=${this.timelineTimeZone}
          ></wiser-time-bar>
        </div>`;
      return html`<div class="slots-wrapper">
        ${rows.map((row) => html` ${this.renderDay({ day: row.id, slots: [] }, row)}${sharedAxis ? '' : axis(row)}`)}
        ${sharedAxis && rows.length ? axis(rows[0]) : ''}
      </div>`;
    }
    if (!this.hass || !this.config || !this.suntimes || !this.schedule) return html``;
    return html`
            <div class = "slots-wrapper">
                ${days.map((day) =>
                  this.renderDay(
                    this.schedule!.ScheduleData.filter((rday) => rday.day == day)[0]
                      ? this.schedule!.ScheduleData.filter((rday) => rday.day == day)[0]
                      : { day: day, slots: [] },
                  ),
                )}
                <div class="wrapper" style="display:flex; height:28px;">
                    <div class="day  ${this._show_short_days ? 'short' : ''}">&nbsp;</div>
                        <wiser-time-bar style="width:100%"
                            .hass=${this.hass}
                            ></wiser-time-bar>
                    </div>
                </div>
            </div>
            ${
              this.editMode
                ? html`
                    <div class="schedule-editor-area ${this._show_short_days ? 'short' : ''}">
                      ${this.renderSelectedPeriod()}
                    </div>
                  `
                : null
            }
            ${this.editMode ? this.renderCopyDay() : null}
            ${this.editMode ? this.renderBoundaryDialog() : null}
            ${
              this._dragGhost
                ? html`<div
                    class="period-drag-ghost ${this._dragGhost.valid ? 'valid' : ''}"
                    style="left:${this._dragGhost.left}px; top:${this._dragGhost.top}px; width:${this._dragGhost.width}px; height:${this._dragGhost.height}px; background:${this._dragGhost.background}; color:${this._dragGhost.colour};"
                    aria-hidden="true"
                  >
                    ${this._dragGhost.label}
                  </div>`
                : ''
            }
        `;
  }

  renderDay(day: ScheduleDay, row?: ScheduleTimelineRow): TemplateResult {
    const slot: ScheduleSlot = { Time: '23:59', Setpoint: '0', SpecialTime: '' };
    return html`
      <div class="wrapper">
        ${row ? html`<div class="day dated">${row.label}</div>` : this.computeDayLabel(day.day)}
        <div class="outer ${this._dropDay === day.day ? 'drop-target' : ''}" id="${day.day}">
          <div class="wrapper ${this.editMode || this.editable ? 'selectable' : ''}">
            ${
              row
                ? row.periods.map((period, index) =>
                    this.renderSlot({ Time: '00:00', Setpoint: period.setpoint, SpecialTime: '' }, index, day, {
                      ...period,
                      rowStart: row.start,
                      rowEnd: row.end,
                    }),
                  )
                : day.slots.length > 0
                  ? day.slots.map((slot, index) => this.renderSlot(slot, index, day))
                  : this.renderEmptySlot(slot, -1, day, true)
            }
          </div>
        </div>
      </div>
    `;
  }

  renderEmptySlot(slot: ScheduleSlot, index: number, day: ScheduleDay, onlySlot = false) {
    const start_time = '00:00';
    const end_time = slot.Time;
    const setpoint = get_setpoint(day, index, this.schedule!);
    const previousSlot = find_previous_slot(day, this.schedule!);
    const displayedSetpoint =
      previousSlot?.PassiveScheduled && !previousSlot.PassiveMode
        ? this.scheduledPassiveOffTemperature(previousSlot)
        : setpoint;
    const settingLabel = this.computeTemperatureRangeLabel({
      ...slot,
      Setpoint: String(displayedSetpoint),
      UpperSetpoint: previousSlot?.UpperSetpoint,
      PassiveScheduled: previousSlot?.PassiveScheduled,
      PassiveMode: previousSlot?.PassiveMode,
      PassiveStrategy: previousSlot?.PassiveStrategy,
    });
    const fullWidth = parseFloat(getComputedStyle(this).getPropertyValue('width'));
    const inactiveLevel =
      !this.config!.theme_colors &&
      ['Lighting', 'Shutters'].includes(this.schedule_type!) &&
      Number(setpoint) === 0 &&
      !this.hasCustomInactiveLevelColor();
    const colour = this.config!.theme_colors
      ? 'rgba(var(--rgb-primary-color), 0.7)'
      : inactiveLevel
        ? 'var(--secondary-background-color, #eeeeee)'
        : 'rgba(' +
          color_map(
            this,
            this.schedule_type!,
            this.colourSetpoint(displayedSetpoint),
            this.isNativeHotWaterTimer(),
            this.config!,
          ) +
          ')';
    const labelColour =
      this.config!.theme_colors || inactiveLevel ? 'var(--primary-text-color)' : this.contrastColour(colour);
    const width = ((stringTimeToSeconds(end_time) - stringTimeToSeconds(start_time)) / SEC_PER_DAY) * 100;
    const title =
      this.localize('wiser.labels.start') +
      ' - ' +
      start_time +
      '\n' +
      this.localize('wiser.labels.end') +
      ' - ' +
      end_time +
      '\n' +
      this.localize('wiser.labels.setting') +
      ' - ' +
      settingLabel +
      this.passiveControlTitle(previousSlot);
    const label_class = (width / 100) * fullWidth < 35 ? 'setpoint rotate' : 'setpoint';
    return html`
      <div
        id=${day.day + '|-1'}
        class="slot previous ${this.editMode && onlySlot ? 'selectable' : null} ${
          this._activeSlot == index && this._activeDay == day.day ? 'selected' : null
        } ${this.config!.theme_colors ? 'theme-colors' : null} ${inactiveLevel ? 'inactive-level' : null}"
        style="width:${Math.floor(width * 1000) / 1000}%; background:${colour}; --slot-label-color:${labelColour};"
        title="${title}"
        @click=${onlySlot ? this._slotClick : null}
        slot="${-1}"
      >
        <div class="slotoverlay previous">
          <span class="${label_class}">${settingLabel}</span>
        </div>
      </div>
    `;
  }

  renderSlot(
    slot: ScheduleSlot,
    index: number,
    day: ScheduleDay,
    display?: ScheduleTimelinePeriod & { rowStart: number; rowEnd: number },
  ) {
    const start_time = slot.Time;
    const end_time = get_end_time(day, index);
    const setpoint =
      slot.PassiveScheduled && !slot.PassiveMode ? this.scheduledPassiveOffTemperature(slot) : slot.Setpoint;
    const width = display
      ? (100 * (display.end - display.start)) / (display.rowEnd - display.rowStart)
      : ((stringTimeToSeconds(end_time) - stringTimeToSeconds(start_time)) / SEC_PER_DAY) * 100;
    const inactiveLevel =
      !this.config!.theme_colors &&
      ['Lighting', 'Shutters'].includes(this.schedule_type!) &&
      Number(setpoint) === 0 &&
      !this.hasCustomInactiveLevelColor();
    const colour =
      display?.reported === false
        ? 'var(--secondary-background-color, #eeeeee)'
        : this.config!.theme_colors
          ? 'rgba(var(--rgb-primary-color), 0.7)'
          : inactiveLevel
            ? 'var(--secondary-background-color, #eeeeee)'
            : 'rgba(' +
              color_map(
                this,
                this.schedule_type!,
                this.colourSetpoint(setpoint),
                this.isNativeHotWaterTimer(),
                this.config!,
              ) +
              ')';
    const labelColour =
      this.config!.theme_colors || inactiveLevel || display?.reported === false
        ? 'var(--primary-text-color)'
        : this.contrastColour(colour);
    const selected = !display && this._activeSlot == index && this._activeDay == day.day;
    const selectable = !display && (this.editMode || this.editable);
    const selectedBoundary =
      this.editMode && this._activeDay === day.day && (index === this._activeSlot || index === this._activeSlot + 1);
    const movable =
      selected &&
      index < day.slots.length - 1 &&
      !SPECIAL_TIMES.includes(slot.SpecialTime) &&
      !SPECIAL_TIMES.includes(day.slots[index + 1].SpecialTime);
    const fullWidth = parseFloat(getComputedStyle(this).getPropertyValue('width'));
    const label_class = !display && (width / 100) * fullWidth < 35 ? 'setpoint rotate' : 'setpoint';
    const settingLabel = display?.label ?? this.computeTemperatureRangeLabel(slot);
    const title =
      display?.title ??
      this.localize('wiser.labels.start') +
        ' - ' +
        (slot.SpecialTime ? slot.SpecialTime + ' (' + start_time + ')' : start_time) +
        '\n' +
        this.localize('wiser.labels.end') +
        ' - ' +
        end_time +
        '\n' +
        this.localize('wiser.labels.setting') +
        ' - ' +
        settingLabel +
        this.passiveControlTitle(slot);

    return html`
      ${!display && index == 0 && start_time != '00:00' && start_time != '0:00' ? this.renderEmptySlot(slot, -1, day, false) : ''}
      <div
        id=${day.day + '|' + index}
        class="slot ${display?.reported === false ? 'unreported' : ''} ${selectable ? 'selectable' : null} ${selected ? 'selected' : null} ${
          movable ? 'movable' : null
        } ${inactiveLevel ? 'inactive-level' : null}"
        style="width:${Math.floor(width * 1000) / 1000}%; background:${colour}; --slot-label-color:${labelColour};"
        title="${title}"
        role=${display ? 'img' : undefined}
        aria-label=${display ? title : undefined}
        @click=${selectable ? this._slotClick : null}
        @pointerdown=${movable ? (event: PointerEvent) => this._handleSlotPointerStart(event, day, index) : null}
        slot="${index}"
      >
        <div class="slotoverlay ${selectable ? 'selectable' : null}">
          <span class="${label_class}"
            >${!display || (width / 100) * Math.max(0, fullWidth - 140) >= Math.max(70, settingLabel.length * 6) ? settingLabel : ''}</span
          >
        </div>
        ${SPECIAL_TIMES.includes(slot.SpecialTime) && !selectedBoundary ? this.renderSpecialTimeMarker(slot.SpecialTime) : ''}
        ${
          selected
            ? html`
                ${this.renderBoundaryHandle(day, index, false)}
                ${index < day.slots.length - 1 ? this.renderBoundaryHandle(day, index + 1, true) : ''}
              `
            : ''
        }
      </div>
    `;
  }

  private renderBoundaryHandle(day: ScheduleDay, boundary: number, end: boolean): TemplateResult {
    const slot = day.slots[boundary];
    if (SPECIAL_TIMES.includes(slot.SpecialTime) || stringToTime(slot.Time) === 0) {
      return this.renderTooltip(day, boundary, end);
    }
    return html`
      <div
        class=${end ? 'handle end-handle' : 'handle'}
        data-boundary=${boundary}
        @click=${(event: Event) => event.stopPropagation()}
        @pointerdown=${this._handlePointerStart}
      >
        <div class="button-holder">
          <ha-icon-button
            class="time-handle"
            .label=${this.localize(end ? 'wiser.labels.end' : 'wiser.labels.start')}
            .path=${mdiUnfoldMoreVertical}
            @click=${(event: Event) => event.stopPropagation()}
          ></ha-icon-button>
        </div>
      </div>
      ${this.renderTooltip(day, boundary, end)}
    `;
  }

  private renderSpecialTimeMarker(specialTime: string): TemplateResult {
    const label = this.localize(`wiser.labels.${specialTime.toLowerCase()}`);
    return html`<span class="special-time-marker" role="img" aria-label=${label} title=${label}>
      <ha-icon
        icon="hass:${specialTime === SPECIAL_TIMES[0] ? 'weather-sunny' : 'weather-night'}"
        aria-hidden="true"
      ></ha-icon>
    </span>`;
  }

  private contrastColour(colour: string): string {
    const values = colour
      .match(/[\d.]+/g)
      ?.slice(0, 3)
      .map(Number);
    if (!values || values.length < 3) return 'var(--primary-text-color)';
    const [red, green, blue] = values.map((value) => {
      const channel = value / 255;
      return channel <= 0.04045 ? channel / 12.92 : Math.pow((channel + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue > 0.42 ? '#1c1c1c' : '#ffffff';
  }

  private activeSlot(): ScheduleSlot | undefined {
    if (!this._activeDay || this._activeSlot < 0) return undefined;
    return this.schedule?.ScheduleData.find((day) => day.day === this._activeDay)?.slots[this._activeSlot];
  }

  private presetOption(setpoint: string | number) {
    const name = String(setpoint).toLocaleLowerCase();
    return this.schedule?.PresetOptions?.find((preset) => preset.name.toLocaleLowerCase() === name);
  }

  private setpointTemperature(setpoint: string | number): number {
    return this.presetOption(setpoint)?.temperature ?? Number(setpoint);
  }

  private colourSetpoint(setpoint: string | number): string {
    return String(this.presetOption(setpoint)?.temperature ?? setpoint);
  }

  private isNativeHotWaterTimer(): boolean {
    return (
      this.scheduleTypeKey === 'OnOff' &&
      (Math.abs(Number(this.schedule?.Id)) === 1000 || this.schedule?.SubType?.toLowerCase() === 'hotwater')
    );
  }

  private hasCustomInactiveLevelColor(): boolean {
    const color =
      this.scheduleTypeKey === 'Lighting' ? this.config?.lighting_off_color : this.config?.shutter_closed_color;
    return isHex(color || '');
  }

  private boundaryLimits(slots: ScheduleSlot[], index: number): { min: number; max: number } {
    const step = this.stepSize * 60;
    const previous = slots[index - 1];
    const next = slots[index + 1];
    return {
      min: previous ? (Math.ceil(stringToTime(previous.Time) / step) + 1) * step : 0,
      max: next ? (Math.floor(stringToTime(next.Time) / step) - 1) * step : SEC_PER_DAY - step,
    };
  }

  private activePeriodLabel(): string {
    const day = this.schedule?.ScheduleData.find((item) => item.day === this._activeDay);
    const slot = this.activeSlot();
    if (!day || !slot) return '';
    const start = formatTime(stringToDate(timeToString(stringToTime(slot.Time))), getLocale(this.hass!));
    const end = formatTime(
      stringToDate(timeToString(stringToTime(get_end_time(day, this._activeSlot)))),
      getLocale(this.hass!),
    );
    return `${start}–${end}`;
  }

  private async editBoundary(event: Event, day: ScheduleDay, index: number, end: boolean): Promise<void> {
    event.stopPropagation();
    this._editingBoundary = { day, index, end };
    await this.updateComplete;
    this.renderRoot.querySelector<HTMLDialogElement>('.period-time-dialog')?.showModal();
  }

  private renderBoundaryDialog(): TemplateResult | null {
    if (!this._editingBoundary) return null;
    const {
      day: { slots },
      index,
      end,
    } = this._editingBoundary;
    const label = this.localize(end ? 'wiser.labels.end' : 'wiser.labels.start');
    const { min, max } = this.boundaryLimits(slots, index);
    return html`
      <dialog class="period-time-dialog" aria-label=${label} @close=${() => (this._editingBoundary = undefined)}>
        <form
          @submit=${(event: SubmitEvent) => {
            event.preventDefault();
            const form = event.currentTarget as HTMLFormElement;
            const time = new FormData(form).get('time') as string;
            form.closest('dialog')?.close();
            if (stringToTime(time) === stringToTime(slots[index].Time)) return;
            slots[index] = { ...slots[index], Time: time };
            this.dispatchEvent(new CustomEvent('scheduleChanged', { detail: { schedule: this.schedule } }));
            this.requestUpdate();
          }}
        >
          <label>
            ${label}
            <input
              name="time"
              type="time"
              .value=${timeToStringShort(stringToTime(slots[index].Time))}
              min=${timeToStringShort(min)}
              max=${timeToStringShort(max)}
              step=${this.stepSize * 60}
              required
              autofocus
            />
          </label>
          <div class="period-time-actions">
            <button
              type="button"
              @click=${(event: Event) => {
                (event.currentTarget as HTMLElement).closest('dialog')?.close();
              }}
            >
              ${this.localize('wiser.panel.cancel')}
            </button>
            <button type="submit" class="active">${this.localize('wiser.panel.save')}</button>
          </div>
        </form>
      </dialog>
    `;
  }

  renderSelectedPeriod(): TemplateResult {
    const selected = this._activeSlot >= 0;
    return html`
      <section
        class="selected-period ${selected ? '' : 'disabled'}"
        aria-label=${this.localize('wiser.labels.selected_period')}
        aria-disabled=${!selected}
      >
        <div class="selected-period-header">
          <div>
            <h3>${this.localize('wiser.labels.selected_period')}</h3>
            <span>${this.activePeriodLabel() || '\u00a0'}</span>
          </div>
        </div>
        <div class="selected-period-controls">
          ${SUPPORT_SPECIAL_TIMES.includes(this.schedule_type!) ? this.renderSpecialTimeButtons() : null}
          ${this.renderScheduledPassivePeriodControl()} ${this.renderSetPointControl()}
        </div>
      </section>
    `;
  }

  private renderScheduledPassivePeriodControl(): TemplateResult | null {
    if (!this.supportsScheduledPassiveControl) return null;
    const slot = this.activeSlot();
    const enabled = this.effectivePassiveMode(slot);
    const strategy = this.effectivePassiveStrategy(slot);
    const value = enabled ? strategy : 'off';
    return html`
      <div class="editor-control-row state-control-row passive-strategy-row">
        <div class="section-header" aria-disabled=${!slot}>${this.localize('wiser.heating.passive')}</div>
        <div
          class="control-content special-times passive-strategy-controls"
          role="radiogroup"
          aria-label=${this.localize('wiser.heating.passive')}
        >
          ${(['off', 'modulating', 'temperature_limiter'] as const).map(
            (option) =>
              html`<ha-button
                class=${value === option ? 'selected' : ''}
                appearance="plain"
                aria-pressed=${value === option}
                .disabled=${!slot}
                @click=${() => this.updateScheduledPassiveControl(option)}
              >
                ${
                  option === 'off'
                    ? this.localize('wiser.heating.off')
                    : this.localize(`wiser.heating.strategy_${option}`)
                }
              </ha-button>`,
          )}
        </div>
      </div>
    `;
  }

  renderSpecialTimeButtons(): TemplateResult {
    const day = this._activeDay ? this.schedule!.ScheduleData.find((rday) => rday.day === this._activeDay) : null;
    const slot = day?.slots[this._activeSlot];
    const endSlot = day?.slots[this._activeSlot + 1];
    const sunriseSelected = slot?.SpecialTime === 'Sunrise';
    const sunsetSelected = (endSlot || slot)?.SpecialTime === 'Sunset';
    const fixedSelected = !sunriseSelected && !sunsetSelected;
    return html`
      <div class="editor-control-row">
        <div class="section-header" aria-disabled=${!slot}>${this.localize('wiser.labels.time')}</div>
        <div
          class="control-content special-times"
          role="group"
          aria-label=${this.localize('wiser.labels.special_time')}
        >
          <ha-button
            id="fixed"
            class=${fixedSelected ? 'selected' : ''}
            appearance="plain"
            @click=${this._setSpecialTime}
            .disabled=${!slot}
          >
            ${this.localize('wiser.labels.fixed')}
          </ha-button>
          <ha-button
            id="sunrise"
            class=${sunriseSelected ? 'selected' : ''}
            appearance="plain"
            @click=${this._setSpecialTime}
            .disabled=${!slot}
          >
            ${this.localize('wiser.labels.sunrise')}
          </ha-button>
          <ha-button
            id="sunset"
            class=${sunsetSelected ? 'selected' : ''}
            appearance="plain"
            @click=${this._setSpecialTime}
            .disabled=${!slot}
          >
            ${this.localize('wiser.labels.sunset')}
          </ha-button>
        </div>
      </div>
    `;
  }

  renderSetPointControl(): TemplateResult {
    let slots = {};
    if (this.editMode) {
      if (this.schedule!.ScheduleData.filter((day) => day.day == this._activeDay).length > 0) {
        slots = this._activeDay
          ? this.schedule!.ScheduleData.filter((rday) => rday.day == this._activeDay)[0].slots
          : {};
      }
      const scheduleType = this.scheduleTypeKey;
      if (['Heating', 'HotWater'].includes(scheduleType)) {
        const hotWater = scheduleType === 'HotWater';
        const selectedSlot = this._activeSlot >= 0 ? slots![this._activeSlot!] : undefined;
        const scheduledPassiveOff = Boolean(selectedSlot?.PassiveScheduled && !selectedSlot.PassiveMode);
        const setpoint = selectedSlot
          ? scheduledPassiveOff
            ? this.scheduledPassiveOffTemperature(selectedSlot)
            : selectedSlot.Setpoint
          : 0;
        const selectedPreset = hotWater ? this.presetOption(setpoint) : undefined;
        const presetOptions = hotWater ? (this.schedule?.PresetOptions ?? []) : [];
        return html`
          ${
            presetOptions.length
              ? html`
                  <div class="editor-control-row preset-control-row">
                    <div class="section-header" aria-disabled=${this._activeSlot < 0}>
                      ${this.localize('wiser.labels.preset')}
                    </div>
                    <div
                      class="control-content preset-controls"
                      role="radiogroup"
                      aria-label=${this.localize('wiser.labels.preset')}
                    >
                      <label class="preset-choice">
                        <span>${this.localize('wiser.labels.custom_temperature')}</span>
                        <input
                          type="radio"
                          name="scheduled-hot-water-preset"
                          .checked=${this._activeSlot >= 0 && !selectedPreset}
                          .disabled=${this._activeSlot < 0}
                          @change=${() => this._updateSetPoint(this.setpointTemperature(setpoint))}
                        />
                      </label>
                      ${presetOptions.map(
                        (preset) => html`
                          <label class="preset-choice">
                            <ha-icon icon=${preset.icon}></ha-icon>
                            <span>${preset.name}</span>
                            <input
                              type="radio"
                              name="scheduled-hot-water-preset"
                              value=${preset.name}
                              .checked=${selectedPreset?.name === preset.name}
                              .disabled=${this._activeSlot < 0}
                              @change=${() => this._updateSetPoint(preset.name)}
                            />
                          </label>
                        `,
                      )}
                    </div>
                  </div>
                `
              : ''
          }
          <div class="editor-control-row heating-control-row">
            <div class="section-header" aria-disabled=${this._activeSlot < 0}>
              ${
                this.passiveTemperatureRange && !scheduledPassiveOff
                  ? this.localize('wiser.labels.lower_temperature')
                  : this.localize('wiser.labels.temperature')
              }
            </div>
            <div class="control-content temperature-input">
              ${
                hotWater
                  ? ''
                  : html`<button
                      type="button"
                      aria-label=${this.localize('wiser.editor.frost_protection')}
                      class="set-off-button"
                      .disabled=${this._activeSlot < 0}
                      @click=${() =>
                        scheduledPassiveOff ? this._updateScheduledOffTemperature(-20) : this._updateSetPoint('-20')}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${mdiRadiatorOff}></path></svg>
                    </button>`
              }
              <wiser-variable-slider
                .hass=${this.hass}
                min=${hotWater ? (this.schedule?.MinSetpoint ?? 35) : 5}
                max=${hotWater ? (this.schedule?.MaxSetpoint ?? 55) : 30}
                step="0.5"
                value=${this._activeSlot >= 0 ? this.setpointTemperature(setpoint) : 0}
                unit="°C"
                .label=${this.localize('wiser.labels.temperature')}
                .optional=${false}
                .disabled=${this._activeSlot < 0}
                .deferChange=${true}
                @value-input=${(ev: CustomEvent) => {
                  if (scheduledPassiveOff) this._previewScheduledOffTemperature(Number(ev.detail.value));
                  else this._previewSetPoint(Number(ev.detail.value));
                }}
                @value-changed=${(ev: CustomEvent) => {
                  if (scheduledPassiveOff) this._updateScheduledOffTemperature(Number(ev.detail.value));
                  else this._updateSetPoint(Number(ev.detail.value));
                }}
              >
              </wiser-variable-slider>
            </div>
          </div>
          ${
            this.passiveTemperatureRange && !scheduledPassiveOff
              ? html`
                  <div class="editor-control-row heating-control-row">
                    <div class="section-header" aria-disabled=${this._activeSlot < 0}>
                      ${this.localize('wiser.labels.upper_temperature')}
                    </div>
                    <div class="control-content temperature-input">
                      <button
                        type="button"
                        class="set-off-button slider-leading-spacer"
                        disabled
                        aria-hidden="true"
                        tabindex="-1"
                      >
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d=${mdiRadiatorOff}></path></svg>
                      </button>
                      <wiser-variable-slider
                        .hass=${this.hass}
                        min=${this.schedule?.MinUpperSetpoint ?? 5}
                        max=${this.schedule?.MaxUpperSetpoint ?? 30}
                        step="0.5"
                        value=${this._activeSlot >= 0 ? Number(slots![this._activeSlot!].UpperSetpoint ?? 18) : 0}
                        unit="°C"
                        .label=${this.localize('wiser.labels.upper_temperature')}
                        .optional=${false}
                        .disabled=${this._activeSlot < 0}
                        .deferChange=${true}
                        @value-input=${(ev: CustomEvent) => {
                          this._previewUpperSetPoint(Number(ev.detail.value));
                        }}
                        @value-changed=${(ev: CustomEvent) => {
                          this._updateUpperSetPoint(Number(ev.detail.value));
                        }}
                      >
                      </wiser-variable-slider>
                    </div>
                  </div>
                `
              : ''
          }
        `;
      } else if (scheduleType === 'OnOff') {
        return html`
          <div class="editor-control-row state-control-row">
            <div class="section-header" aria-disabled=${this._activeSlot < 0}>
              ${this.localize('wiser.labels.state')}
            </div>
            <div
              class="control-content state-controls"
              role="radiogroup"
              aria-label=${this.localize('wiser.labels.state')}
            >
              ${['Off', 'On'].map(
                (value) => html`
                  <label class="state-choice">
                    <span>${this.localize('wiser.labels.' + value.toLowerCase())}</span>
                    <input
                      type="radio"
                      name="scheduled-state"
                      value=${value}
                      .checked=${this._activeSlot >= 0 && slots[this._activeSlot!].Setpoint === value}
                      .disabled=${this._activeSlot < 0}
                      @change=${() => this._updateSetPoint(value)}
                    />
                  </label>
                `,
              )}
            </div>
          </div>
        `;
      } else if (['Lighting', 'Shutters'].includes(scheduleType)) {
        return html`
          <div class="editor-control-row level-control-row">
            <div class="section-header" aria-disabled=${this._activeSlot < 0}>
              ${this.localize('wiser.labels.level')}
            </div>
            <div class="control-content level-control">
              <wiser-variable-slider
                .hass=${this.hass}
                min="0"
                max="100"
                step="1"
                value=${this._activeSlot >= 0 ? parseFloat(slots![this._activeSlot!].Setpoint) : 0}
                unit="%"
                .label=${this.localize('wiser.labels.level')}
                .minLabel=${scheduleType === 'Shutters' ? this.localize('wiser.labels.closed') : ''}
                .maxLabel=${scheduleType === 'Shutters' ? this.localize('wiser.labels.open') : ''}
                .optional=${false}
                .disabled=${this._activeSlot < 0}
                @value-changed=${(ev: CustomEvent) => this._updateSetPoint(Number(ev.detail.value))}
              ></wiser-variable-slider>
            </div>
          </div>
        `;
      }
      return html``;
    }
    return html``;
  }

  renderCopyDay(): TemplateResult {
    return html`
      <div class="copy-section ${this.compactCopyPlacement ? 'compact' : ''}">
        <div>
          <div class="section-header" aria-disabled=${!this._activeDay}>
            ${
              this._activeDay
                ? this.localize('wiser.actions.copy') +
                  ' ' +
                  this.localize('wiser.days.' + this._activeDay.toLowerCase()) +
                  ' ' +
                  this.localize('wiser.labels.to')
                : this.localize('wiser.actions.copy') + ' ' + this.localize('wiser.labels.to')
            }
          </div>
          <div class="copy-options">
            ${days
              .concat(SPECIAL_DAYS)
              .concat('All')
              .filter((day) => day !== this._activeDay)
              .map((day) => this.renderCopyToButton(day))}
          </div>
        </div>
      </div>
    `;
  }

  renderCopyToButton(day: string): TemplateResult {
    return html`
      <ha-button
        appearance="plain"
        id=${day}
        @click=${this._copyDay}
        .disabled=${this._activeDay == day || !this._activeDay}
      >
        ${
          days.includes(day) && this._show_short_days
            ? this.localize('wiser.days.short.' + day.toLowerCase())
            : this.localize('wiser.days.' + day.toLowerCase())
        }
      </ha-button>
    `;
  }

  private renderTooltip(day: ScheduleDay, index: number, end: boolean): TemplateResult {
    const { Time, SpecialTime } = day.slots[index];
    const special = SPECIAL_TIMES.includes(SpecialTime);
    const time = formatTime(stringToDate(timeToString(stringToTime(Time))), getLocale(this.hass!));
    const label = this.localize(end ? 'wiser.labels.end' : 'wiser.labels.start');
    const { min, max } = this.boundaryLimits(day.slots, index);
    return html`
      <div class=${end ? 'tooltip-container center end-time' : 'tooltip-container center'}>
        ${
          !special && min <= max
            ? html`<button
                type="button"
                class="tooltip"
                aria-label=${`${label} ${time}`}
                aria-haspopup="dialog"
                @pointerdown=${(event: Event) => event.stopPropagation()}
                @click=${(event: Event) => this.editBoundary(event, day, index, end)}
              >
                ${time}
              </button>`
            : html`<div class="tooltip">
                ${
                  special
                    ? html`<ha-icon
                          icon="hass:${SpecialTime === 'Sunrise' ? 'weather-sunny' : 'weather-night'}"
                        ></ha-icon>
                        ${this.localize(`wiser.labels.${SpecialTime.toLowerCase()}`)}`
                    : time
                }
              </div>`
        }
      </div>
    `;
  }

  private _slotClick(ev): void {
    if (this.isDragging) return;
    const target = ev.currentTarget as HTMLElement;
    if (target.id) {
      const day = target.id.split('|')[0];
      const slot = parseInt(target.id.split('|')[1]);
      if (!this.editMode) {
        if (this.editable && slot >= 0)
          this.dispatchEvent(new CustomEvent('period-edit-requested', { detail: { day, slot } }));
        return;
      }
      if (!(slot == this._activeSlot && day == this._activeDay)) {
        this._activeSlot = slot;
        this._activeDay = day;
      } else {
        this._activeSlot = -99;
        this._activeDay = '';
      }
      const myEvent = new CustomEvent('slotClicked', {
        detail: { day: this._activeDay, slot: this._activeSlot },
      });
      this.dispatchEvent(myEvent);
    }
  }

  private _copyDay(ev): void {
    const target = ev.currentTarget;
    const slotData = JSON.stringify(this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots);
    if (days.includes(target.id)) {
      this.schedule!.ScheduleData[days.indexOf(target.id)].slots = JSON.parse(slotData);
    } else if (target.id == SPECIAL_DAYS[0]) {
      weekdays.map((day) => {
        this.schedule!.ScheduleData[days.indexOf(day)].slots = JSON.parse(slotData);
      });
    } else if (target.id == SPECIAL_DAYS[1]) {
      weekends.map((day) => {
        this.schedule!.ScheduleData[days.indexOf(day)].slots = JSON.parse(slotData);
      });
    } else if (target.id == 'All') {
      days.map((day) => {
        this.schedule!.ScheduleData[days.indexOf(day)].slots = JSON.parse(slotData);
      });
    }
    this.requestUpdate();
  }

  _updateSetPoint(setpoint: string | number): void {
    const slot = this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots![this._activeSlot!];
    const upper = Number(slot.UpperSetpoint);
    this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots = Object.assign(
      this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots,
      {
        [this._activeSlot!]: {
          ...this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots![this._activeSlot!],
          Setpoint: setpoint,
          UpperSetpoint:
            this.passiveTemperatureRange && Number.isFinite(upper) && upper < Number(setpoint)
              ? setpoint
              : slot.UpperSetpoint,
        },
      },
    );
    const myEvent = new CustomEvent('scheduleChanged', {
      detail: { schedule: this.schedule },
    });
    this.dispatchEvent(myEvent);
    this.requestUpdate();
  }

  _previewSetPoint(setpoint: string | number): void {
    this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots![this._activeSlot!].Setpoint = String(setpoint);
  }

  private _updateScheduledOffTemperature(setpoint: string | number): void {
    const slot = this.activeSlot();
    if (!slot) return;
    const value = Number(setpoint);
    if (slot.PassiveStrategy === 'temperature_limiter') {
      slot.Setpoint = String(setpoint);
      if (value !== -20 && Number(slot.UpperSetpoint) < value) slot.UpperSetpoint = setpoint;
    } else {
      slot.UpperSetpoint = setpoint;
      if (value === -20 || Number(slot.Setpoint) > value) slot.Setpoint = String(setpoint);
    }
    this.dispatchEvent(new CustomEvent('scheduleChanged', { detail: { schedule: this.schedule } }));
    this.requestUpdate();
  }

  private _previewScheduledOffTemperature(setpoint: string | number): void {
    const slot = this.activeSlot();
    if (!slot) return;
    if (slot.PassiveStrategy === 'temperature_limiter') this._previewSetPoint(setpoint);
    else this._previewUpperSetPoint(setpoint);
  }

  _updateUpperSetPoint(setpoint: string | number): void {
    const lower = Number(
      this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots![this._activeSlot!].Setpoint,
    );
    this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots = Object.assign(
      this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots,
      {
        [this._activeSlot!]: {
          ...this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots![this._activeSlot!],
          Setpoint: Number(setpoint) < lower ? setpoint : lower,
          UpperSetpoint: setpoint,
        },
      },
    );
    this.dispatchEvent(new CustomEvent('scheduleChanged', { detail: { schedule: this.schedule } }));
    this.requestUpdate();
  }

  _previewUpperSetPoint(setpoint: string | number): void {
    this.schedule!.ScheduleData[days.indexOf(this._activeDay!)].slots![this._activeSlot!].UpperSetpoint = setpoint;
  }

  getSunTime(day: string, time: string): string {
    const times = time === SPECIAL_TIMES[0] ? this.suntimes!.Sunrises : this.suntimes!.Sunsets;
    return (
      times.find((item) => item.day?.toLowerCase() === day.toLowerCase())?.time ||
      times[days.indexOf(day)]?.time ||
      '00:00'
    );
  }

  convertScheduleDay(day: ScheduleDay): ScheduleDay {
    const slots = day.slots;
    const outputSlots: ScheduleSlot[] = slots
      .map((slot) => {
        return SPECIAL_TIMES.includes(slot.SpecialTime)
          ? { ...slot, Time: this.getSunTime(day.day, slot.SpecialTime), SpecialTime: slot.SpecialTime }
          : { ...slot, Time: slot.Time, SpecialTime: slot.SpecialTime };
      })
      .sort((a, b) => stringToTime(a.Time) - stringToTime(b.Time));

    const outputSlotsSet = new Set(outputSlots.map((e) => JSON.stringify(e)));
    const res = Array.from(outputSlotsSet).map((e) => JSON.parse(e));
    const outputDay: ScheduleDay = { day: day.day, slots: res };
    return outputDay;
  }

  private _setSpecialTime(ev) {
    const titleCase = (str) => {
      return str.replace(/\w\S*/g, (t) => {
        return t.charAt(0).toUpperCase() + t.substr(1).toLowerCase();
      });
    };
    const specialTime = titleCase(ev.currentTarget.id);
    if (this._activeDay && this._activeSlot >= 0) {
      const dayIndex = days.indexOf(this._activeDay);
      const day = this.schedule!.ScheduleData[dayIndex];
      const activeSlot = day.slots[this._activeSlot];
      if (!activeSlot) return;

      if (specialTime === 'Fixed') {
        day.slots[this._activeSlot] = { ...activeSlot, SpecialTime: '' };
        if (day.slots[this._activeSlot + 1]) {
          day.slots[this._activeSlot + 1] = { ...day.slots[this._activeSlot + 1], SpecialTime: '' };
        }
        this.dispatchEvent(new CustomEvent('scheduleChanged', { detail: { schedule: this.schedule } }));
        this.requestUpdate();
        return;
      }

      const selectedStart = {
        Time: activeSlot.Time,
        Setpoint: activeSlot.Setpoint,
        SpecialTime: activeSlot.SpecialTime,
      };
      const sunsetStartsLastPeriod = specialTime === 'Sunset' && this._activeSlot === day.slots.length - 1;
      const targetIndex = specialTime === 'Sunrise' || sunsetStartsLastPeriod ? this._activeSlot : this._activeSlot + 1;
      const existingBoundary = day.slots[targetIndex];
      const boundary: ScheduleSlot = {
        ...(existingBoundary || activeSlot),
        Time: this.getSunTime(this._activeDay, specialTime),
        SpecialTime: specialTime,
      };
      const withBoundary = existingBoundary
        ? day.slots.map((slot, index) => (index === targetIndex ? boundary : slot))
        : [...day.slots, boundary];
      day.slots = withBoundary.filter((slot) => slot === boundary || slot.SpecialTime !== specialTime);

      //Resort slots
      this.schedule!.ScheduleData[dayIndex] = this.convertScheduleDay(day);

      // Keep the same period selected: Sunrise changes its start, while Sunset
      // changes the following boundary that ends it.
      const sortedSlots = this.schedule!.ScheduleData[dayIndex].slots;
      const activeIndex = sortedSlots.findIndex((slot) =>
        specialTime === 'Sunrise' || sunsetStartsLastPeriod
          ? slot.SpecialTime === specialTime
          : slot.Time === selectedStart.Time &&
            slot.Setpoint === selectedStart.Setpoint &&
            slot.SpecialTime === selectedStart.SpecialTime,
      );
      this._activeSlot = activeIndex >= 0 ? activeIndex : Math.min(this._activeSlot, sortedSlots.length - 1);
      this.dispatchEvent(new CustomEvent('scheduleChanged', { detail: { schedule: this.schedule } }));
      this.requestUpdate();
    }
  }

  private _addSlot() {
    if (this._activeSlot < -1) return;

    const activeDayIndex = days.indexOf(this._activeDay);
    if (this._activeSlot < 0) {
      this.schedule!.ScheduleData[activeDayIndex].slots = [
        {
          Time: timeToStringShort(stringToTime('06:00')),
          Setpoint: DefaultSetpoint[this.scheduleTypeKey],
          UpperSetpoint: this.passiveTemperatureRange
            ? Math.max(18, Number(DefaultSetpoint[this.scheduleTypeKey]))
            : undefined,
          SpecialTime: '',
        },
      ];
      this._activeSlot = 0;
    } else {
      const activeSlot = this.schedule!.ScheduleData[activeDayIndex].slots[this._activeSlot];
      let startTime = stringToTime(activeSlot.Time);
      let endTime = stringToTime(get_end_time(this.schedule!.ScheduleData[activeDayIndex], this._activeSlot));
      if (endTime < startTime) endTime += SEC_PER_DAY;
      const newStop = roundTime(startTime + (endTime - startTime) / 2, this.stepSize);

      if (!activeSlot.SpecialTime) {
        this.schedule!.ScheduleData[activeDayIndex].slots = [
          ...this.schedule!.ScheduleData[activeDayIndex].slots.slice(0, this._activeSlot),
          {
            Time: timeToStringShort(startTime),
            Setpoint: activeSlot.Setpoint,
            UpperSetpoint: activeSlot.UpperSetpoint,
            PassiveScheduled: activeSlot.PassiveScheduled,
            PassiveMode: activeSlot.PassiveMode,
            PassiveStrategy: activeSlot.PassiveStrategy,
            SpecialTime: '',
          },
          {
            ...this.schedule!.ScheduleData[activeDayIndex].slots[this._activeSlot!],
            Time: timeToStringShort(newStop),
          },
          ...this.schedule!.ScheduleData[activeDayIndex].slots.slice(this._activeSlot + 1),
        ];
        this._activeSlot++;
      } else {
        startTime = roundTime(startTime - stringToTime('01:00'), this.stepSize);
        this.schedule!.ScheduleData[activeDayIndex].slots = [
          ...this.schedule!.ScheduleData[activeDayIndex].slots.slice(0, this._activeSlot),
          {
            Time: timeToStringShort(startTime),
            Setpoint: activeSlot.Setpoint,
            UpperSetpoint: activeSlot.UpperSetpoint,
            PassiveScheduled: activeSlot.PassiveScheduled,
            PassiveMode: activeSlot.PassiveMode,
            PassiveStrategy: activeSlot.PassiveStrategy,
            SpecialTime: '',
          },
          ...this.schedule!.ScheduleData[activeDayIndex].slots.slice(this._activeSlot),
        ];
      }
    }

    const myEvent = new CustomEvent('scheduleChanged', {
      detail: { schedule: this.schedule },
    });
    this.dispatchEvent(myEvent);
    this.requestUpdate();
  }

  private _removeSlot() {
    if (this._activeSlot < 0) return;
    const activeDayIndex = days.indexOf(this._activeDay);
    const cutIndex = this._activeSlot!;
    if (cutIndex == 0) {
      this.schedule!.ScheduleData[activeDayIndex].slots = [
        ...this.schedule!.ScheduleData[activeDayIndex].slots.slice(cutIndex + 1),
      ];
    } else {
      this.schedule!.ScheduleData[activeDayIndex].slots = [
        ...this.schedule!.ScheduleData[activeDayIndex].slots!.slice(0, cutIndex),
        ...this.schedule!.ScheduleData[activeDayIndex].slots.slice(cutIndex + 1),
      ];
    }
    if (this._activeSlot == this.schedule!.ScheduleData[activeDayIndex].slots.length) this._activeSlot!--;
    const myEvent = new CustomEvent('scheduleChanged', {
      detail: { schedule: this.schedule },
    });
    this.dispatchEvent(myEvent);
    this.requestUpdate();
  }

  private _handlePointerStart(ev: PointerEvent) {
    if (ev.button !== 0) return;
    ev.preventDefault();
    ev.stopPropagation();
    let slots = this.schedule!.ScheduleData.filter((rday) => rday.day == this._activeDay)[0].slots;
    const marker = ev.currentTarget as HTMLElement;
    let m = marker;
    while (!m.classList.contains('outer')) m = m.parentElement as HTMLElement;

    const fullWidth = parseFloat(getComputedStyle(m).getPropertyValue('width'));
    const width = (SEC_PER_DAY / (this.rangeMax - this.rangeMin)) * fullWidth;
    const left = (-this.rangeMin / (this.rangeMax - this.rangeMin)) * fullWidth;
    const Toffset = (-left / width) * SEC_PER_DAY;

    let el = marker;
    while (!el.classList.contains('slot')) el = el.parentElement as HTMLElement;

    const rightSlot = el;
    const i = Number(marker.dataset.boundary);
    if (!Number.isInteger(i) || i < 0 || i >= slots.length) return;

    const { min: Tmin, max: Tmax } = this.boundaryLimits(slots, i);
    if (Tmin > Tmax) return;

    this.isDragging = true;

    const trackElement = (rightSlot.parentElement as HTMLElement).parentElement as HTMLElement;
    const trackCoords = trackElement.getBoundingClientRect();

    const pointerId = ev.pointerId;
    marker.setPointerCapture?.(pointerId);

    let pointerMoveHandler = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId) return;
      moveEvent.preventDefault();
      let x = moveEvent.clientX - trackCoords.left;
      if (x > fullWidth - 1) x = fullWidth - 1;
      if (x < -18) x = -18;
      let time = Math.round((x / width) * SEC_PER_DAY + Toffset);

      if (time < Tmin) time = Tmin;
      if (time > Tmax) time = Tmax;

      this.currentTime = time;

      time = Math.round(time) >= SEC_PER_DAY ? SEC_PER_DAY : roundTime(time, this.stepSize);
      const timeString = timeToStringShort(time);

      if (timeString === slots[i].Time) return;

      slots = Object.assign(slots, {
        [i]: {
          ...slots![i],
          Time: timeString,
          SpecialTime: '',
        },
      });
      this.requestUpdate();
    };

    const pointerUpHandler = (upEvent?: PointerEvent) => {
      if (upEvent && upEvent.pointerId !== pointerId) return;
      window.removeEventListener('pointermove', pointerMoveHandler);
      window.removeEventListener('pointerup', pointerUpHandler);
      window.removeEventListener('pointercancel', pointerUpHandler);
      window.removeEventListener('blur', blurHandler);
      if (marker.hasPointerCapture?.(pointerId)) marker.releasePointerCapture(pointerId);
      pointerMoveHandler = () => {
        /**/
      };
      setTimeout(() => {
        this.isDragging = false;
      }, 100);
      marker.blur();
      const myEvent = new CustomEvent('scheduleChanged', {
        detail: { schedule: this.schedule },
      });
      this.dispatchEvent(myEvent);
    };

    const blurHandler = () => pointerUpHandler();
    window.addEventListener('pointerup', pointerUpHandler);
    window.addEventListener('pointercancel', pointerUpHandler);
    window.addEventListener('blur', blurHandler);
    window.addEventListener('pointermove', pointerMoveHandler, { passive: false });
  }

  private _handleSlotPointerStart(ev: PointerEvent, day: ScheduleDay, index: number): void {
    if (ev.button !== 0 || index >= day.slots.length - 1) return;
    ev.preventDefault();

    const slotElement = ev.currentTarget as HTMLElement;
    const trackElement = slotElement.parentElement?.parentElement as HTMLElement | undefined;
    if (!trackElement) return;

    const trackWidth = trackElement.getBoundingClientRect().width;
    const slots = this.schedule!.ScheduleData[days.indexOf(day.day)].slots;
    const originalStart = stringToTime(slots[index].Time);
    const originalEnd = stringToTime(slots[index + 1].Time);
    const previousStart = index > 0 ? stringToTime(slots[index - 1].Time) : -this.stepSize * 60;
    const followingEnd = index + 2 < slots.length ? stringToTime(slots[index + 2].Time) : SEC_PER_DAY;
    const minimumStart = Math.max(0, previousStart + this.stepSize * 60);
    const maximumEnd = followingEnd - this.stepSize * 60;
    const minimumDelta = minimumStart - originalStart;
    const maximumDelta = maximumEnd - originalEnd;
    const pointerId = ev.pointerId;
    const startX = ev.clientX;
    const startY = ev.clientY;
    const sourceRect = slotElement.getBoundingClientRect();
    const hostRect = this.getBoundingClientRect();
    const pointerOffsetX = startX - sourceRect.left;
    const pointerOffsetY = startY - sourceRect.top;
    const sourceStyle = getComputedStyle(slotElement);
    const sourceLabel = slotElement.querySelector<HTMLElement>('.setpoint');
    const ghostAppearance = {
      width: sourceRect.width,
      height: sourceRect.height,
      background: sourceStyle.backgroundColor,
      colour: sourceLabel ? getComputedStyle(sourceLabel).color : sourceStyle.color,
      label: sourceLabel?.textContent?.trim() || '',
    };
    let moved = false;
    let copying = false;

    this.isDragging = true;
    slotElement.setPointerCapture?.(pointerId);

    let pointerMoveHandler = (moveEvent: PointerEvent) => {
      if (moveEvent.pointerId !== pointerId) return;
      moveEvent.preventDefault();
      const hit = this.shadowRoot?.elementFromPoint(moveEvent.clientX, moveEvent.clientY) as HTMLElement | null;
      const targetDay = hit?.closest<HTMLElement>('.outer')?.id || '';
      const nextDropDay = targetDay && targetDay !== day.day && days.includes(targetDay) ? targetDay : '';
      if (nextDropDay) {
        const targetTrack = this.shadowRoot?.querySelector<HTMLElement>(`.outer#${CSS.escape(nextDropDay)}`);
        const targetRect = targetTrack?.getBoundingClientRect();
        copying = true;
        slots[index] = { ...slots[index], Time: timeToStringShort(originalStart) };
        slots[index + 1] = { ...slots[index + 1], Time: timeToStringShort(originalEnd) };
        this._dropDay = nextDropDay;
        this._dragGhost = {
          ...ghostAppearance,
          left: moveEvent.clientX - pointerOffsetX - hostRect.left,
          // Once a destination day is under the pointer, align the preview with
          // that row. Keeping the source grab offset here can make the preview
          // appear above or below the row even though that row will receive it.
          top: (targetRect?.top ?? moveEvent.clientY - pointerOffsetY) - hostRect.top,
          height: targetRect?.height ?? ghostAppearance.height,
          valid: true,
        };
        moved = true;
        this.requestUpdate();
        return;
      }
      if (copying && targetDay !== day.day) {
        this._dropDay = '';
        this._dragGhost = {
          ...ghostAppearance,
          left: moveEvent.clientX - pointerOffsetX - hostRect.left,
          top: moveEvent.clientY - pointerOffsetY - hostRect.top,
          valid: false,
        };
        this.requestUpdate();
        return;
      }
      copying = false;
      this._dragGhost = undefined;
      if (this._dropDay) {
        this._dropDay = '';
        this.requestUpdate();
      }
      const rawDelta = ((moveEvent.clientX - startX) / trackWidth) * SEC_PER_DAY;
      const roundedDelta = roundTime(rawDelta, this.stepSize, { wrapAround: false, maxHours: 24 });
      const delta = Math.min(maximumDelta, Math.max(minimumDelta, roundedDelta));
      if (delta === 0 && !moved) return;

      slots[index] = {
        ...slots[index],
        Time: timeToStringShort(originalStart + delta),
        SpecialTime: '',
      };
      slots[index + 1] = {
        ...slots[index + 1],
        Time: timeToStringShort(originalEnd + delta),
        SpecialTime: '',
      };
      moved = true;
      this.requestUpdate();
    };

    const pointerUpHandler = (upEvent?: PointerEvent) => {
      if (upEvent && upEvent.pointerId !== pointerId) return;
      window.removeEventListener('pointermove', pointerMoveHandler);
      window.removeEventListener('pointerup', pointerUpHandler);
      window.removeEventListener('pointercancel', pointerUpHandler);
      window.removeEventListener('blur', blurHandler);
      if (slotElement.hasPointerCapture?.(pointerId)) slotElement.releasePointerCapture(pointerId);
      const dropDay = this._dropDay;
      this._dropDay = '';
      this._dragGhost = undefined;
      pointerMoveHandler = () => {
        /**/
      };
      setTimeout(() => {
        this.isDragging = false;
      }, 100);
      if (dropDay) {
        slots[index] = { ...slots[index], Time: timeToStringShort(originalStart) };
        slots[index + 1] = { ...slots[index + 1], Time: timeToStringShort(originalEnd) };
        this._copyPeriodToDay(day.day, index, dropDay, originalStart, originalEnd);
      } else if (moved) {
        this.dispatchEvent(new CustomEvent('scheduleChanged', { detail: { schedule: this.schedule } }));
      }
    };

    const blurHandler = () => pointerUpHandler();
    window.addEventListener('pointerup', pointerUpHandler);
    window.addEventListener('pointercancel', pointerUpHandler);
    window.addEventListener('blur', blurHandler);
    window.addEventListener('pointermove', pointerMoveHandler, { passive: false });
  }

  private _copyPeriodToDay(
    sourceDay: string,
    sourceIndex: number,
    targetDayName: string,
    startTime: number,
    endTime: number,
  ): void {
    const source = this.schedule!.ScheduleData[days.indexOf(sourceDay)].slots[sourceIndex];
    const targetDay = this.schedule!.ScheduleData[days.indexOf(targetDayName)];
    const originalTargetSlots = [...targetDay.slots].sort(
      (left, right) => stringToTime(left.Time) - stringToTime(right.Time),
    );
    let restoreSlot = find_previous_slot(targetDay, this.schedule!);
    for (const targetSlot of originalTargetSlots) {
      if (stringToTime(targetSlot.Time) <= endTime) {
        restoreSlot = targetSlot;
      } else break;
    }

    const copiedSlots = originalTargetSlots.filter((targetSlot) => {
      const time = stringToTime(targetSlot.Time);
      return time < startTime || time >= endTime;
    });
    copiedSlots.push({
      ...source,
      Time: timeToStringShort(startTime),
      // Capture inherited room settings too: replacing the last explicit
      // passive period must not leave PassiveControl with no scheduled slots.
      ...(this.schedule!.PassiveControl
        ? {
            PassiveScheduled: true,
            PassiveMode: this.effectivePassiveMode(source),
            PassiveStrategy: this.effectivePassiveStrategy(source),
          }
        : {}),
      SpecialTime: '',
    });

    if (endTime < SEC_PER_DAY && !copiedSlots.some((targetSlot) => stringToTime(targetSlot.Time) === endTime)) {
      copiedSlots.push({
        ...restoreSlot,
        Time: timeToStringShort(endTime),
        Setpoint: restoreSlot?.Setpoint ?? 'Unknown',
        SpecialTime: '',
      });
    }

    targetDay.slots = copiedSlots.sort((left, right) => stringToTime(left.Time) - stringToTime(right.Time));
    this.dispatchEvent(new CustomEvent('scheduleChanged', { detail: { schedule: this.schedule } }));
    this.requestUpdate();
  }

  computeDayLabel(day: string): TemplateResult {
    return html`
      <div class="day  ${this._show_short_days ? 'short' : ''}">
        ${
          this._show_short_days
            ? this.localize('wiser.days.short.' + day.toLowerCase())
            : this.localize('wiser.days.' + day.toLowerCase())
        }
      </div>
    `;
  }

  computeSetpointLabel(setPoint) {
    const scheduleType = this.scheduleTypeKey;
    // Preset names are user text, including names that happen to match HA states.
    if (scheduleType === 'HotWater' && this.presetOption(setPoint)) return setPoint;
    const state = String(setPoint).toLowerCase();
    if (state === 'unknown') return this.localize('wiser.heating.unknown');
    if (state === 'unavailable') return this.localize('wiser.moments.unavailable');
    if (scheduleType === 'OnOff' && ['on', 'off'].includes(state)) return this.localize(`wiser.labels.${state}`);
    if (scheduleType === 'Heating' && setPoint == -20) {
      return this.localize('wiser.editor.frost_protection');
    }
    return formatScheduleValue(this.hass, setPoint, SetpointUnits[scheduleType] ?? '');
  }

  computeTemperatureRangeLabel(slot: ScheduleSlot): string {
    if (slot.PassiveScheduled && !slot.PassiveMode)
      return this.computeSetpointLabel(this.scheduledPassiveOffTemperature(slot));
    const lower = this.computeSetpointLabel(slot.Setpoint);
    if (!this.passiveTemperatureRange || slot.UpperSetpoint === undefined) return lower;
    if (Number(slot.UpperSetpoint) === -20) return lower;
    return `${lower}–${formatScheduleValue(this.hass, slot.UpperSetpoint, '°C')}`;
  }

  private passiveControlTitle(slot?: ScheduleSlot): string {
    if (!slot?.PassiveScheduled) return '';
    const value = slot.PassiveMode
      ? this.localize(`wiser.heating.strategy_${slot.PassiveStrategy || 'modulating'}`)
      : this.localize('wiser.heating.off');
    return `\n${this.localize('wiser.heating.passive')} - ${value}`;
  }

  static get styles(): CSSResultGroup {
    return css`
      ${nativeControlStyle}
      :host {
        display: flex;
        flex-direction: column;
        position: relative;
        max-width: 100%;
        container: schedule-editor / inline-size;
      }
      .copy-section {
        order: 3;
      }
      .slots-wrapper {
        order: 1;
      }
      .schedule-editor-area {
        order: 2;
      }
      div.outer {
        width: 100%;
        overflow: visible;
      }
      div.outer.drop-target {
        border-radius: 7px;
        outline: 3px solid var(--primary-color);
        outline-offset: 2px;
        background: color-mix(in srgb, var(--primary-color) 14%, transparent);
      }
      .period-drag-ghost {
        position: absolute;
        z-index: 1000;
        box-sizing: border-box;
        display: grid;
        place-items: center;
        overflow: hidden;
        border: 2px dashed var(--disabled-text-color);
        border-radius: 5px;
        opacity: 0.62;
        box-shadow: var(--ha-card-box-shadow, 0 4px 12px rgba(0, 0, 0, 0.3));
        font-size: calc(12px + 1pt);
        font-weight: 700;
        line-height: 1;
        pointer-events: none;
        user-select: none;
      }
      .period-drag-ghost.valid {
        border-color: var(--primary-color);
        opacity: 0.82;
      }
      div.wrapper,
      div.time-wrapper {
        white-space: nowrap;
        transition:
          width 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67),
          margin 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        display: flex;
      }
      div.sub-section {
        display: flex;
        justify-content: center;
        width: 100%;
      }
      .schedule-editor-area {
        box-sizing: border-box;
        width: 100%;
        margin-inline-start: 0;
      }
      .schedule-editor-area.short {
        width: 100%;
        margin-inline-start: 0;
      }
      .selected-period {
        box-sizing: border-box;
        width: min(100% - 24px, 780px);
        margin: 0 auto 14px;
        padding: 18px 22px 16px;
        border: 1px solid var(--divider-color);
        border-radius: 14px;
        background: var(--ha-card-background, var(--card-background-color));
        box-shadow: var(--ha-card-box-shadow, none);
      }
      .selected-period.disabled {
        opacity: 0.45;
      }
      .selected-period-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 16px;
        padding-bottom: 12px;
        border-bottom: 1px solid var(--divider-color);
      }
      .selected-period-controls {
        box-sizing: border-box;
        width: 100%;
        max-width: 736px;
        margin-inline: auto;
        padding-top: 2px;
      }
      .selected-period-header h3 {
        margin: 0 0 3px;
        color: var(--primary-text-color);
        font-size: var(--ha-font-size-l, 18px);
        line-height: 1.3;
      }
      .selected-period-header span {
        color: var(--secondary-text-color);
        font-size: var(--ha-font-size-m, 16px);
        line-height: 1.4;
      }
      .period-time-dialog {
        max-width: calc(100% - 32px);
        padding: 20px;
        border: 1px solid var(--divider-color);
        border-radius: 14px;
        background: var(--ha-card-background, var(--card-background-color));
        color: var(--primary-text-color);
      }
      .period-time-dialog::backdrop {
        background: rgba(0, 0, 0, 0.4);
      }
      .period-time-dialog label {
        display: grid;
        gap: 8px;
      }
      .period-time-dialog input {
        min-height: 40px;
        padding: 4px 8px;
        border: 1px solid var(--divider-color);
        border-radius: 8px;
        color: var(--primary-text-color);
        background: var(--secondary-background-color);
      }
      .period-time-actions {
        display: flex;
        justify-content: flex-end;
        gap: 8px;
        margin-top: 12px;
      }
      .editor-control-row {
        display: grid;
        grid-template-columns: minmax(148px, 170px) minmax(0, 1fr);
        align-items: start;
        gap: 12px;
        width: 100%;
        padding-top: 4px;
      }
      .editor-control-row > .section-header {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        min-height: 44px;
        box-sizing: border-box;
        padding-inline: 0;
        text-align: end;
      }
      .heating-control-row > .section-header {
        transform: translateY(3px);
      }
      .level-control-row > .section-header {
        transform: translateY(-4px);
      }
      .control-content {
        min-width: 0;
      }
      .special-times,
      .state-controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0;
        min-height: 44px;
      }
      .special-times {
        overflow: hidden;
        border: 1px solid var(--divider-color);
        border-radius: 12px;
        background: var(--secondary-background-color, var(--card-background-color));
      }
      .special-times ha-button {
        flex: 1 1 0;
        min-height: 46px;
        border: 0;
        border-radius: 0;
        color: var(--primary-text-color);
        background: transparent;
        --mdc-theme-primary: var(--primary-text-color);
        --ha-button-height: 46px;
      }
      .special-times ha-button:first-child {
        border-radius: 11px 0 0 11px;
      }
      .special-times ha-button + ha-button {
        border-left: 1px solid var(--divider-color);
      }
      .special-times ha-button.selected {
        color: var(--text-primary-color, #fff);
        background: var(--primary-color);
        --mdc-theme-primary: var(--text-primary-color, #fff);
        --ha-button-filled-container-color: var(--primary-color);
        --ha-button-filled-label-text-color: var(--text-primary-color, #fff);
      }
      .special-times ha-button::part(base) {
        min-height: 46px;
        border: 0;
        border-radius: 0;
        color: var(--primary-text-color);
        background: transparent;
      }
      .passive-strategy-controls ha-button::part(base) {
        padding-inline: 8px;
        white-space: normal;
      }
      .special-times ha-button.selected::part(base) {
        color: var(--text-primary-color, #fff);
        background: var(--primary-color);
      }
      .state-controls {
        gap: 20px;
      }
      .state-choice {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        min-height: 44px;
        cursor: pointer;
      }
      .state-choice:has(input:disabled) {
        opacity: 0.38;
        cursor: default;
      }
      .preset-controls {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px 18px;
        min-height: 44px;
      }
      .preset-choice {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        min-height: 38px;
        cursor: pointer;
      }
      .preset-choice ha-icon {
        color: var(--primary-color);
      }
      .preset-choice:has(input:disabled) {
        opacity: 0.38;
        cursor: default;
      }
      .temperature-input {
        display: flex;
        align-items: center;
        width: 100%;
      }
      .temperature-input wiser-variable-slider,
      .level-control wiser-variable-slider {
        display: block;
        min-width: 0;
      }
      .slider-leading-spacer {
        visibility: hidden;
        pointer-events: none;
      }
      .section-header {
        color: var(--primary-text-color);
        text-transform: uppercase;
        font-weight: 500;
        font-size: calc(var(--material-small-font-size, 12px) + 1pt);
        padding: 5px 10px;
      }
      .copy-section {
        box-sizing: border-box;
        width: min(100% - 24px, 1040px);
        margin: 0 auto;
        padding-top: 2px;
      }
      .copy-section > div > .section-header {
        padding-inline: 0;
      }
      .copy-options {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .copy-options ha-button {
        border: 1px solid var(--primary-color);
        border-radius: 10px;
      }
      @container schedule-editor (min-width: 1350px) {
        .copy-section.compact {
          position: absolute;
          z-index: 4;
          bottom: calc(100% + 42px);
          right: 12px;
          left: calc(var(--wiser-schedule-picker-width, 420px) + 20px);
          width: auto;
          max-width: none;
          padding-top: 0;
        }
        .copy-section.compact .copy-options {
          flex-wrap: nowrap;
        }
        .copy-section.compact .copy-options ha-button {
          flex: 1 1 auto;
          min-width: 0;
        }
      }
      @media (max-width: 600px) {
        .copy-section,
        .copy-section.compact {
          order: 3;
        }
        .schedule-editor-area,
        .schedule-editor-area.short {
          width: 100%;
          margin-inline-start: 0;
        }
        .selected-period {
          width: 100%;
          padding: 14px 12px;
        }
        .selected-period-controls {
          max-width: none;
        }
        .editor-control-row {
          grid-template-columns: minmax(0, 1fr);
          gap: 4px;
        }
        .editor-control-row > .section-header {
          justify-content: flex-start;
          min-height: 28px;
          text-align: start;
        }
        .special-times {
          width: 100%;
          flex-wrap: nowrap;
          gap: 0;
        }
        .special-times ha-button,
        .special-times ha-button:first-child,
        .special-times ha-button:last-child {
          flex: 1 1 0;
          border: 0;
        }
        .special-times ha-button + ha-button {
          border-top: 0;
          border-left: 1px solid var(--divider-color);
        }
        .heating-control-row > .section-header,
        .level-control-row > .section-header {
          display: none;
        }
        .state-control-row {
          grid-template-columns: minmax(72px, 88px) minmax(0, 1fr);
          gap: 8px;
        }
        .state-control-row > .section-header {
          justify-content: flex-end;
          min-height: 44px;
          text-align: end;
        }
        .passive-strategy-row {
          grid-template-columns: minmax(0, 1fr);
        }
        .passive-strategy-row > .section-header {
          display: none;
        }
        .passive-strategy-controls {
          box-sizing: border-box;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          align-items: stretch;
          width: 100%;
        }
        .passive-strategy-controls ha-button {
          display: block;
          width: 100%;
          height: 56px;
          min-width: 0;
          --ha-button-height: 56px;
        }
      }
      .slot {
        float: left;
        background: rgba(var(--rgb-primary-color), 0.7);
        height: 60px;
        box-sizing: border-box;
        transition: background 0.1s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        position: relative;
        height: 40px;
        line-height: 40px;
        font-size: calc(10px + 1pt);
        text-align: center;
      }
      .slot:first-child {
        border-radius: 5px 0 0 5px;
      }
      .slot:last-child {
        border-radius: 0 5px 5px 0;
      }
      .slot:only-child {
        border-radius: 5px;
      }
      .slot.previous {
        cursor: default;
      }
      .slot.selected {
        outline: 2px solid var(--primary-color);
        outline-offset: -2px;
      }
      .slot.selected.movable,
      .slot.selected.movable .slotoverlay {
        cursor: grab;
        touch-action: none;
        user-select: none;
      }
      .slot.selected.movable:active,
      .slot.selected.movable:active .slotoverlay {
        cursor: grabbing;
      }
      .setpoint {
        z-index: 3;
        position: relative;
        text-align: center;
      }
      .slotoverlay {
        position: absolute;
        display: hidden;
        width: 100%;
        height: 100%;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        /*background-color: rgba(0,0,0,0.5);*/
        z-index: 2;
      }
      div.slot.selectable {
        cursor: pointer;
      }

      .previous {
        display: block;
        background: repeating-linear-gradient(
          135deg,
          rgba(0, 0, 0, 0),
          rgba(0, 0, 0, 0) 7px,
          rgba(255, 255, 255, 0.12) 7px,
          rgba(255, 255, 255, 0.12) 12px
        );
        border-radius: 5px 0 0 5px;
      }
      .previous.selected {
        border: 2px solid var(--primary-color);
      }
      .previous.selected.theme-colors {
        border: 2px solid var(--warning-color);
      }
      .wrapper.selectable .slot:hover {
        background: rgba(var(--rgb-primary-color), 0.85);
      }
      .wrapper.selectable .slot.inactive-level:hover {
        background: var(--secondary-background-color, #eeeeee);
      }
      .slot:not(:first-child) {
        border-left: 1px solid var(--card-background-color);
      }
      .slot.active {
        background: rgba(var(--rgb-accent-color), 0.7);
      }
      .slot.noborder {
        border: none;
      }
      .wrapper.selectable .slot.active:hover {
        background: rgba(var(--rgb-accent-color), 0.85);
      }
      .slot.unreported {
        background-image: repeating-linear-gradient(
          135deg,
          transparent 0 7px,
          rgba(127, 127, 127, 0.12) 7px 12px
        ) !important;
      }
      .wrapper .day.dated {
        white-space: normal;
        overflow-wrap: anywhere;
        flex: 0 0 100px;
        max-width: 100px;
        width: 100px;
        line-height: 1.3;
        min-height: 40px;
        display: flex;
        align-items: center;
        padding-inline-end: 12px;
        box-sizing: border-box;
      }
      @media (max-width: 600px) {
        .wrapper .day.dated {
          flex-basis: 90px;
          max-width: 90px;
          width: 90px;
        }
      }
      .wrapper .day.short {
        max-width: 50px;
      }
      .wrapper .day {
        line-height: 42px;
        float: left;
        width: 20%;
        max-width: 100px;
      }
      .wrapper .schedule {
        position: relative;
        width: 100%;
        height: 40px;
        border-radius: 5px;
        overflow: auto;
        margin-bottom: 2px;
        display: flex;
      }
      .setpoint.rotate {
        z-index: 3;
        transform: rotate(-90deg);
        position: absolute;
        top: 20px;
        height: 0px !important;
        width: 100%;
        overflow: visible !important;
      }
      div.time-wrapper div {
        float: left;
        display: flex;
        position: relative;
        height: 25px;
        line-height: 25px;
        font-size: calc(12px + 1pt);
        text-align: center;
        align-content: center;
        align-items: center;
        justify-content: center;
      }
      div.time-wrapper div.time:before {
        content: ' ';
        background: var(--disabled-text-color);
        position: absolute;
        left: 0px;
        top: 0px;
        width: 1px;
        height: 5px;
        margin-left: 50%;
        margin-top: 0px;
      }
      .slot span {
        font-size: calc(12px + 1pt);
        color: var(--slot-label-color, var(--text-primary-color));
        font-weight: 700;
        height: 100%;
        display: flex;
        align-content: center;
        align-items: center;
        justify-content: center;
        transition: margin 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        word-break: nowrap;
        white-space: normal;
        overflow: hidden;
        line-height: 1em;
      }
      div.handle {
        position: absolute;
        top: 0;
        left: 0;
        height: 100%;
        width: 36px;
        transform: translateX(-50%);
        display: grid;
        place-items: center;
        z-index: 5;
        cursor: ew-resize;
        touch-action: none;
        user-select: none;
      }
      div.handle.end-handle {
        left: 100%;
      }
      div.tooltip-container.end-time {
        left: 100%;
      }
      div.button-holder {
        line-height: 0;
        background: var(--card-background-color);
        border: 1px solid var(--divider-color);
        border-radius: 50%;
        width: 32px;
        height: 32px;
        display: grid;
        place-items: center;
      }
      ha-icon-button.time-handle {
        display: flex;
        align-items: center;
        justify-content: center;
        line-height: 0;
        --ha-button-height: 32px;
        --wa-form-control-height: 32px;
        --ha-icon-button-padding-inline: 0px;
        --mdc-icon-button-size: 32px;
        --mdc-icon-size: 24px;
        --ha-icon-button-size: 32px;
        width: 32px;
        height: 32px;
        margin: 0;
        padding: 0;
        color: var(--primary-color);
        cursor: ew-resize;
        touch-action: none;
        pointer-events: none;
      }
      .slot .special-time-marker {
        position: absolute;
        z-index: 4;
        top: 0;
        bottom: 0;
        left: -1px;
        width: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        transform: translateX(-50%);
        line-height: 0;
        --primary-color: var(--primary-text-color);
        color: var(--primary-text-color);
        filter: drop-shadow(0 0 1px var(--card-background-color));
        pointer-events: none;
      }
      .slot .special-time-marker ha-icon {
        display: block;
        flex: 0 0 24px;
        width: 24px;
        height: 24px;
        color: var(--primary-text-color) !important;
      }
      div.tooltip-container {
        position: absolute;
        margin-top: 0;
        margin-left: -40px;
        width: 80px;
        height: 0px;
        text-align: center;
        line-height: 35px;
        z-index: 3;
        top: -48px;
      }

      div.tooltip-container.visible {
        display: block;
      }
      div.tooltip-container.left {
        margin-left: -80px;
        text-align: right;
      }
      div.tooltip-container.right {
        margin-left: 0px;
        text-align: left;
      }
      .tooltip {
        display: inline-flex;
        margin: 0px auto;
        border-radius: 5px;
        color: var(--text-primary-color);
        font-size: calc(18px + 1pt);
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
        padding: 4px 10px;
        text-align: center;
        line-height: 28px;
        z-index: 5;
        transition: all 0.1s ease-in;
        transform-origin: center bottom;
        --tooltip-color: var(--primary-color);
        background: var(--primary-color);
      }
      button.tooltip {
        min-height: 36px;
        border: 0;
      }
      .tooltip-container button.tooltip:hover {
        background: var(--primary-color);
      }
      .tooltip-container button.tooltip:focus-visible {
        outline-color: var(--primary-text-color);
      }
      div.tooltip-container.left .tooltip {
        transform-origin: right bottom;
      }
      div.tooltip-container.right .tooltip {
        transform-origin: left bottom;
      }
      div.tooltip-container.center .tooltip:before {
        content: ' ';
        width: 0px;
        height: 0px;
        border-left: 6px solid transparent;
        border-right: 6px solid transparent;
        border-top: 10px solid var(--primary-color);
        position: absolute;
        margin-top: 36px;
        margin-left: calc(50% - 6px);
        top: 0px;
        left: 0px;
      }
      div.tooltip-container.left .tooltip:before {
        content: ' ';
        border-top: 10px solid transparent;
        border-bottom: 10px solid transparent;
        border-right: 8px solid var(--tooltip-color);
        opacity: 1;
        position: absolute;
        margin-top: 15px;
        margin-left: calc(100% - 8px);
        left: 0px;
        top: 0px;
        width: 0px;
        height: 0px;
      }
      div.tooltip-container.right .tooltip:before {
        content: ' ';
        border-top: 10px solid transparent;
        border-bottom: 10px solid transparent;
        border-left: 8px solid var(--tooltip-color);
        opacity: 1;
        position: absolute;
        margin-top: 15px;
        margin-left: 0px;
        left: 0px;
        top: 0px;
        width: 0px;
        height: 0px;
      }
      div.tooltip ha-icon {
        --mdc-icon-size: 18px;
      }

      mwc-button.state-button {
        padding: 0px 10px;
        margin: 0 2px;
        max-width: 100px;
      }

      mwc-button.warning {
        --mdc-theme-primary: var(--error-color);
      }
      mwc-button.warning .mdc-button .mdc-button__label {
        color: var(--primary-text-color);
      }
      mwc-button.right {
        float: right;
      }
      ha-icon-button {
        --mdc-icon-button-size: 36px;
        margin-top: -6px;
        margin-left: -6px;
      }
      @keyframes fadeIn {
        99% {
          visibility: hidden;
        }
        100% {
          visibility: visible;
        }
      }

      mwc-button ha-icon {
        margin-right: 2px;
      }
      mwc-button.active {
        background: var(--primary-color);
        --mdc-theme-primary: var(--text-primary-color);
        border-radius: 4px;
      }
      ha-icon-button.set-off-button {
        margin-left: 0px;
      }
      .sub-heading {
        padding: 0px 10px 0px 10px;
        font-weight: 500;
      }
      .section-header[aria-disabled='true'] {
        color: var(--disabled-text-color);
      }
    `;
  }
}
