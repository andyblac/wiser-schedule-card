import { formatNumberForHass, localeForHass } from '../data/format-number';
import { formatAmPm } from '../data/date-time/format_time';
import { LitElement, html, svg, css } from 'lit';
import { property } from 'lit/decorators.js';
import type { HomeAssistant } from 'custom-card-helpers';
import { customElement } from './register-element';
import { localizeForHass } from '../localize/localize';
import { tariffChart, tariffTimeFormatter, tariffDateKey, type TariffDay } from '../data/tariffs';

@customElement('wiser-tariff-chart')
export class TariffChart extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property({ attribute: false }) day!: TariffDay;
  @property({ attribute: false }) unit: string | null = null;
  @property({ attribute: false }) now = Date.now();
  @property() timeZone = 'UTC';
  @property({ type: Boolean }) range = false;
  private geometry?: { day: TariffDay; chart: ReturnType<typeof tariffChart> };
  protected render() {
    if (!this.day?.intervals.length) return html``;
    const locale = localeForHass(this.hass).language;
    const zone = this.timeZone;
    const hour12 =
      formatAmPm(localeForHass(this.hass));
    const time = tariffTimeFormatter(locale, zone, hour12);
    const detailTime = tariffTimeFormatter(
      locale,
      zone,
      hour12,
      this.day.intervals.some((interval) => interval.source === 'recorder'),
    );
    const dates = new Intl.DateTimeFormat(locale, {
      timeZone: zone,
      month: 'short',
      day: 'numeric',
      ...(tariffDateKey(this.day.start, zone).slice(0, 4) !== tariffDateKey(this.day.end, zone).slice(0, 4)
        ? { year: 'numeric' }
        : {}),
    });
    const multipleDates = this.range && tariffDateKey(this.day.start, zone) !== tariffDateKey(this.day.end, zone);
    const detail = (value: number) => (this.range ? `${dates.format(value)} ${detailTime(value)}` : detailTime(value));
    const price = (value: number) => formatNumberForHass(this.hass, value, {minimumFractionDigits: 2, maximumFractionDigits: 6});
    const label = (key: string) => localizeForHass(this.hass, 'wiser.tariffs.' + key);
    if (this.geometry?.day !== this.day) this.geometry = { day: this.day, chart: tariffChart(this.day) };
    const chart = this.geometry.chart;
    const step =
      (hour12 ? 6 : 3) * 3600000;
    const ticks = this.range
      ? Array.from({ length: 5 }, (_, i) => this.day.start + ((this.day.end - this.day.start) * i) / 4)
      : Array.from(
          { length: Math.ceil((this.day.end - this.day.start) / step) },
          (_, index) => this.day.start + index * step,
        )
          .filter((value) => this.day.end - value >= step / 2)
          .concat(this.day.end);
    const current = this.now >= this.day.start && this.now < this.day.end;
    return html` <p class="unit">${this.unit || label('unknown_unit')}</p>
      <div class="chart">
        <div class="y-axis">
          ${chart.ticks.map((value) => html`<span style=${`top:${(chart.y(value) / 220) * 100}%`}>${price(value)}</span>`)}
        </div>
        <div class="plot">
          <svg
            viewBox="0 0 1000 220"
            preserveAspectRatio="none"
            role="img"
            aria-label=${`${label('price')} · ${this.unit || label('unknown_unit')}`}
          >
            ${chart.ticks.map((value) => svg`<path class="grid" d=${`M 0 ${chart.y(value)} H 1000`}></path>`)}
            ${chart.paths.map((path) => svg`<path class=${`price-line ${path.source === 'statistics' ? 'statistics' : ''}`} d=${path.d}></path>`)}
            ${current ? svg`<path class="now" d=${`M ${chart.x(this.now)} 0 V 220`}></path>` : ''}
            ${this.day.intervals.map(
              (
                interval,
              ) => svg`<rect class="hit-area" x=${chart.x(interval.start)} y="0" width=${chart.x(interval.end) - chart.x(interval.start)} height="220">
              <title>${`${detail(interval.start)} – ${detail(interval.end)}: ${price(interval.price)} ${this.unit || ''} · ${label(interval.source === 'statistics' ? 'hourly_averages' : interval.source === 'recorder' ? 'recorded' : 'price')}`}</title>
            </rect>`,
            )}
          </svg>
          <div class=${`time-axis ${multipleDates ? 'range-axis' : ''}`}>
            ${ticks.map(
              (value) =>
                html`<span
                  class=${value === this.day.start ? 'first' : value === this.day.end ? 'last' : ''}
                  style=${`left:${chart.x(value) / 10}%`}
                  >${multipleDates ? html`<small class="tick-date">${dates.format(value)}</small>` : ''}${time(value)}</span
                >`,
            )}
          </div>
        </div>
      </div>
      <div class="legend">
        ${chart.paths.some((path) => path.source !== 'statistics') ? html`<span><i class="line"></i>${label(chart.paths.some((path) => path.source === 'recorder') ? 'recorded' : 'price')}</span>` : ''}
        ${chart.paths.some((path) => path.source === 'statistics') ? html`<span><i class="line statistics"></i>${label('hourly_averages')}</span>` : ''}
        ${current ? html`<span><i class="current"></i>${label('current')}</span>` : ''}
      </div>`;
  }
  static styles = css`
    :host {
      display: block;
      --tariff-line: var(--wiser-tariff-color, var(--accent-color, #c933a0));
    }
    .unit {
      font-size: 0.8rem;
      color: var(--secondary-text-color);
      margin: 0 0 16px;
    }
    .chart {
      display: grid;
      grid-template-columns: max-content minmax(0, 1fr);
      gap: 8px;
      padding-top: 4px;
    }
    .y-axis {
      position: relative;
      height: 220px;
      min-width: 48px;
      font-size: 0.75rem;
      color: var(--secondary-text-color);
    }
    .y-axis span {
      position: absolute;
      right: 0;
      transform: translateY(-50%);
    }
    .plot {
      min-width: 0;
    }
    svg {
      display: block;
      width: 100%;
      height: 220px;
      overflow: visible;
    }
    path {
      fill: none;
      vector-effect: non-scaling-stroke;
    }
    .grid {
      stroke: var(--divider-color, #888);
      stroke-dasharray: 3 4;
      stroke-width: 1;
    }
    .price-line {
      stroke: var(--tariff-line);
      stroke-width: 2.5;
      stroke-linejoin: round;
    }
    .statistics {
      stroke-dasharray: 5 4;
    }
    .now {
      stroke: var(--primary-text-color, #fff);
      stroke-width: 1.5;
      stroke-dasharray: 6 5;
    }
    .hit-area {
      fill: transparent;
    }
    .hit-area:hover {
      fill: var(--primary-color);
      fill-opacity: 0.06;
    }
    .time-axis {
      position: relative;
      container-type: inline-size;
      height: 34px;
      color: var(--secondary-text-color);
      font-size: 0.7rem;
    }
    .tick-date {
      display: block;
      font: inherit;
    }
    .range-axis {
      height: 48px;
    }
    .time-axis span {
      position: absolute;
      padding-top: 8px;
      transform: translateX(-50%);
      white-space: nowrap;
    }
    .time-axis span::before {
      content: '';
      position: absolute;
      top: 0;
      left: 50%;
      height: 5px;
      border-left: 1px solid var(--disabled-text-color, #888);
    }
    .time-axis .first {
      transform: none;
    }
    .time-axis .first::before {
      left: 0;
    }
    .time-axis .last {
      transform: translateX(-100%);
    }
    .time-axis .last::before {
      left: 100%;
    }
    @container (max-width: 500px) {
      .time-axis span:nth-child(even):not(.last) {
        display: none;
      }
    }
    @container (max-width: 240px) {
      .time-axis span:not(.first):not(.last):not(:nth-child(5)) {
        display: none;
      }
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: 10px 20px;
      margin: 4px 0 16px;
      font-size: 0.8rem;
      color: var(--secondary-text-color);
    }
    .legend span {
      display: inline-flex;
      gap: 6px;
      align-items: center;
    }
    .legend i {
      width: 24px;
      display: inline-block;
      border-top: 2px solid var(--tariff-line);
    }
    .legend i.statistics {
      border-top-style: dashed;
    }
    .legend i.current {
      border-color: var(--primary-text-color);
      border-top-style: dashed;
    }
  `;
}
