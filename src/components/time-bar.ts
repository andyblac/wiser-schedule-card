import { customElement } from './register-element';
/* eslint-disable @typescript-eslint/no-explicit-any */
import { LitElement, html, css, TemplateResult, CSSResultGroup } from 'lit';
import { property } from 'lit/decorators.js';
import { HomeAssistant } from 'custom-card-helpers';

import { getLocale } from '../helpers';
import { formatAmPm, formatTime } from '../data/date-time/format_time';
import { timeToString } from '../data/date-time/time';
import { stringToDate } from '../data/date-time/string_to_date';
import { tariffTimeFormatter } from '../data/tariffs';

const SEC_PER_HOUR = 3600;

@customElement('wiser-time-bar')
export class TimeBar extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ attribute: false }) rangeStart?: number;
  @property({ attribute: false }) rangeEnd?: number;
  @property() timeZone = 'UTC';
  private resizeObserver?: ResizeObserver;
  private measuredWidth = 0;
  connectedCallback() {
    super.connectedCallback();
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver((entries) => {
        const width = entries[0]?.contentRect.width || 0;
        if (Math.abs(width - this.measuredWidth) > 1) {
          this.measuredWidth = width;
          this.requestUpdate();
        }
      });
      this.resizeObserver.observe(this);
    }
  }
  disconnectedCallback() {
    this.resizeObserver?.disconnect();
    super.disconnectedCallback();
  }

  protected render(): TemplateResult {
    if (this.hass && this.rangeStart !== undefined && this.rangeEnd !== undefined && this.rangeEnd > this.rangeStart) {
      const duration = this.rangeEnd - this.rangeStart;
      const width = this.measuredWidth || parseFloat(getComputedStyle(this).getPropertyValue('width')) || 460;
      const minimumHours = Math.max(1, Math.ceil(duration / 3600000 / Math.max(1, width / 60)));
      const hours = [1, 2, 3, 4, 6, 8, 12, 24].find((value) => value >= minimumHours) || 24;
      const time = tariffTimeFormatter(
        this.hass.locale.language,
        this.timeZone,
        this.hass.locale.time_format === '12' ? true : this.hass.locale.time_format === '24' ? false : undefined,
      );
      const ticks: number[] = [];
      for (let value = this.rangeStart; value < this.rangeEnd; value += hours * 3600000) ticks.push(value);
      if (ticks.length > 1 && this.rangeEnd - ticks[ticks.length - 1] < hours * 3600000 * 0.75) ticks.pop();
      ticks.push(this.rangeEnd);
      return html`<div id="time-bar" class="dated-time-wrapper">
        ${ticks.map(
          (value) =>
            html` <span style=${`left:${(100 * (value - this.rangeStart!)) / duration}%`} title=${time(value)}
              >${time(value)}</span
            >`,
        )}
      </div>`;
    }
    return html` <div id="time-bar" class="time-wrapper">${this.renderTimes()}</div> `;
  }

  renderTimes(): TemplateResult | TemplateResult[] {
    if (this.hass) {
      const fullWidth = parseFloat(getComputedStyle(this).getPropertyValue('width')) || 460;
      const allowedStepSizes = [1, 2, 3, 4, 6, 8, 12];
      const segmentWidth = formatAmPm(getLocale(this.hass)) ? 55 : 40;
      let stepSize = Math.ceil(24 / (fullWidth / segmentWidth));
      while (!allowedStepSizes.includes(stepSize)) stepSize++;

      const nums = [0, ...Array.from(Array(24 / stepSize - 1).keys()).map((e) => (e + 1) * stepSize), 24];

      return nums.map((e) => {
        const isSpacer = e == 0 || e == 24;
        const w = isSpacer ? (stepSize / 48) * 100 : (stepSize / 24) * 100;
        return html`
          <div style="width: ${Math.floor(w * 100) / 100}%" class="${isSpacer ? '' : 'time'}">
            ${
              !isSpacer
                ? formatTime(
                    stringToDate(timeToString(e * SEC_PER_HOUR)),
                    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
                    getLocale(this.hass!),
                  )
                : ''
            }
          </div>
        `;
      });
    }
    return html``;
  }

  static get styles(): CSSResultGroup {
    return css`
      :host {
        display: block;
        max-width: 100%;
        overflow: hidden;
      }
      .dated-time-wrapper {
        position: relative;
        height: 25px;
        white-space: nowrap;
        overflow: hidden;
      }
      .dated-time-wrapper span {
        position: absolute;
        top: 0;
        font-size: calc(12px + 1pt);
        color: var(--secondary-text-color);
        transform: translateX(-50%);
      }
      .dated-time-wrapper span:first-child {
        transform: none;
      }
      .dated-time-wrapper span:last-child {
        transform: translateX(-100%);
      }
      div.outer {
        width: 100%;
        overflow-x: hidden;
        overflow-y: hidden;
        border-radius: 5px;
      }
      div.time-wrapper {
        white-space: nowrap;
        transition:
          width 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67),
          margin 0.2s cubic-bezier(0.17, 0.67, 0.83, 0.67);
        overflow: auto;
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
      @keyframes fadeIn {
        99% {
          visibility: hidden;
        }
        100% {
          visibility: visible;
        }
      }
    `;
  }
}
