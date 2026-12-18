import { formatWiserError } from '../data/websockets';
import { LitElement, html, css } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { HomeAssistant } from 'custom-card-helpers';
import { customElement } from './register-element';
import { localizeForHass } from '../localize/localize';

@customElement('wiser-heating-status')
export class HeatingStatus extends LitElement {
  @property({ attribute: false }) hass?: HomeAssistant;
  @property() entityId?: string;
  @property() passiveStrategyEntityId?: string;
  @property({ type: Boolean }) editable = false;
  @property({ type: Boolean }) assigned = false;
  @state() private busy = false;
  @state() private error = '';
  private text(key: string) {
    return localizeForHass(this.hass, 'wiser.heating.' + key);
  }

  private get entity() {
    return this.entityId ? this.hass?.states[this.entityId] : undefined;
  }
  private get available() {
    return this.entity && !['unknown', 'unavailable'].includes(this.entity.state);
  }
  private get cancelOverridesPreset(): string | undefined {
    const modes = this.entity?.attributes.preset_modes;
    if (!Array.isArray(modes)) return;
    // Prefer the current integration key, but send the exact advertised legacy value.
    return modes.includes('cancel_overrides')
      ? 'cancel_overrides'
      : modes.includes('Cancel Overrides')
        ? 'Cancel Overrides'
        : undefined;
  }
  private get canResume() {
    const a = this.entity?.attributes;
    return (
      this.assigned &&
      this.entity?.state === 'auto' &&
      (a?.is_boosted || a?.is_override) &&
      Boolean(this.cancelOverridesPreset)
    );
  }
  private async change(mode: string) {
    if (!this.hass || !this.entityId || !this.editable || this.busy || !this.available) return;
    if (
      !['auto', 'heat', 'off'].includes(mode) ||
      !this.entity!.attributes.hvac_modes?.includes(mode) ||
      (mode === 'auto' && !this.assigned)
    )
      return;
    const entityId = this.entityId;
    const cancelPreset = this.cancelOverridesPreset;
    this.busy = true;
    this.error = '';
    let service = 'climate.set_hvac_mode';
    try {
      if (this.entity!.state !== mode)
        await this.hass.callService('climate', 'set_hvac_mode', { entity_id: entityId, hvac_mode: mode });
      if (
        mode === 'auto' &&
        cancelPreset &&
        (this.entity?.attributes.is_override || this.entity?.attributes.is_boosted)
      ) {
        service = 'climate.set_preset_mode';
        await this.hass.callService('climate', 'set_preset_mode', {
          entity_id: entityId,
          preset_mode: cancelPreset,
        });
      }
    } catch (error) {
      this.error = await formatWiserError(this.hass, error, service, this.text('failed'));
    } finally {
      this.busy = false;
    }
  }
  render() {
    const entity = this.entity;
    if (!this.hass) return html``;
    const a = entity?.attributes;
    const strategy = this.passiveStrategyEntityId ? this.hass.states[this.passiveStrategyEntityId]?.state : undefined;
    const knownPassiveStrategy = ['modulating', 'temperature_limiter'].includes(strategy || '');
    const passiveMode = !a?.is_passive ? 'off' : knownPassiveStrategy ? `strategy_${strategy}` : 'unknown';
    // Accept legacy CamelCase origins and the integration's normalized enum values.
    const origin = String(a?.target_temperature_origin || '')
      .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
      .toLowerCase();
    const status = !this.available
      ? 'unavailable'
      : !this.assigned
        ? 'unassigned'
        : entity!.state === 'off'
          ? 'off'
          : entity!.state === 'heat'
            ? 'manual'
            : a?.is_boosted
              ? 'boost'
              : a?.is_override
                ? 'override'
                : (
                    {
                      from_schedule: 'following',
                      from_away_mode: 'away',
                      from_comfort_mode: 'comfort',
                      from_eco_iq: 'eco',
                      from_manual_override_during_away: 'away',
                      from_boost_during_away: 'away',
                    } as Record<string, string>
                  )[origin] || 'unknown';
    const modes = (entity?.attributes.hvac_modes || []).filter(
      (mode: string) => ['auto', 'heat', 'off'].includes(mode) && (mode !== 'auto' || this.assigned),
    );
    const activity =
      a?.is_heating === true || a?.hvac_action === 'heating'
        ? this.text('heating')
        : a?.is_heating === false || a?.hvac_action === 'idle'
          ? this.text('idle')
          : this.text('unknown');
    return html`<div class="details">
        <div class="detail" role="status">
          <span>${this.text('status')}:</span>
          <span>${this.text(status)}</span>
        </div>
        ${
          this.available && (a?.is_passive || knownPassiveStrategy)
            ? html`<div class="detail">
                <span>${this.text('passive')}:</span>
                <span>${this.text(passiveMode)}</span>
              </div>`
            : ''
        }
        ${
          this.available
            ? html`<div class="detail">
                <span>${this.text('activity')}:</span>
                <span>${activity}</span>
              </div>`
            : ''
        }
      </div>
      ${
        this.editable && entity
          ? html`<ha-selector
                .hass=${this.hass}
                .label=${this.text('mode')}
                .selector=${{ select: { mode: 'dropdown', options: modes.map((value: string) => ({ value, label: this.text(value === 'heat' ? 'manual' : value) })) } }}
                .value=${entity.state}
                .required=${true}
                .disabled=${!this.available || this.busy}
                @value-changed=${(event: CustomEvent) => {
                  event.stopPropagation();
                  void this.change(event.detail.value);
                }}
              ></ha-selector>
              ${this.canResume ? html`<ha-button .disabled=${this.busy} @click=${() => this.change('auto')}>${this.text('resume')}</ha-button>` : ''}`
          : ''
      }
      ${this.error ? html`<p role="alert">${this.error}</p>` : ''}`;
  }
  static styles = css`
    :host {
      display: block;
      border-top: 1px solid var(--divider-color);
      margin-top: 12px;
      padding-top: 12px;
    }
    .details {
      display: grid;
      gap: 8px;
    }
    .detail {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 16px;
      font-size: inherit;
      line-height: 1.5;
    }
    .detail > :first-child {
      color: var(--secondary-text-color);
    }
    .detail > :last-child {
      color: var(--primary-text-color);
      text-align: right;
    }
    p {
      margin: 8px 0;
      color: var(--secondary-text-color);
    }
    ha-selector {
      display: block;
      margin-top: 12px;
      max-width: 300px;
    }
  `;
}
