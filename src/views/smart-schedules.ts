import { LitElement, html, css, PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { customElement } from '../components/register-element';
import { SubscribeMixin } from '../components/subscribe-mixin';
import { toolbarColors } from '../components/toolbar-colors';
import '../components/card-header';
import '../components/home-navigation';
import '../components/schedule-tiles';
import '../components/schedule-slot-editor';
import { fetchSmartSchedules, fetchTariffs, formatWiserError } from '../data/websockets';
import { smartPlanDays, smartTimestamp } from '../data/smart-plan';
import { tariffTimeFormatter } from '../data/tariffs';
import { localizeForHass } from '../localize/localize';
import type {
  SmartScheduleData,
  SmartPlan,
  WiserScheduleCardConfig,
  WiserEventData,
  ScheduleTimelineRow,
} from '../types';

@customElement('wiser-smart-schedules')
export class SmartSchedules extends SubscribeMixin(LitElement) {
  @property({ attribute: false }) config!: WiserScheduleCardConfig;
  @state() private data?: SmartScheduleData;
  @state() private selectedId?: number;
  @state() private loading = true;
  @state() private error = '';
  @state() private tariffsAvailable = false;
  @state() private now = Date.now();
  private observedAt = Date.now();
  private request = 0;
  private clock?: ReturnType<typeof setInterval>;
  private label(key: string) {
    return this.text('wiser.smart.' + key);
  }
  private text(key: string) {
    return localizeForHass(this.hass, key);
  }
  private get zone() {
    return this.data?.time_zone || this.hass?.config.time_zone || 'UTC';
  }
  private get locale() {
    return this.hass?.locale?.language || 'en';
  }
  private get hour12() {
    return this.hass?.locale?.time_format === '12' ? true : this.hass?.locale?.time_format === '24' ? false : undefined;
  }
  private get selected() {
    return this.data?.schedules.find((plan) => plan.id === this.selectedId);
  }
  connectedCallback() {
    super.connectedCallback();
    this.now = Date.now();
    this.clock = setInterval(() => {
      this.now = Date.now();
    }, 30000);
    if (this.hasUpdated) void this.load();
  }
  disconnectedCallback() {
    ++this.request;
    clearInterval(this.clock);
    super.disconnectedCallback();
  }
  public hassSubscribe() {
    return [
      this.hass!.connection.subscribeMessage(
        (event: WiserEventData) => {
          if (this.config && event.event === 'wiser_updated' && (!this.config.hub || event.hub === this.config.hub))
            void this.load();
        },
        { type: 'wiser_updated' },
      ),
    ];
  }
  protected updated(changed: PropertyValues) {
    super.updated(changed);
    if (changed.has('config') || (changed.has('hass') && !changed.get('hass'))) {
      this.data = undefined;
      this.selectedId = undefined;
      void this.load();
    }
  }
  private async load() {
    if (!this.hass || !this.config) return;
    const request = ++this.request;
    if (!this.data) this.loading = true;
    this.error = '';
    try {
      const [data, tariffs] = await Promise.all([
        fetchSmartSchedules(this.hass, this.config.hub),
        fetchTariffs(this.hass, this.config.hub).catch(() => undefined),
      ]);
      if (request === this.request) {
        this.data = data;
        this.now = this.observedAt = Date.now();
        if (!this.selected) this.selectedId = undefined;
        this.tariffsAvailable = !!tariffs?.available;
      }
    } catch (error) {
      const message = await formatWiserError(this.hass, error, this.label('title'));
      if (request === this.request) {
        this.error = message;
        this.data = undefined;
      }
    } finally {
      if (request === this.request) this.loading = false;
    }
  }
  private name(plan: SmartPlan) {
    return plan.devices.map((device) => device.name).join(' · ') || this.label('plan') + ' ' + plan.id;
  }
  private category(plan: SmartPlan): 'smartplug' | 'evse' | 'other' {
    const types = new Set(plan.devices.map((device) => String(device.type).toLowerCase()));
    if (types.size === 1 && types.has('smartplug')) return 'smartplug';
    if (types.size === 1 && types.has('evse')) return 'evse';
    return 'other';
  }
  private stateLabel(value?: string | null) {
    return value === 'selfManagement'
      ? this.label('automatic')
      : value === 'consumptionForceOff'
        ? this.label('force_off')
        : value || this.label('unknown');
  }
  private stamp(value?: string | null) {
    const time = smartTimestamp(value, this.zone);
    if (!Number.isFinite(time)) return value || this.label('unknown');
    return new Intl.DateTimeFormat(this.locale, {
      timeZone: this.zone,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: this.hour12,
    }).format(time);
  }
  private expired(plan: SmartPlan) {
    return plan.expires_at ? smartTimestamp(plan.expires_at, this.zone) <= this.now : plan.expired;
  }
  private select(id?: number) {
    this.selectedId = id;
    void this.updateComplete.then(() => {
      const target =
        id === undefined
          ? this.shadowRoot
              ?.querySelector('wiser-schedule-tiles')
              ?.shadowRoot?.querySelector<HTMLElement>('.schedule-tile')
          : this.shadowRoot?.querySelector<HTMLElement>('.back');
      target?.focus();
    });
  }
  private timeline(plan: SmartPlan) {
    const time = tariffTimeFormatter(this.locale, this.zone, this.hour12);
    const date = new Intl.DateTimeFormat(this.locale, {
      timeZone: this.zone,
      weekday: 'long',
      month: 'short',
      day: 'numeric',
    });
    const rows: ScheduleTimelineRow[] = smartPlanDays(plan, this.zone, this.observedAt).map((day) => {
      const periods: ScheduleTimelineRow['periods'] = [];
      const add = (start: number, end: number, state?: string) =>
        periods.push({
          start,
          end,
          reported: state !== undefined,
          setpoint: state === 'selfManagement' ? 'On' : state === 'consumptionForceOff' ? 'Off' : 'Unknown',
          label: this.stateLabel(state),
          title: `${time(start)}–${time(end)} · ${this.stateLabel(state)}`,
        });
      let cursor = day.start;
      for (const interval of day.intervals) {
        if (cursor < interval.start) add(cursor, interval.start);
        add(interval.start, interval.end, interval.state);
        cursor = interval.end;
      }
      if (cursor < day.end) add(cursor, day.end);
      return { id: day.date, label: date.format(day.start), start: day.start, end: day.end, periods };
    });
    return rows.length
      ? html`<div class="timeline" role="group" aria-label=${this.label('timeline')}>
          <wiser-schedule-slot-editor
            .hass=${this.hass}
            .config=${this.config}
            .timelineRows=${rows}
            .timelineTimeZone=${this.zone}
            .schedule_type=${'OnOff'}
            .editable=${false}
            .editMode=${false}
          ></wiser-schedule-slot-editor>
        </div>`
      : html`<p class="muted">${this.label('no_commands')}</p>`;
  }
  private detail(plan: SmartPlan) {
    const commands = plan.commands.map(
      (command) =>
        html`<tr>
          <td>${this.stamp(command.timestamp)}</td>
          <td>${this.stateLabel(command.state)}</td>
        </tr>`,
    );
    return html` ${
        this.expired(plan)
          ? html`<p class="warning" role="status">${this.label('expired')}</p>`
          : plan.expires_at
            ? ''
            : html`<p class="warning">${this.label('unknown_validity')}</p>`
      }
      ${this.timeline(plan)}
      <details>
        <summary>${this.text('wiser.home.device_details')}</summary>
        <p class="muted">${this.label('read_only')} · ${this.label('timezone')} ${this.zone}</p>
        <dl>
          <dt>${this.label('current_state')}</dt>
          <dd>${this.stateLabel(plan.current_state)}</dd>
          <dt>${this.label('valid_until')}</dt>
          <dd>${this.stamp(plan.expiration_date)}</dd>
        </dl>
        <p class="description">${this.label('description')}</p>
        ${plan.devices.map((device) => (device.control_mode ? html`<p>${device.name} · ${this.label('mode')}: ${device.control_mode}</p>` : ''))}
        ${
          plan.commands.length
            ? html`<table>
                <thead>
                  <tr>
                    <th>${this.label('time')}</th>
                    <th>${this.label('action')}</th>
                  </tr>
                </thead>
                <tbody>
                  ${commands}
                </tbody>
              </table>`
            : ''
        }
      </details>`;
  }
  protected render() {
    const plan = this.selected;
    const back = this.hass?.localize('ui.common.back') || 'Back';
    return html`<wiser-card-header .config=${this.config} ?home-navigation=${!plan}>
        ${
          plan
            ? html`<h3 slot="heading" class="schedule-title">${this.name(plan)}</h3>`
            : html`<h2 slot="heading">${this.label('title')}</h2>`
        }
        ${
          plan
            ? html`<p slot="subtitle" class="schedule-id">${this.text('wiser.home.schedule_id')}: ${plan.id}</p>`
            : html`<p slot="subtitle">${this.label('read_only')} · ${this.label('timezone')} ${this.zone}</p>`
        }
        ${
          plan
            ? html`<div class="tools">
                <button class="tool back" title=${back} aria-label=${back} @click=${() => this.select()}>
                  <ha-icon .icon=${'mdi:arrow-left'}></ha-icon>
                </button>
              </div>`
            : html`<wiser-home-navigation
                .hass=${this.hass}
                active="smart"
                .tariffsAvailable=${this.tariffsAvailable}
              ></wiser-home-navigation>`
        }
      </wiser-card-header>
      ${
        this.error
          ? html`<p role="alert">${this.error}</p>
              <button @click=${this.load}>${this.text('common.retry')}</button>`
          : this.loading
            ? html`<p role="status">${this.text('common.loading')}</p>`
            : !this.data?.schedules.length
              ? html`<p role="status">${this.label('empty')}</p>`
              : plan
                ? this.detail(plan)
                : html`${(['smartplug', 'evse', 'other'] as const).map((category) => {
                    const plans = this.data!.schedules.filter((plan) => this.category(plan) === category).sort((a, b) =>
                      this.name(a).localeCompare(this.name(b)),
                    );
                    const items = plans.map((plan) => ({
                      title: this.name(plan),
                      icon: 'mdi:calendar-clock',
                      value: plan.id,
                      subtitle: `ID: ${plan.id}`,
                    }));
                    return items.length
                      ? html`<section class="category" data-category=${category}>
                          <h4>
                            ${category === 'other' ? this.text('wiser.home.other') : this.label(category === 'evse' ? 'ev_chargers' : 'smartplugs')}
                          </h4>
                          <wiser-schedule-tiles
                            .viewType=${this.config.view_type}
                            .items=${items}
                            @tile-selected=${(event: CustomEvent<number>) => this.select(event.detail)}
                          ></wiser-schedule-tiles>
                        </section>`
                      : '';
                  })}`
      }`;
  }

  static styles = css`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    .muted,
    dt,
    small {
      color: var(--secondary-text-color);
    }
    button {
      font: inherit;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      padding: 14px;
      min-height: 44px;
      cursor: pointer;
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 3px;
    }
    button:hover {
      border-color: var(--primary-color);
    }
    ha-icon {
      color: var(--primary-color);
      flex-shrink: 0;
    }
    .tools {
      display: flex;
      gap: 6px;
    }
    .tool {
      display: grid;
      place-items: center;
      width: 44px;
      height: 44px;
      padding: 0;
      border-color: transparent;
      background: transparent;
      border-radius: 10px;
    }
    h4 {
      margin: 0 0 12px;
      font-size: inherit;
      font-weight: 600;
    }
    .category + .category {
      margin-top: 24px;
      padding-top: 20px;
      border-top: 1px solid var(--divider-color);
    }
    .category h4 {
      margin: 0 0 8px;
      font-size: calc(15px + 1pt);
      font-weight: 600;
    }
    dl {
      display: grid;
      grid-template-columns: max-content 1fr;
      gap: 8px 16px;
      margin: 24px 0;
    }
    dd {
      margin: 0;
      overflow-wrap: anywhere;
    }
    .timeline {
      margin: 44px 0 24px;
    }
    .schedule-title {
      margin: 0;
      font-size: calc(22px + 1pt);
    }
    .tool ha-icon {
      color: var(--secondary-text-color);
    }
    details {
      margin-top: 28px;
      border-top: 1px solid var(--divider-color);
      padding-top: 16px;
    }
    summary {
      cursor: pointer;
      min-height: 36px;
      line-height: 36px;
      color: var(--primary-color);
    }
    .description {
      max-width: 90ch;
      line-height: 1.6;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th,
    td {
      text-align: start;
      padding: 10px 8px;
      border-bottom: 1px solid var(--divider-color);
      overflow-wrap: anywhere;
    }
    .warning {
      color: var(--warning-color, #b65e00);
    }
    @media (max-width: 420px) {
      dl {
        grid-template-columns: 1fr;
      }
      dd {
        margin-bottom: 8px;
      }
    }
    ${toolbarColors}
  `;
}
