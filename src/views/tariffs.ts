import '../components/home-navigation';
import '../components/card-header';
import { LitElement, html, css, PropertyValues } from 'lit';
import { property, state } from 'lit/decorators.js';
import { customElement } from '../components/register-element';
import { SubscribeMixin } from '../components/subscribe-mixin';
import { fetchTariffs } from '../data/websockets';
import { tariffDays } from '../data/tariffs';
import { localizeForHass } from '../localize/localize';
import type { TariffData, WiserEventData, WiserScheduleCardConfig } from '../types';

@customElement('wiser-tariff-schedule')
export class TariffSchedule extends SubscribeMixin(LitElement) {
  @property({ attribute: false }) config!: WiserScheduleCardConfig;
  @state() private data?: TariffData;
  @state() private tab: 'current_day' | 'forecast' = 'current_day';
  @state() private loading = true;
  @state() private error = false;
  @state() private now = Date.now();
  private request = 0;
  private clock?: ReturnType<typeof setInterval>;
  private localize(key: string) {
    return localizeForHass(this.hass, key);
  }
  connectedCallback() {
    super.connectedCallback();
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
          if (event.event === 'wiser_updated' && (!this.config.hub || event.hub === this.config.hub)) void this.load();
        },
        { type: 'wiser_updated' },
      ),
    ];
  }
  protected updated(changed: PropertyValues) {
    super.updated(changed);
    if (changed.has('config') || (changed.has('hass') && !changed.get('hass'))) {
      this.data = undefined;
      void this.load();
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
  private price(value: number) {
    const locale = this.hass?.locale?.language || 'en';
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: 2,
      maximumFractionDigits: 6,
      ...(this.data?.currency ? { style: 'currency', currency: this.data.currency } : {}),
    }).format(value);
  }
  protected render() {
    const label = (key: string) => this.localize('wiser.tariffs.' + key);
    const timeZone = this.hass?.config.time_zone || this.data?.time_zone || 'UTC';
    const locale = this.hass?.locale?.language || 'en';
    // Include the timezone offset so repeated autumn times remain distinguishable.
    const time = (value: number) =>
      new Intl.DateTimeFormat(locale, {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
        hour12:
          this.hass?.locale?.time_format === '24' ? false : this.hass?.locale?.time_format === '12' ? true : undefined,
      }).format(value);
    const days = tariffDays(this.data?.[this.tab] || [], timeZone);
    const prices: number[] = [];
    for (const day of days) for (const interval of day.intervals) prices.push(interval.price);
    const min = Math.min(...prices),
      max = Math.max(...prices);
    return html` <wiser-card-header .config=${this.config}>
        <h2 slot="heading">${label('title')}</h2>
        <p slot="subtitle">${label('read_only')}</p>
        <wiser-home-navigation .hass=${this.hass} active="tariffs" .canShowTariffs=${true}></wiser-home-navigation>
      </wiser-card-header>
      <div class="tabs" role="group" aria-label=${label('title')}>
        ${(['current_day', 'forecast'] as const).map(
          (tab) =>
            html`<button
              type="button"
              aria-pressed=${this.tab === tab}
              @click=${() => {
            this.tab = tab;
          }}
            >
              ${label(tab === 'current_day' ? 'today' : 'forecast')}
            </button>`,
        )}
      </div>
      ${
        this.loading
          ? html`<p role="status">${this.localize('common.loading')}</p>`
          : this.error
            ? html` <p role="alert">${this.localize('common.load_failed')}</p>
                <button type="button" @click=${this.load}>${this.localize('common.retry')}</button>`
            : !this.data?.available
              ? html` <p role="status">${label('unavailable')}</p>`
              : html`
                  <p class="unit">${this.data.unit || label('no_currency')} · ${timeZone}</p>
                  <div class="summary">
                    ${(['current_price', 'daily_average'] as const).map((key) =>
            typeof this.data?.[key] === 'number'
              ? html` <div><span>${label(key)}</span><strong>${this.price(this.data![key]!)}</strong></div>`
              : '',
          )}
                  </div>
                  ${
          !days.length
            ? html`<p role="status">${label('empty')}</p>`
            : days.map(
                (day) =>
                  html` <section>
                    <h3>
                      ${new Intl.DateTimeFormat(locale, { timeZone, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(day.start)}
                    </h3>
                    <div class="timeline" aria-hidden="true">
                      ${day.intervals.map(
                (interval) =>
                  html`<div
                    class="segment"
                    style=${`left:${(100 * (interval.start - day.start)) / (day.end - day.start)}%;width:${(100 * (interval.end - interval.start)) / (day.end - day.start)}%;background:hsl(${max === min ? 120 : (120 * (max - interval.price)) / (max - min)} 60% 40%)`}
                    title=${`${time(interval.start)} – ${time(interval.end)}: ${this.price(interval.price)}`}
                  ></div>`,
              )}
                    </div>
                    <div class="bounds"><span>${time(day.start)}</span><span>${time(day.end)}</span></div>
                    <table>
                      <caption class="sr-only">
                        ${label('title')} · ${day.date}
                      </caption>
                      <thead>
                        <tr>
                          <th>${this.localize('wiser.labels.start')}</th>
                          <th>${this.localize('wiser.labels.end')}</th>
                          <th>${label('price')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${day.intervals.map((interval) => {
                const active = interval.start <= this.now && this.now < interval.end;
                return html`<tr class=${active ? 'current' : ''} aria-current=${active ? 'time' : 'false'}>
                  <td>${time(interval.start)}</td>
                  <td>${time(interval.end)}</td>
                  <td>
                    ${this.price(interval.price)}${active ? html` <span class="badge">${label('current')}</span>` : ''}
                  </td>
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
      margin: 24px 0 12px;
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
    button[aria-pressed='true'] {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .tabs {
      display: flex;
      gap: 8px;
      margin: 16px 0;
    }
    .unit,
    .bounds {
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
    .timeline {
      position: relative;
      height: 24px;
      border-radius: 6px;
      overflow: hidden;
      background: var(--divider-color, #ddd);
    }
    .segment {
      position: absolute;
      height: 100%;
      box-sizing: border-box;
      border-right: 1px solid var(--card-background-color, #fff);
    }
    .bounds {
      display: flex;
      justify-content: space-between;
      margin: 4px 0 12px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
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
