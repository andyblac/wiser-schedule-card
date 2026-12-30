import type { HomeAssistant } from 'custom-card-helpers';
import { localizeForHass } from '../localize/localize';

// Load HA's selector through a built-in card editor, which imports ha-form.
// This avoids depending on the user having opened an editor earlier in the session.
export class HaControlsLoadError extends Error {
  public cause?: unknown;
}

export function controlsLoadErrorMessage(hass: HomeAssistant | undefined, error: unknown): string {
  if (error instanceof HaControlsLoadError) {
    // Preserve the English loader diagnostic while the UI uses its user's locale.
    console.error('Unable to load Home Assistant controls', error.cause || error);
    return localizeForHass(hass, 'common.load_failed');
  }
  return (error as Error)?.message || localizeForHass(hass, 'common.load_failed');
}

let loading: Promise<void> | undefined;
export function loadHaControls(): Promise<void> {
  if (customElements.get('ha-selector')) return Promise.resolve();
  if (!loading) {
    loading = (async () => {
      const host = window as Window & {
        loadCardHelpers?: () => Promise<{ createCardElement(config: unknown): HTMLElement }>;
      };
      if (!host.loadCardHelpers)
        throw new HaControlsLoadError('Home Assistant controls are not available yet. Please retry.');
      const helpers = await host.loadCardHelpers();
      const card = helpers.createCardElement({ type: 'entities', entities: [] });
      const cardClass = card.constructor as typeof HTMLElement & { getConfigElement?: () => Promise<HTMLElement> };
      await cardClass.getConfigElement?.();
      if (!customElements.get('ha-selector'))
        throw new HaControlsLoadError('Home Assistant controls could not be loaded. Please retry.');
    })().catch((error) => {
      loading = undefined;
      if (error instanceof HaControlsLoadError) throw error;
      const failure = new HaControlsLoadError('Home Assistant controls could not be loaded.');
      failure.cause = error;
      throw failure;
    });
  }
  return loading;
}
