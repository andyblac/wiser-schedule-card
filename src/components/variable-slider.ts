import { customElement } from './register-element';
import { LitElement, html, css, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { commonStyle } from '../styles';
import { formatScheduleValue } from '../data/format-number';
import { fireEvent, HomeAssistant } from 'custom-card-helpers';

@customElement('wiser-variable-slider')
export class VariableSlider extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @property({ type: Number })
  min = 0;

  @property({ type: Number })
  max = 255;

  @property({ type: Number })
  step = 1;

  //raw value
  @property({ type: Number })
  set value(value: number) {
    value = isNaN(value) ? this.min : this._roundedValue(value / this.scaleFactor);
    this._displayedValue = value;
  }

  @property({ type: Number })
  scaleFactor = 1;

  @property({ type: String })
  unit = '';

  @property({ type: Boolean })
  optional = false;

  @property({ type: Boolean })
  disabled = false;

  @property({ type: Boolean })
  deferChange = false;

  @property({ type: Number })
  _displayedValue = 0;

  @property({ type: String }) label = '';
  @property({ type: String }) minLabel = '';
  @property({ type: String }) maxLabel = '';

  render(): TemplateResult {
    return html`
      <div class="checkbox-container">
        <div class="checkbox">${this.getCheckbox()}</div>
        <div class="slider">${this.getSlider()}</div>
        <div class="value${this.disabled ? ' disabled' : ''}">
          ${formatScheduleValue(this.hass, this._displayedValue, this.unit)}
        </div>
        ${this.minLabel || this.maxLabel ? html`<div class="end-labels${this.disabled ? ' disabled' : ''}"><span>${this.minLabel}</span><span>${this.maxLabel}</span></div>` : ''}
      </div>
    `;
  }

  getSlider(): TemplateResult {
    return html`<input
      type="range"
      aria-label=${this.label}
      min=${this.min}
      max=${this.max}
      step=${this.step}
      .value=${String(this._displayedValue)}
      ?disabled=${this.disabled}
      @input=${this._updateValue}
      @change=${this._commitValue}
    />`;
  }

  getCheckbox(): TemplateResult {
    if (!this.optional) return html``;
    return html`
      <input
        type="checkbox"
        aria-label=${[this.hass?.localize('ui.common.enable'), this.label].filter(Boolean).join(': ')}
        @change=${this._toggleChecked}
        .checked=${!this.disabled}
      />
    `;
  }

  private _toggleChecked(e: Event) {
    const checked = (e.target as HTMLInputElement).checked;
    this.disabled = !checked;
    const value = this.disabled ? null : this._scaledValue(this._displayedValue);
    fireEvent(this, 'value-changed', { value: value });
  }

  private _updateValue(e: Event) {
    let value = Number((e.target as HTMLInputElement).value);
    this._displayedValue = value;
    value = this._scaledValue(this._displayedValue);
    if (this.deferChange) {
      this.dispatchEvent(new CustomEvent('value-input', { detail: { value }, bubbles: true, composed: true }));
    } else {
      fireEvent(this, 'value-changed', { value });
    }
  }

  private _commitValue() {
    if (!this.deferChange) return;
    fireEvent(this, 'value-changed', { value: this._scaledValue(this._displayedValue) });
  }

  private _roundedValue(value: number) {
    value = Math.round(value / this.step) * this.step;
    value = parseFloat(value.toPrecision(12));
    if (value > this.max) value = this.max;
    else if (value < this.min) value = this.min;
    return value;
  }

  private _scaledValue(value: number) {
    value = this._roundedValue(value);
    value = value * this.scaleFactor;
    value = parseFloat(value.toFixed(2));
    return value;
  }

  static styles = css`
    ${commonStyle} :host {
      width: 100%;
    }
    div.checkbox-container {
      grid-template-rows: 36px auto;
    }
    .end-labels {
      grid-column: 2;
      grid-row: 2;
      display: flex;
      justify-content: space-between;
      gap: 8px;
      color: var(--secondary-text-color);
      font-size: calc(12px + 1pt);
    }
    input[type='range'] {
      margin: 0;
      width: 100%;
    }
    input[type='range']:disabled {
      opacity: 0.38;
      cursor: default;
    }
    div.checkbox-container div.value {
      width: 6.5ch;
      min-width: 6.5ch;
      justify-content: flex-end;
    }
  `;
}
