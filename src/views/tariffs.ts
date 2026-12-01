import '../components/home-navigation';
import '../components/card-header';
import '../components/tariff-chart';
import { LitElement, html, css, PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { customElement } from '../components/register-element';
import { SubscribeMixin } from '../components/subscribe-mixin';
import { fetchTariffs } from '../data/websockets';
import { tariffDays, tariffTimeFormatter, tariffDateKey, shiftTariffDate, type TariffDay } from '../data/tariffs';
import { fetchTariffHistory, findTariffEntity, type TariffHistory } from '../data/tariff-history';
import { localizeForHass } from '../localize/localize';
import type { TariffData, TariffInterval, WiserEventData, WiserScheduleCardConfig } from '../types';

type TariffTab = 'current_day' | 'forecast' | 'history';

@customElement('wiser-tariff-schedule')
export class TariffSchedule extends SubscribeMixin(LitElement) {
  @property({ attribute: false }) config!: WiserScheduleCardConfig;
  @state() private data?: TariffData;
  @state() private tab: TariffTab = 'current_day';
  @state() private loading = true;
  @state() private error = false;
  @state() private now = Date.now();
  @state() private historyDate = '';
  @state() private history?: TariffHistory;
  @state() private historyLoading = false;
  @state() private historyError = '';
  private priceLocale = '';
  private priceFormats = new Map<string, Intl.NumberFormat>();
  private dayCache?: {
    source: TariffInterval[] | undefined;
    unit: string | null;
    zone: string;
    historical: boolean;
    days: Array<TariffDay & { unit: string | null }>;
  };
  private historyZone?: string;
  private entity?: string;
  private request = 0;
  private historyRequest = 0;
  private clock?: ReturnType<typeof setInterval>;
  private localize(key: string) {
    return localizeForHass(this.hass, key);
  }
  private label(key: string) {
    return this.localize('wiser.tariffs.' + key);
  }
  private get zone() {
    return this.hass?.config.time_zone || this.data?.time_zone || 'UTC';
  }
  private get today() {
    return tariffDateKey(this.now, this.zone);
  }

  connectedCallback() {
    super.connectedCallback();
    this.clock = setInterval(() => {
      this.now = Date.now();
    }, 30000);
    if (this.hasUpdated) {
      void this.load();
      if (this.tab === 'history') void this.loadHistory();
    }
  }
  disconnectedCallback() {
    ++this.request;
    ++this.historyRequest;
    clearInterval(this.clock);
    super.disconnectedCallback();
  }
  public hassSubscribe() {
    return [
      this.hass!.connection.subscribeMessage(
        (event: WiserEventData) => {
          if (this.config && event.event === 'wiser_updated' && (!this.config.hub || event.hub === this.config.hub)) {
            void this.load();
            if (this.tab === 'history' && this.historyDate === this.today) void this.loadHistory();
          }
        },
        { type: 'wiser_updated' },
      ),
    ];
  }
  protected updated(changed: PropertyValues) {
    super.updated(changed);
    if (changed.has('config') || (changed.has('hass') && !changed.get('hass'))) {
      ++this.historyRequest;
      this.data = undefined;
      this.history = undefined;
      this.historyError = '';
      this.entity = undefined;
      this.historyDate = '';
      this.historyZone = undefined;
      this.tab = 'current_day';
      void this.load();
    } else if (this.tab === 'history' && this.historyDate && this.historyZone && this.historyZone !== this.zone) {
      this.now = Date.now();
      if (this.historyDate > this.today) this.historyDate = this.today;
      void this.loadHistory();
    }
  }
  private async load() {
    if (!this.hass || !this.config) return;
    const request = ++this.request;
    if (!this.data) this.loading = true;
    this.error = false;
    try {
      const data = await fetchTariffs(this.hass, this.config.hub);
      if (request === this.request) {
        this.data = data;
        this.now = Date.now();
      }
    } catch {
      if (request === this.request) {
        this.error = true;
        this.data = undefined;
      }
    } finally {
      if (request === this.request) this.loading = false;
    }
  }
  private selectTab(tab: TariffTab) {
    this.tab = tab;
    if (tab === 'history') {
      if (!this.historyDate) this.historyDate = shiftTariffDate(this.today, -1);
      void this.loadHistory();
    }
  }
  private changeDate(date: string) {
    if (!date || date > this.today) return;
    this.historyDate = date;
    void this.loadHistory();
  }
  private async loadHistory() {
    if (!this.hass || !this.config || !this.historyDate) return;
    const request = ++this.historyRequest;
    const zone = this.zone;
    const date = this.historyDate;
    this.historyZone = zone;
    this.historyLoading = true;
    this.historyError = '';
    this.history = undefined;
    try {
      const entity = this.entity || (await findTariffEntity(this.hass, this.config.hub));
      if (request !== this.historyRequest) return;
      if (!entity) {
        this.historyError = 'history_sensor_missing';
        return;
      }
      this.entity = entity;
      const history = await fetchTariffHistory(this.hass, entity, date, zone);
      if (request === this.historyRequest) this.history = history;
    } catch {
      if (request === this.historyRequest) this.historyError = 'history_failed';
    } finally {
      if (request === this.historyRequest) this.historyLoading = false;
    }
  }
  private price(value: number, unit: string | null | undefined = this.data?.unit) {
    const locale = this.hass?.locale?.language || 'en';
    const currency =
      unit?.match(/^([A-Z]{3})\/kWh$/)?.[1] ||
      ({ '€/kWh': 'EUR', '£/kWh': 'GBP', '$/kWh': 'USD' } as Record<string, string>)[unit || ''];
    if (this.priceLocale !== locale) {
      this.priceFormats.clear();
      this.priceLocale = locale;
    }
    const key = currency || '';
    let formatter = this.priceFormats.get(key);
    if (!formatter) {
      formatter = new Intl.NumberFormat(locale, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 6,
        ...(currency ? { style: 'currency', currency } : {}),
      });
      this.priceFormats.set(key, formatter);
    }
    return formatter.format(value);
  }
  private daysForView(history: boolean) {
    const source = history ? this.history?.intervals : this.data?.[this.tab as 'current_day' | 'forecast'];
    const unit = history ? null : this.data?.unit || null;
    const zone = this.zone;
    const cached = this.dayCache;
    if (
      cached &&
      cached.source === source &&
      cached.unit === unit &&
      cached.zone === zone &&
      cached.historical === history
    )
      return cached.days;
    const groups = new Map<string | null, TariffInterval[]>();
    if (history) {
      for (const interval of source || []) {
        const unit = interval.unit || null;
        if (!groups.has(unit)) groups.set(unit, []);
        groups.get(unit)!.push(interval);
      }
    } else {
      groups.set(unit, source || []);
    }
    // Different historical units/currencies are never merged or relabelled using today's setting.
    const days = [...groups]
      .map(([unit, intervals]) => tariffDays(intervals, this.zone).map((day) => ({ ...day, unit })))
      .reduce((all, group) => all.concat(group), []);
    this.dayCache = { source, unit, zone, historical: history, days };
    return days;
  }
  protected render() {
    const history = this.tab === 'history';
    const label = (key: string) => this.label(key);
    const locale = this.hass?.locale?.language || 'en';
    const time = tariffTimeFormatter(
      locale,
      this.zone,
      this.hass?.locale?.time_format === '24' ? false : this.hass?.locale?.time_format === '12' ? true : undefined,
      history,
    );
    const days = this.daysForView(history);
    const loading = history ? this.historyLoading : this.loading;
    const error = history ? this.historyError : this.error ? 'load_failed' : '';
    const sources = new Set(this.history?.intervals.map((interval) => interval.source));
    return html` <wiser-card-header .config=${this.config}>
        <h2 slot="heading">${label('title')}</h2>
        <p slot="subtitle">${label('read_only')}</p>
        <wiser-home-navigation
          .hass=${this.hass}
          active="tariffs"
          .tariffsAvailable=${!!this.data?.available}
        ></wiser-home-navigation>
      </wiser-card-header>
      <div class="tabs" role="group" aria-label=${label('title')}>
        ${(['current_day', 'forecast', 'history'] as const).map(
          (tab) =>
            html`<button type="button" aria-pressed=${this.tab === tab} @click=${() => this.selectTab(tab)}>
              ${label(tab === 'current_day' ? 'today' : tab)}
            </button>`,
        )}
      </div>
      ${
        history
          ? html`<div class="date-controls">
              <button
                type="button"
                aria-label=${label('previous_day')}
                title=${label('previous_day')}
                @click=${() => this.changeDate(shiftTariffDate(this.historyDate, -1))}
              >
                ‹
              </button>
              <label
                >${label('date')}<input
                  type="date"
                  .value=${this.historyDate}
                  max=${this.today}
                  @change=${(event: Event) => this.changeDate((event.target as HTMLInputElement).value)}
              /></label>
              <button
                type="button"
                aria-label=${label('next_day')}
                title=${label('next_day')}
                ?disabled=${this.historyDate >= this.today}
                @click=${() => this.changeDate(shiftTariffDate(this.historyDate, 1))}
              >
                ›
              </button>
            </div>`
          : ''
      }
      ${
        loading
          ? html`<p role="status">${this.localize('common.loading')}</p>`
          : error
            ? html` <p role="alert">${history ? label(error) : this.localize('common.load_failed')}</p>
                <button type="button" @click=${() => (history ? this.loadHistory() : this.load())}>
                  ${this.localize('common.retry')}
                </button>`
            : !history && !this.data?.available
              ? html`<p role="status">${label('unavailable')}</p>`
              : html`
                  <p class="unit">
                    ${history ? label(sources.has('statistics') ? (sources.has('recorder') ? 'mixed_history' : 'hourly_averages') : 'recorded') : this.data?.unit || label('no_currency')}
                    · ${this.zone}
                  </p>
                  ${
                    !history
                      ? html`<div class="summary">
                          ${(['current_price', 'daily_average'] as const).map((key) =>
                            typeof this.data?.[key] === 'number'
                              ? html` <div>
                                  <span>${label(key)}</span><strong>${this.price(this.data![key]!)}</strong>
                                </div>`
                              : '',
                          )}
                        </div>`
                      : ''
                  }
                  ${
                    history && this.history?.statisticsFailed
                      ? html`<p role="alert">${label('statistics_failed')}</p>
                          <button type="button" @click=${this.loadHistory}>${this.localize('common.retry')}</button>`
                      : ''
                  }
                  ${
                    !days.length
                      ? html`<p role="status">${label(history ? 'history_empty' : 'empty')}</p>`
                      : days.map(
                          (day) =>
                            html` <section>
                              <h3>
                                ${new Intl.DateTimeFormat(locale, { timeZone: this.zone, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(day.start)}
                              </h3>
                              <wiser-tariff-chart
                                .hass=${this.hass}
                                .day=${day}
                                .timeZone=${this.zone}
                                .unit=${day.unit}
                                .now=${this.now}
                              ></wiser-tariff-chart>
                              <table>
                                <caption class="sr-only">
                                  ${label('title')} · ${day.date} · ${day.unit || label('unknown_unit')}
                                </caption>
                                <thead>
                                  <tr>
                                    <th>${this.localize('wiser.labels.start')}</th>
                                    <th>${this.localize('wiser.labels.end')}</th>
                                    <th>${label('price')}</th>
                                    ${history ? html`<th>${label('source')}</th>` : ''}
                                  </tr>
                                </thead>
                                <tbody>
                                  ${day.intervals.map((interval) => {
                                    const active = !history && interval.start <= this.now && this.now < interval.end;
                                    return html`<tr
                                      class=${active ? 'current' : ''}
                                      aria-current=${active ? 'time' : 'false'}
                                    >
                                      <td>${time(interval.start)}</td>
                                      <td>${time(interval.end)}</td>
                                      <td>
                                        ${this.price(interval.price, day.unit)}${active ? html` <span class="badge">${label('current')}</span>` : ''}
                                      </td>
                                      ${history ? html`<td class="source">${label(interval.source === 'statistics' ? 'hourly_averages' : 'recorded')}</td>` : ''}
                                    </tr>`;
                                  })}
                                </tbody>
                              </table>
                            </section>`,
                        )
                  }
                `
      }`;
  }
  static styles = css`
    :host {
      display: block;
      color: var(--primary-text-color);
    }
    h2 {
      margin: 0;
    }
    h3 {
      font-size: 1rem;
      margin: 24px 0 16px;
    }
    button {
      border: 1px solid var(--divider-color, #888);
      border-radius: 18px;
      padding: 10px 18px;
      background: var(--card-background-color);
      color: var(--primary-text-color);
      cursor: pointer;
      font: inherit;
    }
    button:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    button[aria-pressed='true'] {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    button:disabled {
      color: var(--disabled-text-color, #888);
      cursor: default;
    }
    .tabs {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin: 16px 0;
    }
    .unit {
      color: var(--secondary-text-color);
      font-size: 0.85rem;
    }
    .summary {
      display: flex;
      gap: 24px;
      flex-wrap: wrap;
    }
    .summary span,
    .summary strong {
      display: block;
    }
    .summary span {
      color: var(--secondary-text-color);
      font-size: 0.85rem;
    }
    .summary strong {
      margin-top: 6px;
      font-size: 1.25rem;
    }
    .date-controls {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: 8px;
    }
    .date-controls label {
      display: flex;
      flex-direction: column;
      gap: 4px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    input {
      box-sizing: border-box;
      min-width: 140px;
      min-height: 44px;
      padding: 8px;
      font: inherit;
      color: var(--primary-text-color);
      background: var(--card-background-color);
      border: 1px solid var(--divider-color, #888);
      border-radius: 8px;
      color-scheme: var(--ha-color-scheme, normal);
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.85rem;
    }
    th,
    td {
      text-align: start;
      padding: 10px 4px;
      border-bottom: 1px solid var(--divider-color, #ddd);
    }
    th {
      color: var(--secondary-text-color);
      font-weight: 500;
    }
    th:last-child,
    td:last-child {
      text-align: end;
    }
    .source {
      font-size: 0.75rem;
      overflow-wrap: anywhere;
    }
    .current {
      background: var(--secondary-background-color, #eee);
      font-weight: 600;
    }
    .badge {
      display: block;
      color: var(--primary-color);
      font-size: 0.75rem;
    }
    .sr-only {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }
  `;
}
