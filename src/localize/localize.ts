import type { HomeAssistant } from 'custom-card-helpers';
import * as en from './languages/en.json';
import * as fr from './languages/fr.json';
import * as de from './languages/de.json';
import * as hu from './languages/hu.json';
import * as enGB from './languages/en-GB.json';
import * as da from './languages/da.json';
import * as es from './languages/es.json';
import * as fi from './languages/fi.json';
import * as nb from './languages/nb.json';
import * as nl from './languages/nl.json';
import * as pt from './languages/pt.json';
import * as sv from './languages/sv.json';

const languages: Record<string, unknown> = {
  da,
  de,
  en,
  'en-gb': enGB,
  es,
  fi,
  fr,
  hu,
  nb,
  no: nb,
  nl,
  pt,
  sv,
};
const nativeKeys: Record<string, string> = {
  'wiser.tariffs.price': 'ui.panel.config.energy.grid.dialog.cost_number_label',
  'wiser.tariffs.source': 'ui.panel.config.developer-tools.tabs.statistics.data_table.source',
  'wiser.home.shutters': 'ui.panel.lovelace.editor.features.types.area-controls.controls_options.cover-shutter',
  'wiser.editor.reset_color': 'ui.panel.config.lovelace.dashboards.panel_detail.reset_to_default',
  'wiser.labels.time': 'ui.components.selectors.selector.types.time',
  'wiser.labels.preset': 'ui.card.climate.preset',
  'wiser.labels.custom_temperature': 'ui.dialogs.more_info_control.climate.temperature',
  'wiser.editor.control_colors': 'ui.panel.config.devices.entities.control',
  'wiser.editor.shutter_colors': 'ui.panel.lovelace.editor.features.types.area-controls.controls_options.cover-shutter',
  'wiser.editor.open_color': 'component.cover.entity_component._.state.open',
  'wiser.tariffs.today': 'ui.components.date-range-picker.ranges.today',
  'wiser.tariffs.history': 'ui.dialogs.more_info_control.history',
  'wiser.tariffs.date': 'ui.components.selectors.selector.types.date',
  'wiser.panel.menu': 'ui.sidebar.sidebar_toggle',
  'common.working': 'ui.common.loading',
  'wiser.days.all': 'ui.components.selectors.automation_behavior.trigger.options.all.label',
  'wiser.heating.manual': 'ui.panel.lovelace.editor.card.generic.manual',
  'wiser.editor.on_color': 'component.switch.entity_component._.state.on',
  'wiser.editor.off_color': 'component.switch.entity_component._.state.off',
  'common.error': 'state_badge.default.error',
  'wiser.home.title': 'ui.panel.lovelace.strategy.home.home',
  'wiser.labels.state': 'ui.components.state-content-picker.state',
  'wiser.labels.sunrise': 'ui.panel.config.automation.editor.triggers.type.sun.sunrise',
  'wiser.labels.sunset': 'ui.panel.config.automation.editor.triggers.type.sun.sunset',
  'wiser.labels.on': 'component.switch.entity_component._.state.on',
  'wiser.labels.off': 'component.switch.entity_component._.state.off',
  'wiser.labels.open': 'component.cover.entity_component._.state.open',
  'wiser.labels.closed': 'component.cover.entity_component._.state.closed',
  'wiser.labels.name': 'ui.common.name',
  'wiser.labels.start': 'ui.dialogs.helper_settings.schedule.start',
  'wiser.labels.end': 'ui.dialogs.helper_settings.schedule.end',
  'wiser.labels.temperature': 'ui.dialogs.more_info_control.climate.temperature',
  'wiser.editor.appearance': 'ui.panel.profile.user_preferences_header',
  'wiser.moments.unavailable': 'state.default.unavailable',
  'wiser.heating.off': 'component.climate.entity_component._.state.off',
  'wiser.heating.heating': 'component.climate.entity_component._.state_attributes.hvac_action.state.heating',
  'wiser.heating.idle': 'component.climate.entity_component._.state_attributes.hvac_action.state.idle',
  'wiser.days.monday': 'ui.weekdays.monday',
  'wiser.days.short.monday': 'ui.components.calendar.event.repeat.weekly.weekday.mo',
  'wiser.days.tuesday': 'ui.weekdays.tuesday',
  'wiser.days.short.tuesday': 'ui.components.calendar.event.repeat.weekly.weekday.tu',
  'wiser.days.wednesday': 'ui.weekdays.wednesday',
  'wiser.days.short.wednesday': 'ui.components.calendar.event.repeat.weekly.weekday.we',
  'wiser.days.thursday': 'ui.weekdays.thursday',
  'wiser.days.short.thursday': 'ui.components.calendar.event.repeat.weekly.weekday.th',
  'wiser.days.friday': 'ui.weekdays.friday',
  'wiser.days.short.friday': 'ui.components.calendar.event.repeat.weekly.weekday.fr',
  'wiser.days.saturday': 'ui.weekdays.saturday',
  'wiser.days.short.saturday': 'ui.components.calendar.event.repeat.weekly.weekday.sa',
  'wiser.days.sunday': 'ui.weekdays.sunday',
  'wiser.days.short.sunday': 'ui.components.calendar.event.repeat.weekly.weekday.su',
  'wiser.heating.auto': 'ui.common.auto',
  'wiser.heating.unknown': 'state.default.unknown',
  'wiser.heating.mode': 'ui.card.climate.mode',
  'wiser.heating.passive': 'component.wiser.entity.climate.heating.state_attributes.preset_mode.state.passive',
  'wiser.heating.strategy_modulating': 'component.wiser.entity.select.passive_mode_strategy.state.modulating',
  'wiser.heating.strategy_temperature_limiter':
    'component.wiser.entity.select.passive_mode_strategy.state.temperature_limiter',
  'wiser.home.overview': 'panel.states',
  'wiser.home.show': 'ui.common.show',
  'wiser.home.hide': 'ui.common.hide',
  'wiser.actions.rename': 'ui.common.rename',
  'wiser.actions.copy': 'ui.common.copy',
  'wiser.actions.add': 'ui.common.add',
  'wiser.actions.undo': 'ui.common.undo',
  'wiser.actions.redo': 'ui.common.redo',
  'wiser.panel.cancel': 'ui.common.cancel',
  'wiser.panel.save': 'ui.common.save',
  'wiser.panel.retry': 'ui.panel.app.retry',
  'wiser.rooms.back': 'ui.common.back',
  'wiser.rooms.edit': 'ui.common.edit',
  'wiser.rooms.delete': 'ui.common.delete',
  'wiser.rooms.cancel_edit': 'ui.common.cancel',
  'wiser.rooms.save_edit': 'ui.common.save',
};

type NativeLocalize = (key: string) => string | undefined;
type TranslationHass = HomeAssistant & {
  loadFragmentTranslation?: (fragment: string) => Promise<NativeLocalize | undefined>;
  loadBackendTranslation?: (category: string, integrations: string[]) => Promise<NativeLocalize>;
};
interface TranslationLoad {
  promise?: Promise<void>;
  localizers: NativeLocalize[];
}
const translationLoads = new WeakMap<object, Map<string, TranslationLoad>>();
const translationLanguage = (hass: HomeAssistant): string => hass.locale?.language || hass.language || 'en';

/** Load native resources even when Schedules is opened before a dashboard or Settings. */
export function ensureTranslations(hass: HomeAssistant | undefined): Promise<void> | undefined {
  if (!hass) return undefined;
  const native = hass as TranslationHass;
  if (!native.loadFragmentTranslation && !native.loadBackendTranslation) return undefined;
  const context = hass.connection || hass;
  let languages = translationLoads.get(context);
  if (!languages) {
    languages = new Map();
    translationLoads.set(context, languages);
  }
  const language = translationLanguage(hass);
  let entry = languages.get(language);
  if (entry?.promise) return entry.promise;
  entry = { localizers: [] };
  languages.set(language, entry);
  const current = entry;
  const fragments = [
    ...new Set(
      Object.values(nativeKeys)
        .map((key) => /^ui\.panel\.([^.]+)\./.exec(key)?.[1])
        .filter((fragment): fragment is string => !!fragment && fragment !== 'app'),
    ),
  ];
  const domains = [
    ...new Set(
      Object.values(nativeKeys)
        .map((key) => /^component\.([^.]+)\.entity_component\./.exec(key)?.[1])
        .filter((domain): domain is string => !!domain),
    ),
  ];
  const requests: Promise<NativeLocalize | undefined>[] = [];
  if (native.loadFragmentTranslation) {
    requests.push(
      ...fragments.map((fragment) => Promise.resolve().then(() => native.loadFragmentTranslation!(fragment))),
    );
  }
  if (native.loadBackendTranslation) {
    requests.push(Promise.resolve().then(() => native.loadBackendTranslation!('entity_component', domains)));
    requests.push(Promise.resolve().then(() => native.loadBackendTranslation!('entity', ['wiser'])));
  }
  current.promise = Promise.all(requests)
    .then((results) => {
      current.localizers = results.filter((value): value is NativeLocalize => typeof value === 'function');
    })
    .catch((error) => {
      // Retry on a later HA update; retain the original diagnostic in English.
      console.error('Unable to load Home Assistant schedule translations', error);
      current.promise = undefined;
    });
  return current.promise;
}

function lookup(language: string, key: string): string | undefined {
  const value = key
    .split('.')
    .reduce<unknown>(
      (node, part) => (node && typeof node === 'object' ? (node as Record<string, unknown>)[part] : undefined),
      languages[language],
    );
  return typeof value === 'string' ? value : undefined;
}

export function localize(key: string, search = '', replace = '', language?: string): string {
  const selected = (language || localStorage.getItem('selectedLanguage') || 'en')
    .replace(/['"]+/g, '')
    .toLowerCase()
    .replace(/_/g, '-');
  const text = lookup(selected, key) || lookup(selected.split('-')[0], key) || lookup('en', key) || key;
  return search && replace ? text.replace(search, replace) : text;
}

/** Use HA translations for native labels; card translations only cover Wiser concepts. */
export function localizeForHass(hass: HomeAssistant | undefined, key: string, search = '', replace = ''): string {
  const nativeKey = nativeKeys[key];
  if (nativeKey) {
    let translated = hass?.localize?.(nativeKey) || '';
    if ((!translated || translated === nativeKey) && hass) {
      const loaded = translationLoads.get(hass.connection || hass)?.get(translationLanguage(hass));
      translated =
        loaded?.localizers.map((lookup) => lookup(nativeKey)).find((value) => !!value && value !== nativeKey) || '';
    }
    if (translated === nativeKey) translated = '';
    return search && replace ? translated.replace(search, replace) : translated;
  }
  return localize(key, search, replace, hass?.locale?.language || hass?.language);
}
