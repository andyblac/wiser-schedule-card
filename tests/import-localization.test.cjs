const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { resolve, dirname } = require('node:path');
const ts = require('typescript');
const root = resolve(__dirname, '../src');
const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const cache = new Map(),
  logs = [];
function load(file) {
  if (cache.has(file)) return cache.get(file);
  if (file.endsWith('.json')) return JSON.parse(readFileSync(file, 'utf8'));
  if (file === resolve(root, 'const.ts'))
    return { days, MAX_SCHEDULE_SLOTS_PER_DAY: 8, SPECIAL_TIMES: ['Sunrise', 'Sunset'] };
  const output = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, esModuleInterop: true },
  }).outputText;
  const exports = {};
  cache.set(file, exports);
  new Function('require', 'exports', 'console', 'localStorage', output)(
    (name) => load(resolve(dirname(file), name) + (name.endsWith('.json') ? '' : '.ts')),
    exports,
    { error: (...args) => logs.push(args) },
    { getItem: () => null },
  );
  return exports;
}
const api = load(resolve(root, 'data/schedule-file.ts'));
const { localizeForHass } = load(resolve(root, 'localize/localize.ts'));
const languages = readdirSync(resolve(root, 'localize/languages'))
  .filter((file) => file.endsWith('.json'))
  .map((file) => file.slice(0, -5));
const schedule = () => ({
  Id: 1,
  Type: 'Heating',
  SubType: 'Heating',
  Name: 'User schedule',
  ScheduleData: days.map((day, index) => ({ day, slots: index ? [] : [{ Time: '06:00', Setpoint: '20' }] })),
});
const file = () => ({ format: 'wiser-schedule', version: 1, schedule: schedule() });
const cases = {
  invalid_file: (data) => {
    data.format = 'invalid';
  },
  wrong_type: (data) => {
    data.schedule.SubType = 'Lighting';
  },
  heating_required: (data, target) => {
    data.version = 2;
    data.schedule.PassiveControl = true;
    data.schedule.SubType = 'Lighting';
    target.SubType = 'Lighting';
  },
  passive_unsupported: (data) => {
    data.version = 2;
    data.schedule.PassiveRange = true;
  },
  week_required: (data) => {
    data.schedule.ScheduleData.pop();
  },
  invalid_periods: (data) => {
    data.schedule.ScheduleData[0].day = 'Invalid';
  },
  invalid_special_time: (data) => {
    data.schedule.ScheduleData[0].slots[0].SpecialTime = 'Moonrise';
  },
  invalid_time: (data) => {
    data.schedule.ScheduleData[0].slots[0].Time = '25:00';
  },
  invalid_setting: (data) => {
    data.schedule.ScheduleData[0].slots[0].Setpoint = '99';
  },
  invalid_passive_setting: (data, target) => {
    data.version = 2;
    data.schedule.PassiveControl = true;
    target.Capabilities = { PassiveControl: true };
    data.schedule.ScheduleData[0].slots[0].PassiveScheduled = 'invalid';
  },
  empty_schedule: (data) => {
    data.schedule.ScheduleData[0].slots = [];
  },
};
test('all import validation reasons have translated UI text and English diagnostics in every language', () => {
  for (const [reason, mutate] of Object.entries(cases)) {
    const data = file(),
      target = schedule();
    mutate(data, target);
    let error;
    try {
      api.importScheduleFile(JSON.stringify(data), target);
    } catch (caught) {
      error = caught;
    }
    assert.ok(error instanceof api.ScheduleImportError, reason);
    assert.equal(error.translationKey, `wiser.import.${reason}`);
    const original = error.message;
    for (const language of languages) {
      const hass = { locale: { language }, localize: () => '' };
      const text = api.scheduleImportErrorMessage(hass, error);
      assert.equal(text, localizeForHass(hass, `wiser.import.${reason}`));
      assert.ok(text && !text.startsWith('wiser.'), `${language}: ${reason}`);
      if (!language.startsWith('en'))
        assert.notEqual(text, localizeForHass({ language: 'en' }, `wiser.import.${reason}`));
      assert.equal(error.message, original);
      assert.equal(logs.at(-1).at(-1), error);
    }
  }
});
test('JSON parsing retains its English cause and uses the translated invalid-file message', () => {
  let error;
  try {
    api.importScheduleFile('{broken', schedule());
  } catch (caught) {
    error = caught;
  }
  assert.ok(error.cause instanceof SyntaxError);
  assert.equal(
    api.scheduleImportErrorMessage({ language: 'fr' }, error),
    localizeForHass({ language: 'fr' }, 'wiser.import.invalid_file'),
  );
  assert.equal(logs.at(-1).at(-1), error.cause);
});
test('file size and common accessibility labels use native HA keys without local translations', () => {
  const keys = {
    'common.working': 'ui.common.loading',
    'common.error': 'state_badge.default.error',
    'wiser.home.title': 'ui.panel.lovelace.strategy.home.home',
    'wiser.labels.start': 'ui.dialogs.helper_settings.schedule.start',
    'wiser.labels.end': 'ui.dialogs.helper_settings.schedule.end',
  };
  for (const language of languages) {
    const hass = {
      language,
      localize: (key, values) =>
        key === 'ui.common.upload_file_too_large' ? `${language}: ${values.name}` : `${language}: ${key}`,
    };
    const error = new api.ScheduleImportError('Schedule file is too large.', 'ui.common.upload_file_too_large', {
      name: 'User file.json',
    });
    assert.equal(api.scheduleImportErrorMessage(hass, error), `${language}: User file.json`);
    for (const [key, native] of Object.entries(keys))
      assert.equal(localizeForHass(hass, key), `${language}: ${native}`);
  }
});
test('valid files retain user names, identifiers and schedule data', () => {
  const target = schedule(),
    data = file(),
    before = JSON.stringify(data);
  const result = api.importScheduleFile(JSON.stringify(data), target);
  assert.equal(result.Id, target.Id);
  assert.equal(result.Name, target.Name);
  assert.equal(result.ScheduleData[0].slots[0].Setpoint, '20');
  assert.equal(JSON.stringify(data), before);
});

test('optional slider checkbox uses native Enable plus its translated field label', () => {
  const filename = resolve(root, 'components/variable-slider.ts');
  const output = ts.transpileModule(readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, experimentalDecorators: true },
  }).outputText;
  const exports = {};
  const html = (parts, ...values) => ({ parts, values });
  new Function('require', 'exports', output)(
    (name) =>
      ({
        './register-element': { customElement: () => (value) => value },
        lit: { LitElement: class {}, html, css: html },
        'lit/decorators.js': { property: () => () => {} },
        '../styles': { commonStyle: [] },
        '../data/format-number': { formatScheduleValue: () => '' },
        'custom-card-helpers': { fireEvent: () => {} },
      })[name],
    exports,
  );
  for (const language of languages) {
    const slider = new exports.VariableSlider();
    slider.optional = true;
    slider.hass = {
      language,
      localize: (key) => {
        assert.equal(key, 'ui.common.enable');
        return `${language}: native Enable`;
      },
    };
    slider.label = `${language}: field label`;
    assert.equal(slider.getCheckbox().values[0], `${language}: native Enable: ${language}: field label`);
  }
});

test('catalogues have matching import keys and no duplicates or new generic HA text', () => {
  const reference = JSON.parse(readFileSync(resolve(root, 'localize/languages/en.json'), 'utf8')).wiser.import;
  for (const language of languages) {
    const data = JSON.parse(readFileSync(resolve(root, `localize/languages/${language}.json`), 'utf8'));
    if (language === 'en-GB') {
      assert.equal(data.wiser.import, undefined);
      continue;
    }
    assert.deepEqual(Object.keys(data.wiser.import).sort(), Object.keys(reference).sort());
    assert.equal(data.common.working, undefined);
    assert.equal(data.common.error, undefined);
    assert.equal(data.wiser.home.title, undefined);
    for (const text of Object.values(data.wiser.import)) assert.equal(typeof text, 'string');
  }
});
