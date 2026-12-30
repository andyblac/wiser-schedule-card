const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync, readdirSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');
const source = readFileSync(resolve(__dirname, '../src/data/websockets.ts'), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS },
}).outputText;
const languages = readdirSync(resolve(__dirname, '../src/localize/languages'))
  .filter((name) => name.endsWith('.json'))
  .map((name) => name.slice(0, -5));
const logs = [];
const context = vm.createContext({
  exports: {},
  require: () => ({}),
  console: { error: (...args) => logs.push(args) },
});
vm.runInContext(compiled, context);
test('all schedule requests retain English diagnostics and expose HA translations in every language', async () => {
  for (const language of languages) {
    const original = {
      code: 'invalid_schedule',
      message: 'Schedule temperature must be between 35 and 55',
      translation_domain: 'climate',
      translation_key: 'temp_out_of_range',
      translation_placeholders: { check_temp: '60', min_temp: '35', max_temp: '55' },
    };
    const hass = {
      callWS: async () => {
        throw original;
      },
      localize: () => '',
      loadBackendTranslation: async (category, domains) => {
        assert.equal(category, 'exceptions');
        assert.deepEqual(Array.from(domains), ['climate']);
        return (key, values) => {
          assert.equal(key, 'component.climate.exceptions.temp_out_of_range.message');
          assert.equal(values.check_temp, '60');
          return `${language}: native temperature error`;
        };
      },
    };
    await assert.rejects(context.exports.saveSchedule(hass, 'hub', 'HotWater', -1000, {}), (error) => {
      assert.equal(error.message, `${language}: native temperature error`);
      assert.equal(error.cause, original);
      assert.equal(error.code, 'invalid_schedule');
      return true;
    });
    assert.equal(logs.at(-1).at(-1), original);
    assert.equal(original.message, 'Schedule temperature must be between 35 and 55');
  }
});
test('missing error text uses the native HA action error and does not change successful responses', async () => {
  const result = { ok: true };
  assert.equal(await context.exports.fetchHubs({ callWS: async () => result }), result);
  await assert.rejects(
    context.exports.fetchHubs({
      callWS: async () => {
        throw {};
      },
      localize: (key, values) => {
        assert.equal(key, 'ui.notification_toast.action_failed');
        assert.equal(values.service, 'wiser/hubs');
        return 'Native failure';
      },
    }),
    (error) => error.message === 'Native failure',
  );
});

test('untranslated raw API errors remain available instead of being replaced by a generic error', async () => {
  const original = { message: 'Copy failed' };
  await assert.rejects(
    context.exports.copySchedule(
      {
        callWS: async () => {
          throw original;
        },
        localize: () => '',
      },
      'hub',
      'Heating',
      1,
      2,
    ),
    (error) => {
      assert.equal(error.message, 'Copy failed');
      assert.equal(error.cause, original);
      return true;
    },
  );
});
