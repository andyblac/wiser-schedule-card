const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { resolve, dirname } = require('node:path');
const ts = require('typescript');
const nativeHelpers = require('custom-card-helpers');
const root = resolve(__dirname, '../src');
const languages = readdirSync(resolve(root, 'localize/languages'))
  .filter((file) => file.endsWith('.json'))
  .map((file) => file.slice(0, -5));
const logs = [],
  elements = new Map(),
  host = {};
const cache = new Map();
function load(file) {
  if (cache.has(file)) return cache.get(file);
  if (file.endsWith('.json')) return JSON.parse(readFileSync(file, 'utf8'));
  const output = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, esModuleInterop: true },
  }).outputText;
  const exports = {};
  cache.set(file, exports);
  new Function('require', 'exports', 'console', 'localStorage', 'customElements', 'window', output)(
    (name) =>
      name === 'custom-card-helpers'
        ? nativeHelpers
        : load(resolve(dirname(file), name) + (name.endsWith('.json') ? '' : '.ts')),
    exports,
    { error: (...args) => logs.push(args) },
    { getItem: () => JSON.stringify('en') },
    { get: (name) => elements.get(name) },
    host,
  );
  return exports;
}
const { localizeForHass } = load(resolve(root, 'localize/localize.ts'));
const { formatScheduleValue } = load(resolve(root, 'data/format-number.ts'));
const controls = load(resolve(root, 'components/ha-controls.ts'));
const profile = (language) => ({
  language: 'en',
  locale: { language, number_format: 'language', time_format: '24' },
  localize: (key) => `${language}: ${key}`,
});

test('loader failures use the current HA user language and retain English diagnostic text', () => {
  const error = new controls.HaControlsLoadError('Home Assistant controls could not be loaded. Please retry.');
  for (const language of languages) {
    const hass = profile(language);
    assert.equal(controls.controlsLoadErrorMessage(hass, error), localizeForHass(hass, 'common.load_failed'));
    assert.equal(error.message, 'Home Assistant controls could not be loaded. Please retry.');
    assert.equal(logs.at(-1).at(-1), error);
  }
});
test('native controls loading can retry after failure and preserves its English cause', async () => {
  await assert.rejects(controls.loadHaControls(), (error) => error instanceof controls.HaControlsLoadError);
  const cause = new Error('English chunk loading diagnostic');
  host.loadCardHelpers = async () => {
    throw cause;
  };
  let failure;
  try {
    await controls.loadHaControls();
  } catch (error) {
    failure = error;
  }
  assert.equal(failure.cause, cause);
  controls.controlsLoadErrorMessage(profile('fr'), failure);
  assert.equal(logs.at(-1).at(-1), cause);
  elements.set('ha-selector', {});
  await controls.loadHaControls();
});
test('the unavailable-integration banner follows hass.locale instead of stale browser storage', () => {
  const source = readFileSync(resolve(root, 'wiser-schedule-card.ts'), 'utf8');
  const start = source.indexOf('  protected render():');
  const end = source.indexOf('    if (this._view ===', start);
  const fragment = `export class Card {${source.slice(start, end)}return '';}}`;
  const output = ts.transpileModule(fragment, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
  }).outputText;
  const exports = {};
  const html = (parts, ...values) => parts.reduce((result, part, index) => result + part + (values[index] ?? ''), '');
  new Function('exports', 'html', 'localizeForHass', output)(exports, html, localizeForHass);
  for (const language of languages) {
    const card = new exports.Card();
    card._hass = profile(language);
    card.config = {};
    card.component_loaded = false;
    assert.ok(card.render().includes(localizeForHass(card._hass, 'common.integration_unavailable')));
  }
});
test('temperatures and percentages use native locale units in all supported languages', () => {
  for (const language of languages) {
    const hass = profile(language);
    for (const [unit, native] of [
      ['°C', 'celsius'],
      ['%', 'percent'],
    ]) {
      const expected = new Intl.NumberFormat(language, {
        style: 'unit',
        unit: native,
        unitDisplay: 'short',
        maximumFractionDigits: 2,
      }).format(20.5);
      assert.equal(formatScheduleValue(hass, 20.5, unit), expected);
    }
  }
  assert.match(formatScheduleValue(profile('fr'), 20.5, '°C'), /^20,5\s*°C$/);
});
test('explicit HA number-format overrides and no-format preference are respected', () => {
  const hass = profile('fr');
  hass.locale.number_format = 'comma_decimal';
  assert.match(formatScheduleValue(hass, 1234.5, '°C'), /^1,234\.5\s*°C$/);
  hass.locale.number_format = 'none';
  assert.match(formatScheduleValue(hass, 1234.5, '°C'), /^1234\.5\s*°C$/);
  const english = profile('en');
  english.locale.number_format = 'decimal_comma';
  assert.match(formatScheduleValue(english, 20.5, '°C'), /^20,5\s*°C$/);
});
function labelClass() {
  const source = readFileSync(resolve(root, 'components/schedule-slot-editor.ts'), 'utf8');
  const start = source.indexOf('  computeSetpointLabel('),
    end = source.indexOf('  private passiveControlTitle', start);
  const compiled = ts.transpileModule(`export class Labels {${source.slice(start, end)}}`, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
  }).outputText;
  const exports = {};
  new Function('exports', 'formatScheduleValue', 'SetpointUnits', compiled)(exports, formatScheduleValue, {
    Heating: '°C',
    HotWater: '°C',
    Lighting: '%',
    OnOff: '',
  });
  return exports.Labels;
}
test('range labels localize both values and preserve named presets and native states', () => {
  const Labels = labelClass();
  for (const language of languages) {
    const editor = new Labels();
    editor.hass = profile(language);
    editor.scheduleTypeKey = 'Heating';
    editor.passiveTemperatureRange = true;
    editor.presetOption = () => undefined;
    editor.localize = (key) => localizeForHass(editor.hass, key);
    assert.equal(
      editor.computeTemperatureRangeLabel({ Setpoint: '14.5', UpperSetpoint: 20.5 }),
      `${formatScheduleValue(editor.hass, 14.5, '°C')}–${formatScheduleValue(editor.hass, 20.5, '°C')}`,
    );
    assert.equal(editor.computeSetpointLabel('Unknown'), `${language}: state.default.unknown`);
    editor.scheduleTypeKey = 'OnOff';
    assert.equal(editor.computeSetpointLabel('On'), `${language}: component.switch.entity_component._.state.on`);
    editor.scheduleTypeKey = 'HotWater';
    editor.presetOption = (value) => (value === 'Unknown' ? { name: 'Unknown', temperature: 49.5 } : undefined);
    assert.equal(editor.computeSetpointLabel('Unknown'), 'Unknown');
  }
});
test('slider displays localized text while keeping numeric input and stored values unchanged', () => {
  const source = readFileSync(resolve(root, 'components/variable-slider.ts'), 'utf8');
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, experimentalDecorators: true },
  }).outputText;
  const exports = {},
    html = (parts, ...values) => ({ parts, values });
  new Function('require', 'exports', output)(
    (name) =>
      ({
        './register-element': { customElement: () => (value) => value },
        lit: { LitElement: class {}, html, css: html },
        'lit/decorators.js': { property: () => () => {} },
        '../styles': { commonStyle: [] },
        '../data/format-number': { formatScheduleValue },
        'custom-card-helpers': nativeHelpers,
      })[name],
    exports,
  );
  const slider = new exports.VariableSlider();
  slider.hass = profile('fr');
  slider.step = 0.5;
  slider.unit = '°C';
  slider.value = 20.5;
  assert.ok(slider.render().values.includes(formatScheduleValue(slider.hass, 20.5, '°C')));
  assert.ok(slider.getSlider().values.includes('20.5'));
  assert.equal(slider._displayedValue, 20.5);
});

const { formatTime, formatAmPm } = load(resolve(root, 'data/date-time/format_time.ts'));
test('schedule times use localized day periods and respect explicit HA time preferences in every language', () => {
  const date = new Date(2026, 11, 13, 22, 5);
  for (const language of languages) {
    for (const [preference, cycle] of [
      ['12', 'h12'],
      ['24', 'h23'],
    ]) {
      const locale = { language, time_format: preference };
      assert.equal(
        formatTime(date, locale),
        new Intl.DateTimeFormat(language, { hour: 'numeric', minute: '2-digit', hourCycle: cycle }).format(date),
      );
      assert.equal(formatAmPm(locale), preference === '12');
    }
    const expected = new Intl.DateTimeFormat(language, { hour: 'numeric' }).resolvedOptions().hour12 === true;
    assert.equal(formatAmPm({ language, time_format: 'language' }), expected);
    assert.equal(
      formatAmPm({ language, time_format: 'system' }),
      new Intl.DateTimeFormat(undefined, { hour: 'numeric' }).resolvedOptions().hour12 === true,
    );
    assert.equal(
      formatTime(date, { language, time_format: '24' }, '12'),
      new Intl.DateTimeFormat(language, { hour: 'numeric', minute: '2-digit', hourCycle: 'h12' }).format(date),
    );
  }
  assert.equal(formatTime(new Date(2026, 11, 13, 0, 5), { language: 'en-US', time_format: '24' }), '00:05');
});

const { formatScheduleChangeTime, formatScheduleSetting } = load(resolve(root, 'data/format-schedule-display.ts'));
test('overview next-change displays respect HA clock preferences without shifting the programmed day', () => {
  for (const language of languages) {
    const hass = profile(language);
    for (const [preference, cycle] of [
      ['12', 'h12'],
      ['24', 'h23'],
    ]) {
      hass.locale.time_format = preference;
      for (const [date, time] of [
        ['2026-03-29', '02:30'],
        ['2026-10-25', '01:30'],
        ['2026-12-31', '23:05'],
      ]) {
        const [hour, minute] = time.split(':').map(Number);
        const expectedDate = new Intl.DateTimeFormat(language, {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
          timeZone: 'UTC',
        }).format(new Date(date + 'T00:00:00Z'));
        const expectedTime = new Intl.DateTimeFormat(language, {
          hour: 'numeric',
          minute: '2-digit',
          hourCycle: cycle,
        }).format(new Date(2000, 0, 1, hour, minute));
        assert.equal(formatScheduleChangeTime(hass, date, time), `${expectedDate} · ${expectedTime}`);
      }
    }
  }
});
test('overview settings use native labels, localized numbers and units while preserving user preset names', () => {
  for (const language of languages) {
    const hass = profile(language);
    assert.equal(
      formatScheduleSetting(hass, { Type: 'Heating' }, 'heating', '20.5'),
      formatScheduleValue(hass, 20.5, '°C'),
    );
    assert.equal(
      formatScheduleSetting(hass, { Type: 'Lighting' }, 'lighting', 50.5),
      formatScheduleValue(hass, 50.5, '%'),
    );
    assert.equal(formatScheduleSetting(hass, { Type: 'Shutters' }, 'shutters', 75), formatScheduleValue(hass, 75, '%'));
    for (const state of ['On', 'Off'])
      assert.equal(
        formatScheduleSetting(hass, { Type: 'OnOff', SubType: 'HotWater' }, 'hotwater', state),
        `${language}: component.switch.entity_component._.state.${state.toLowerCase()}`,
      );
    assert.equal(
      formatScheduleSetting(hass, { Type: 'Heating' }, 'heating', 'Unknown'),
      `${language}: state.default.unknown`,
    );
    assert.equal(
      formatScheduleSetting(hass, { Type: 'Heating' }, 'heating', 'Unavailable'),
      `${language}: state.default.unavailable`,
    );
    assert.equal(
      formatScheduleSetting(hass, { Type: 'Heating' }, 'heating', -20),
      localizeForHass(hass, 'wiser.editor.frost_protection'),
    );
    assert.equal(
      formatScheduleSetting(
        hass,
        { Type: 'HotWater', PresetOptions: [{ name: 'On', temperature: 49 }] },
        'hotwater',
        'On',
      ),
      'On',
    );
    assert.equal(formatScheduleSetting(hass, { Type: 'HotWater' }, 'hotwater', 'My preset'), 'My preset');
  }
  const hass = profile('fr');
  hass.locale.number_format = 'comma_decimal';
  assert.equal(
    formatScheduleSetting(hass, { Type: 'Heating' }, 'heating', 20.5),
    formatScheduleValue(hass, 20.5, '°C'),
  );
});

const { scheduleTypeLabel } = load(resolve(root, 'data/format-schedule-display.ts'));
const { formatNumberForHass, localeForHass } = load(resolve(root, 'data/format-number.ts'));
test('schedule type labels reuse native HA text and existing hot-water wording in all languages', () => {
  const native = {
    Heating: 'component.climate.entity_component._.state_attributes.hvac_action.state.heating',
    Lighting: 'panel.light',
    Shutters: 'ui.panel.lovelace.editor.features.types.area-controls.controls_options.cover-shutter',
    OnOff: 'ui.card.water_heater.on_off',
  };
  for (const language of languages) {
    const hass = profile(language);
    for (const [type, key] of Object.entries(native))
      assert.equal(scheduleTypeLabel(hass, type), `${language}: ${key}`);
    assert.equal(scheduleTypeLabel(hass, 'OnOff', 'Lighting'), `${language}: panel.light`);
    assert.equal(scheduleTypeLabel(hass, 'HotWater'), localizeForHass(hass, 'wiser.home.hotwater'));
    assert.equal(scheduleTypeLabel(hass, 'NewApiType'), 'NewApiType');
    const withoutNative = { ...hass, localize: () => '' };
    for (const type of Object.keys(native))
      assert.equal(
        scheduleTypeLabel(withoutNative, type),
        localizeForHass(withoutNative, 'wiser.home.' + type.toLowerCase()),
      );
  }
});
test('tariff prices and coverage respect every HA number preference in all languages', () => {
  for (const language of languages)
    for (const preference of ['language', 'system', 'comma_decimal', 'decimal_comma', 'space_comma', 'none']) {
      const hass = profile(language);
      hass.locale.number_format = preference;
      const locale = localeForHass(hass);
      for (const currency of [undefined, 'EUR', 'GBP']) {
        const options = {
          minimumFractionDigits: 2,
          maximumFractionDigits: 6,
          ...(currency ? { style: 'currency', currency } : {}),
        };
        assert.equal(
          formatNumberForHass(hass, -1234.56789, options),
          nativeHelpers.formatNumber(-1234.56789, locale, options),
        );
      }
      const options = { style: 'percent', maximumFractionDigits: 1 };
      const expected = preference === 'none' ? '58.3%' : nativeHelpers.formatNumber(0.583, locale, options);
      assert.equal(formatNumberForHass(hass, 0.583, options), expected);
    }
  const hass = profile('fr');
  hass.locale.number_format = 'comma_decimal';
  assert.match(formatNumberForHass(hass, 1234.5), /^1,234.5$/);
  hass.locale.number_format = 'decimal_comma';
  assert.match(formatNumberForHass(hass, 1234.5), /^1.234,5$/);
});
test('tariff clock selection distinguishes browser defaults from language and explicit choices', () => {
  for (const language of languages) {
    const hass = profile(language);
    for (const preference of ['language', 'system', '12', '24']) {
      hass.locale.time_format = preference;
      const actual = formatAmPm(localeForHass(hass));
      const expected =
        preference === '12'
          ? true
          : preference === '24'
            ? false
            : new Intl.DateTimeFormat(preference === 'system' ? undefined : language, {
                hour: 'numeric',
              }).resolvedOptions().hour12 === true;
      assert.equal(actual, expected);
    }
  }
});

function heatingStatusClass() {
  const source = readFileSync(resolve(root, 'components/heating-status.ts'), 'utf8');
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, experimentalDecorators: true },
  }).outputText;
  const exports = {};
  const html = (parts, ...values) => ({ parts, values });
  const dependencies = {
    './register-element': { customElement: () => (value) => value },
    lit: { LitElement: class {}, html, css: html },
    'lit/decorators.js': { property: () => () => {}, state: () => () => {} },
    '../localize/localize': { localizeForHass },
    '../data/websockets': load(resolve(root, 'data/websockets.ts')),
  };
  new Function('require', 'exports', output)((name) => dependencies[name], exports);
  return exports.HeatingStatus;
}
const HeatingStatus = heatingStatusClass();
const origins = {
  FromSchedule: ['from_schedule', 'following'],
  FromAwayMode: ['from_away_mode', 'away'],
  FromComfortMode: ['from_comfort_mode', 'comfort'],
  FromEcoIQ: ['from_eco_iq', 'eco'],
  FromManualOverrideDuringAway: ['from_manual_override_during_away', 'away'],
  FromBoostDuringAway: ['from_boost_during_away', 'away'],
};
function heatingStatus(language) {
  const component = new HeatingStatus();
  component.hass = profile(language);
  component.hass.states = {
    'climate.room': {
      entity_id: 'climate.room',
      state: 'auto',
      attributes: { hvac_modes: ['auto', 'heat', 'off'], preset_modes: ['cancel_overrides'] },
    },
  };
  component.entityId = 'climate.room';
  component.assigned = true;
  component.editable = true;
  return component;
}
test('heating status accepts normalized and legacy origins in every language', () => {
  for (const language of languages) {
    const component = heatingStatus(language);
    for (const [legacy, [normalized, status]] of Object.entries(origins))
      for (const origin of [legacy, normalized]) {
        component.hass.states['climate.room'].attributes.target_temperature_origin = origin;
        const rendered = component.render();
        assert.ok(
          rendered.values.includes(localizeForHass(component.hass, 'wiser.heating.' + status)),
          `${language}: ${origin}`,
        );
        assert.equal(component.hass.states['climate.room'].attributes.target_temperature_origin, origin);
      }
    component.hass.states['climate.room'].attributes.target_temperature_origin = 'new_api_origin';
    assert.ok(component.render().values.includes(`${language}: state.default.unknown`));
  }
});
test('heating mode and resume failures translate native HA metadata and retain English diagnostics', async () => {
  for (const language of languages)
    for (const action of ['set_hvac_mode', 'set_preset_mode']) {
      const component = heatingStatus(language);
      component.hass.states['climate.room'].attributes.is_override = action === 'set_preset_mode';
      const original = {
        message: 'English heating action diagnostic',
        translation_domain: 'climate',
        translation_key: 'invalid_mode',
        translation_placeholders: { mode: 'heat' },
      };
      component.hass.loadBackendTranslation = async (category, domains) => {
        assert.equal(category, 'exceptions');
        assert.deepEqual(Array.from(domains), ['climate']);
        return (key, values) => {
          assert.equal(key, 'component.climate.exceptions.invalid_mode.message');
          assert.equal(values.mode, 'heat');
          return `${language}: translated action failure`;
        };
      };
      component.hass.callService = async (domain, service) => {
        assert.equal(domain, 'climate');
        assert.equal(service, action);
        throw original;
      };
      const count = logs.length;
      await component.change(action === 'set_hvac_mode' ? 'heat' : 'auto');
      assert.equal(component.error, `${language}: translated action failure`);
      assert.equal(component.busy, false);
      assert.equal(logs.length, count + 1);
      assert.equal(logs.at(-1).at(-1), original);
      assert.equal(logs.at(-1)[1], `climate.${action}`);
    }
});

test('schedule resume sends the advertised current or legacy cancel action in all languages', async () => {
  for (const language of languages)
    for (const modes of [['cancel_overrides'], ['Cancel Overrides'], ['Cancel Overrides', 'cancel_overrides'], []]) {
      const component = heatingStatus(language);
      const attributes = component.hass.states['climate.room'].attributes;
      attributes.preset_modes = modes;
      attributes.is_override = true;
      const expected = modes.includes('cancel_overrides')
        ? 'cancel_overrides'
        : modes.includes('Cancel Overrides')
          ? 'Cancel Overrides'
          : undefined;
      assert.equal(component.canResume, Boolean(expected));
      const calls = [];
      component.hass.callService = async (...args) => calls.push(args);
      await component.change('auto');
      assert.equal(calls.length, expected ? 1 : 0);
      if (expected) {
        assert.equal(calls[0][0], 'climate');
        assert.equal(calls[0][1], 'set_preset_mode');
        assert.equal(calls[0][2].preset_mode, expected);
      }
      assert.equal(component.busy, false);
    }
});

test('State and Retry labels use HA 2026.7 native keys in every language', () => {
  for (const language of languages) {
    for (const [key, nativeKey] of Object.entries({
      'wiser.labels.state': 'ui.components.state-content-picker.state',
      'wiser.panel.retry': 'ui.panel.app.retry',
    })) {
      const hass = {
        locale: { language },
        localize: (requested) => {
          assert.equal(requested, nativeKey);
          return `${language}: native label`;
        },
      };
      assert.equal(localizeForHass(hass, key), `${language}: native label`);
    }
  }
});

test('error-dialog OK uses the native HA common label in every language', () => {
  const source = readFileSync(resolve(root, 'components/dialog-error.ts'), 'utf8');
  const output = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, experimentalDecorators: true },
  }).outputText;
  const html = (parts, ...values) => ({ parts, values });
  const dependencies = {
    './register-element': { customElement: () => (value) => value },
    lit: { LitElement: class {}, html, css: html, nothing: undefined },
    'lit/decorators.js': { property: () => () => {}, state: () => () => {} },
  };
  const exports = {};
  new Function('require', 'exports', 'customElements', output)((name) => dependencies[name], exports, {
    get: () => undefined,
  });
  for (const language of languages) {
    const dialog = new exports.DialogError();
    dialog._params = { title: 'Custom title', error: 'Custom error' };
    dialog.hass = {
      locale: { language },
      localize: (key) => {
        assert.equal(key, 'ui.common.ok');
        return `${language}: native OK`;
      },
    };
    const rendered = dialog.render();
    assert.ok(rendered.values.includes(`${language}: native OK`));
    assert.equal(dialog._params.error, 'Custom error');
  }
});

test('generic schedule labels use native HA resources without catalogue duplicates in every language', () => {
  const keys = {
    'wiser.heating.passive': 'component.wiser.entity.climate.heating.state_attributes.preset_mode.state.passive',
    'wiser.heating.strategy_modulating': 'component.wiser.entity.select.passive_mode_strategy.state.modulating',
    'wiser.heating.strategy_temperature_limiter':
      'component.wiser.entity.select.passive_mode_strategy.state.temperature_limiter',
    'wiser.tariffs.price': 'ui.panel.config.energy.grid.dialog.cost_number_label',
    'wiser.tariffs.source': 'ui.panel.config.developer-tools.tabs.statistics.data_table.source',
    'wiser.home.shutters': 'ui.panel.lovelace.editor.features.types.area-controls.controls_options.cover-shutter',
    'wiser.editor.reset_color': 'ui.panel.config.lovelace.dashboards.panel_detail.reset_to_default',
    'wiser.labels.time': 'ui.components.selectors.selector.types.time',
    'wiser.labels.preset': 'ui.card.climate.preset',
    'wiser.labels.custom_temperature': 'ui.dialogs.more_info_control.climate.temperature',
    'wiser.editor.control_colors': 'ui.panel.config.devices.entities.control',
    'wiser.editor.shutter_colors':
      'ui.panel.lovelace.editor.features.types.area-controls.controls_options.cover-shutter',
    'wiser.editor.open_color': 'component.cover.entity_component._.state.open',
    'wiser.tariffs.today': 'ui.components.date-range-picker.ranges.today',
    'wiser.tariffs.history': 'ui.dialogs.more_info_control.history',
    'wiser.tariffs.date': 'ui.components.selectors.selector.types.date',
    'wiser.days.all': 'ui.components.selectors.automation_behavior.trigger.options.all.label',
    'wiser.panel.menu': 'ui.sidebar.sidebar_toggle',
    'wiser.heating.manual': 'ui.panel.lovelace.editor.card.generic.manual',
    'wiser.editor.on_color': 'component.switch.entity_component._.state.on',
    'wiser.editor.off_color': 'component.switch.entity_component._.state.off',
  };
  for (const language of languages) {
    const catalogue = JSON.parse(readFileSync(resolve(root, 'localize/languages', language + '.json'), 'utf8'));
    for (const [key, nativeKey] of Object.entries(keys)) {
      assert.equal(
        key.split('.').reduce((node, part) => node?.[part], catalogue),
        undefined,
      );
      assert.equal(
        localizeForHass(
          {
            locale: { language },
            localize: (requested) => {
              assert.equal(requested, nativeKey);
              return `${language}: native label`;
            },
          },
          key,
        ),
        `${language}: native label`,
      );
    }
  }
});

test('cold-start native resources load once per connection and language and remain usable before HA publishes its new localizer', async () => {
  const { ensureTranslations } = load(resolve(root, 'localize/localize.ts'));
  for (const language of languages) {
    const calls = [];
    const values = {
      'ui.panel.config.energy.grid.dialog.cost_number_label': `${language}: native price`,
      'ui.panel.config.developer-tools.tabs.statistics.data_table.source': `${language}: native source`,
      'ui.panel.lovelace.strategy.home.home': `${language}: native home`,
      'ui.components.selectors.automation_behavior.trigger.options.all.label': `${language}: native all`,
      'component.switch.entity_component._.state.on': `${language}: native on`,
      'component.wiser.entity.select.passive_mode_strategy.state.modulating': `${language}: native strategy`,
      'component.wiser.entity.select.passive_mode_strategy.state.temperature_limiter': `${language}: native limiter`,
      'component.wiser.entity.climate.heating.state_attributes.preset_mode.state.passive': `${language}: native passive`,
      'ui.components.selectors.selector.types.time': `${language}: ui.components.selectors.selector.types.time`,
      'ui.card.climate.preset': `${language}: ui.card.climate.preset`,
      'ui.dialogs.more_info_control.climate.temperature': `${language}: ui.dialogs.more_info_control.climate.temperature`,
      'ui.panel.config.devices.entities.control': `${language}: ui.panel.config.devices.entities.control`,
      'ui.panel.lovelace.editor.features.types.area-controls.controls_options.cover-shutter': `${language}: ui.panel.lovelace.editor.features.types.area-controls.controls_options.cover-shutter`,
      'component.cover.entity_component._.state.open': `${language}: component.cover.entity_component._.state.open`,
      'ui.components.date-range-picker.ranges.today': `${language}: ui.components.date-range-picker.ranges.today`,
      'ui.dialogs.more_info_control.history': `${language}: ui.dialogs.more_info_control.history`,
      'ui.components.selectors.selector.types.date': `${language}: ui.components.selectors.selector.types.date`,
    };
    const hass = {
      connection: {},
      locale: { language },
      localize: (key) => (key === 'ui.sidebar.sidebar_toggle' ? `${language}: native sidebar` : ''),
      loadFragmentTranslation: async (fragment) => {
        calls.push(['fragment', fragment]);
        return (key) =>
          key.startsWith(`ui.panel.${fragment}.`) ||
          key.startsWith('ui.components.') ||
          key.startsWith('ui.card.') ||
          key.startsWith('ui.dialogs.')
            ? values[key]
            : undefined;
      },
      loadBackendTranslation: async (category, integrations) => {
        calls.push([category, ...integrations]);
        return (key) => (key.startsWith('component.') ? values[key] : undefined);
      },
    };
    assert.equal(localizeForHass(hass, 'wiser.tariffs.price'), '');
    assert.equal(localizeForHass(hass, 'wiser.tariffs.source'), '');
    assert.equal(localizeForHass(hass, 'wiser.heating.passive'), '');
    assert.equal(localizeForHass(hass, 'wiser.heating.strategy_modulating'), '');
    assert.equal(localizeForHass(hass, 'wiser.heating.strategy_temperature_limiter'), '');
    assert.equal(localizeForHass(hass, 'wiser.days.all'), '');
    assert.equal(localizeForHass(hass, 'wiser.panel.menu'), `${language}: native sidebar`);
    const first = ensureTranslations(hass);
    assert.equal(ensureTranslations({ ...hass }), first);
    await first;
    assert.equal(localizeForHass({ ...hass }, 'wiser.panel.menu'), `${language}: native sidebar`);
    assert.equal(localizeForHass({ ...hass }, 'wiser.tariffs.price'), `${language}: native price`);
    assert.equal(localizeForHass({ ...hass }, 'wiser.tariffs.source'), `${language}: native source`);
    assert.equal(localizeForHass({ ...hass }, 'wiser.days.all'), `${language}: native all`);
    assert.equal(localizeForHass({ ...hass }, 'wiser.home.title'), `${language}: native home`);
    assert.equal(localizeForHass({ ...hass }, 'wiser.editor.on_color'), `${language}: native on`);
    assert.equal(localizeForHass({ ...hass }, 'wiser.heating.strategy_modulating'), `${language}: native strategy`);
    assert.equal(
      localizeForHass({ ...hass }, 'wiser.heating.strategy_temperature_limiter'),
      `${language}: native limiter`,
    );
    assert.equal(localizeForHass({ ...hass }, 'wiser.heating.passive'), `${language}: native passive`);
    assert.equal(
      localizeForHass({ ...hass }, 'wiser.labels.time'),
      `${language}: ui.components.selectors.selector.types.time`,
    );
    assert.equal(localizeForHass({ ...hass }, 'wiser.labels.preset'), `${language}: ui.card.climate.preset`);
    assert.equal(
      localizeForHass({ ...hass }, 'wiser.labels.custom_temperature'),
      `${language}: ui.dialogs.more_info_control.climate.temperature`,
    );
    assert.equal(
      localizeForHass({ ...hass }, 'wiser.editor.control_colors'),
      `${language}: ui.panel.config.devices.entities.control`,
    );
    assert.equal(
      localizeForHass({ ...hass }, 'wiser.editor.shutter_colors'),
      `${language}: ui.panel.lovelace.editor.features.types.area-controls.controls_options.cover-shutter`,
    );
    assert.equal(
      localizeForHass({ ...hass }, 'wiser.editor.open_color'),
      `${language}: component.cover.entity_component._.state.open`,
    );
    assert.equal(
      localizeForHass({ ...hass }, 'wiser.tariffs.today'),
      `${language}: ui.components.date-range-picker.ranges.today`,
    );
    assert.equal(
      localizeForHass({ ...hass }, 'wiser.tariffs.history'),
      `${language}: ui.dialogs.more_info_control.history`,
    );
    assert.equal(
      localizeForHass({ ...hass }, 'wiser.tariffs.date'),
      `${language}: ui.components.selectors.selector.types.date`,
    );
    assert.ok(calls.find((call) => call[0] === 'entity_component').includes('cover'));
    assert.deepEqual(
      calls
        .filter((call) => call[0] === 'fragment')
        .map((call) => call[1])
        .sort(),
      ['config', 'lovelace', 'profile'],
    );
    assert.equal(calls.filter((call) => call[0] === 'entity').length, 1);
    assert.equal(calls.filter((call) => call[0] === 'entity_component').length, 1);
    await ensureTranslations(hass);
    assert.equal(calls.length, 5);
  }
});

test('native resource loading retries failures and never applies an old language to the current profile', async () => {
  const { ensureTranslations } = load(resolve(root, 'localize/localize.ts'));
  const connection = {};
  let fail = true;
  const original = new Error('English resource loading diagnostic');
  const french = {
    connection,
    locale: { language: 'fr' },
    localize: () => '',
    loadFragmentTranslation: async () => {
      if (fail) throw original;
      return (key) => (key.includes('generic.manual') ? 'FR native manual' : undefined);
    },
  };
  await ensureTranslations(french);
  assert.equal(localizeForHass(french, 'wiser.heating.manual'), '');
  assert.equal(logs.at(-1).at(-1), original);
  assert.equal(original.message, 'English resource loading diagnostic');
  fail = false;
  await ensureTranslations(french);
  assert.equal(localizeForHass(french, 'wiser.heating.manual'), 'FR native manual');
  const finishes = [];
  const old = {
    connection: {},
    locale: { language: 'fr' },
    localize: () => '',
    loadBackendTranslation: () =>
      new Promise((resolve) => {
        finishes.push(resolve);
      }),
  };
  const pending = ensureTranslations(old);
  await Promise.resolve();
  const current = {
    ...old,
    locale: { language: 'de' },
    loadBackendTranslation: async () => (key) => (key.includes('state.on') ? 'DE native on' : undefined),
  };
  await ensureTranslations(current);
  for (const resolve of finishes) resolve((key) => (key.includes('state.on') ? 'FR stale on' : undefined));
  await pending;
  assert.equal(localizeForHass(current, 'wiser.editor.on_color'), 'DE native on');
});
