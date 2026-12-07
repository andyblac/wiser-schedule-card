import '../components/home-navigation';
import '../components/card-header';
import '../components/tariff-chart';
import { loadHaHistoryPicker } from '../components/ha-history-picker';
import { LitElement, html, css, PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { customElement } from '../components/register-element';
import { SubscribeMixin } from '../components/subscribe-mixin';
import { fetchTariffs } from '../data/websockets';
import {
  tariffDays,
  tariffRange,
  tariffDailyAverages,
  tariffTimeFormatter,
  tariffDateKey,
  shiftTariffDate,
  tariffDayBounds,
  type TariffDay,
} from '../data/tariffs';
import { fetchTariffHistoryRange, findTariffEntity, type TariffHistory } from '../data/tariff-history';
import { localizeForHass } from '../localize/localize';
import type { TariffData, TariffInterval, WiserEventData, WiserScheduleCardConfig } from '../types';

const TARIFF_TABS = ['current_day', 'forecast', 'history'] as const;
type TariffTab = (typeof TARIFF_TABS)[number];
type TariffView = TariffDay & { unit: string | null };

@customElement('wiser-tariff-schedule')
export class TariffSchedule extends SubscribeMixin(LitElement) {
  @property({ attribute: false }) config!: WiserScheduleCardConfig;
  @state() private data?: TariffData;
  @state() private tab: TariffTab = 'current_day';
  @state() private loading = true;
  @state() private error = false;
  @state() private now = Date.now();
  @state() private historyStart = 0;
  @state() private historyEnd = 0;
  @state() private pickerReady = false;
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
    start: number;
    end: number;
    days: TariffView[];
  };
  private averageCache = new WeakMap<TariffDay, { zone: string; rows: ReturnType<typeof tariffDailyAverages> }>();
  private averages(day: TariffDay) {
    const cached = this.averageCache.get(day);
    if (cached?.zone === this.zone) return cached.rows;
    const rows = tariffDailyAverages(day.intervals, this.zone, day.start, day.end);
    this.averageCache.set(day, { zone: this.zone, rows });
    return rows;
  }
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
            if (this.tab === 'history' && this.historyStart <= Date.now() && this.historyEnd >= Date.now())
              void this.loadHistory();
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
      this.historyStart = 0;
      this.historyEnd = 0;
      this.historyZone = undefined;
      this.tab = 'current_day';
      void this.load();
    } else if (this.tab === 'history' && this.historyStart && this.historyZone && this.historyZone !== this.zone) {
      this.now = Date.now();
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
      if (!this.historyStart) {
        const bounds = tariffDayBounds(shiftTariffDate(this.today, -1), this.zone);
        this.historyStart = bounds.start;
        this.historyEnd = bounds.end - 1;
      }
      void this.loadHistory();
    }
  }
  private handleTabKeydown(event: KeyboardEvent, tab: TariffTab) {
    const index = TARIFF_TABS.indexOf(tab);
    let next: number;
    if (event.key === 'ArrowRight') next = (index + 1) % TARIFF_TABS.length;
    else if (event.key === 'ArrowLeft') next = (index + TARIFF_TABS.length - 1) % TARIFF_TABS.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = TARIFF_TABS.length - 1;
    else return;
    event.preventDefault();
    const selected = TARIFF_TABS[next];
    if (this.tab !== selected) this.selectTab(selected);
    void this.updateComplete.then(() => {
      this.renderRoot.querySelector<HTMLButtonElement>(`#tariff-tab-${selected}`)?.focus();
    });
  }
  private changeHistoryRange(event: CustomEvent<{ value: { startDate: Date; endDate: Date } }>) {
    const value = event.detail?.value;
    const start = value?.startDate?.getTime();
    const end = value?.endDate?.getTime();
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) return;
    this.historyStart = start;
    this.historyEnd = end;
    void this.loadHistory();
  }
  private async loadHistory() {
    if (!this.hass || !this.config || !this.historyStart) return;
    const request = ++this.historyRequest;
    const zone = this.zone;
    const start = this.historyStart;
    const end = this.historyEnd;
    this.historyZone = zone;
    this.historyLoading = true;
    this.historyError = '';
    this.history = undefined;
    try {
      await loadHaHistoryPicker();
      if (request !== this.historyRequest) return;
      this.pickerReady = true;
      const entity = this.entity || (await findTariffEntity(this.hass, this.config.hub));
      if (request !== this.historyRequest) return;
      if (!entity) {
        this.historyError = 'history_sensor_missing';
        return;
      }
      this.entity = entity;
      const history = await fetchTariffHistoryRange(this.hass, entity, start, end);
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
      cached.historical === history &&
      cached.start === this.historyStart &&
      cached.end === this.historyEnd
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
      .map(([unit, intervals]) =>
        (history ? tariffRange(intervals, this.historyStart, this.historyEnd) : tariffDays(intervals, this.zone)).map(
          (day) => ({ ...day, unit }),
        ),
      )
      .reduce((all, group) => all.concat(group), []);
    this.dayCache = { source, unit, zone, historical: history, start: this.historyStart, end: this.historyEnd, days };
    return days;
  }
  private renderDailyAverages(day: TariffView, date: Intl.DateTimeFormat, coverage: Intl.NumberFormat) {
    const label = (key: string) => this.label(key);
    return html` <section class="daily-averages" aria-label=${label('daily_averages')}>
      <h4>${label('daily_averages')}</h4>
      <p class="average-help">${label('daily_averages_help')}</p>
      <table>
        <caption class="sr-only">
          ${label('daily_averages')} · ${day.unit || label('unknown_unit')}
        </caption>
        <thead>
          <tr>
            <th>${label('date')}</th>
            <th>${label('daily_average')}</th>
            <th>${label('coverage')}</th>
          </tr>
        </thead>
        <tbody>
          ${this.averages(day).map(
            (row) =>
              html`<tr>
                <td>${date.format(row.start)}</td>
                <td>
                  ${row.average === null ? '—' : this.price(row.average, day.unit)}
                  ${row.statistics ? html`<span class="average-source">${label('hourly_averages')}</span>` : ''}
                </td>
                <td>
                  ${coverage.format(row.coverage)}${row.partial ? html`<span class="average-source">${label('partial')}</span>` : ''}
                </td>
              </tr>`,
          )}
        </tbody>
      </table>
    </section>`;
  }
  private renderIntervals(day: TariffView, history: boolean, stamp: (value: number) => string) {
    const label = (key: string) => this.label(key);
    return html`<table class="intervals">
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
          return html`<tr class=${active ? 'current' : ''} aria-current=${active ? 'time' : 'false'}>
            <td>${stamp(interval.start)}</td>
            <td>${stamp(interval.end)}</td>
            <td>
              ${this.price(interval.price, day.unit)}${active ? html` <span class="badge">${label('current')}</span>` : ''}
            </td>
            ${history ? html`<td class="source">${label(interval.source === 'statistics' ? 'hourly_averages' : 'recorded')}</td>` : ''}
          </tr>`;
        })}
      </tbody>
    </table>`;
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
    const date = new Intl.DateTimeFormat(locale, {
      timeZone: this.zone,
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
    const headingDate = new Intl.DateTimeFormat(locale, {
      timeZone: this.zone,
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    const coverage = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 });
    const stamp = (value: number) => (history ? `${date.format(value)} ${time(value)}` : time(value));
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
      <nav class="tabs" role="tablist" aria-label=${label('title')}>
        ${TARIFF_TABS.map(
          (tab) =>
            html`<button
              class="view-tab"
              id=${`tariff-tab-${tab}`}
              type="button"
              role="tab"
              aria-controls="tariff-content"
              aria-selected=${this.tab === tab}
              tabindex=${this.tab === tab ? 0 : -1}
              @click=${() => this.selectTab(tab)}
              @keydown=${(event: KeyboardEvent) => this.handleTabKeydown(event, tab)}
            >
              ${label(tab === 'current_day' ? 'today' : tab)}
            </button>`,
        )}
      </nav>
      <section id="tariff-content" role="tabpanel" aria-labelledby=${`tariff-tab-${this.tab}`} tabindex="0">
        ${
          history
            ? this.pickerReady
              ? html`<div class="date-controls">
                  <ha-date-range-nav
                    .hass=${this.hass}
                    .startDate=${new Date(this.historyStart)}
                    .endDate=${new Date(this.historyEnd)}
                    extended-presets
                    time-picker
                    @value-changed=${this.changeHistoryRange}
                  ></ha-date-range-nav>
                </div>`
              : ''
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
                                  ${history ? `${headingDate.format(day.start)} – ${headingDate.format(day.end)}` : new Intl.DateTimeFormat(locale, { timeZone: this.zone, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(day.start)}
                                </h3>
                                <wiser-tariff-chart
                                  .hass=${this.hass}
                                  .day=${day}
                                  .range=${history}
                                  .timeZone=${this.zone}
                                  .unit=${day.unit}
                                  .now=${this.now}
                                ></wiser-tariff-chart>
                                ${history ? this.renderDailyAverages(day, date, coverage) : ''}
                                ${this.renderIntervals(day, history, stamp)}
                              </section>`,
                          )
                    }
                  `
        }
      </section>`;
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
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    button:disabled {
      color: var(--disabled-text-color, #888);
      cursor: default;
    }
    wiser-card-header {
      margin-bottom: 0;
    }
    .tabs {
      display: flex;
      flex-shrink: 0;
      min-width: 0;
      margin: 12px 0 16px;
      overflow-x: auto;
      border-bottom: 1px solid var(--divider-color);
    }
    .view-tab {
      flex: 0 0 auto;
      min-height: 44px;
      padding: 0 16px;
      border: 0;
      border-radius: 0;
      border-bottom: 3px solid transparent;
      color: var(--secondary-text-color);
      font: inherit;
      font-size: 17px;
      background: transparent;
      cursor: pointer;
      white-space: nowrap;
    }
    .view-tab[aria-selected='true'] {
      color: var(--primary-color);
      border-bottom-color: currentColor;
    }
    .view-tab:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: -4px;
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
    ha-date-range-nav {
      display: block;
      max-width: 100%;
    }
    ha-date-range-nav::part(range-input) {
      max-width: 100%;
    }
    .daily-averages {
      margin: 16px 0 24px;
    }
    h4 {
      font-size: 1rem;
      margin: 0 0 8px;
    }
    .average-help,
    .average-source {
      font-size: 0.8rem;
      color: var(--secondary-text-color);
    }
    .average-help {
      margin: 0 0 8px;
    }
    .average-source {
      display: block;
      margin-top: 4px;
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
