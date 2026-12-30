import { LitElement, html, css } from 'lit';
import { property } from 'lit/decorators.js';
import { customElement } from './register-element';

export interface ScheduleTile {
  title: string;
  subtitle: string;
  icon: string;
  value: unknown;
}

/** One tile renderer for editable weekly schedules and generated Smart plans. */
@customElement('wiser-schedule-tiles')
export class ScheduleTiles extends LitElement {
  @property({ attribute: false }) items: ScheduleTile[] = [];
  @property() viewType = '';
  render() {
    return html`<div class=${this.viewType === 'list' ? 'tiles list' : 'tiles'}>
      ${this.items.map(
        (item) =>
          html` <button
            class="schedule-tile"
            @click=${() => this.dispatchEvent(new CustomEvent('tile-selected', { detail: item.value }))}
          >
            <ha-icon .icon=${item.icon}></ha-icon
            ><span><strong>${item.title}</strong><small>${item.subtitle}</small></span
            ><span aria-hidden="true">›</span>
          </button>`,
      )}
    </div>`;
  }
  static styles = css`
    :host {
      display: block;
      min-width: 0;
      color: var(--primary-text-color);
    }
    .tiles {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(min(100%, 210px), 1fr));
      gap: 10px;
    }
    .tiles.list {
      grid-template-columns: 1fr;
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
    button:hover {
      border-color: var(--primary-color);
    }
    button:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 3px;
    }
    .schedule-tile {
      display: flex;
      align-items: center;
      gap: 12px;
      text-align: start;
      min-height: 82px;
    }
    ha-icon {
      color: var(--primary-color);
      flex-shrink: 0;
    }
    .schedule-tile span:first-of-type {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    strong {
      display: block;
      font-weight: 500;
    }
    small {
      display: block;
      color: var(--secondary-text-color);
      margin-top: 4px;
    }
  `;
}
