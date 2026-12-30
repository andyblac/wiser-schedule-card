const { test } = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
const modules = {};
function load(name) {
  if (modules[name]) return modules[name];
  const exports = {};
  const code = ts.transpileModule(fs.readFileSync(`src/data/${name}.ts`, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText;
  new Function('exports', 'require', code)(exports, (path) => load(path.replace('./', '')));
  return (modules[name] = exports);
}
const { smartTimestamp, smartPlanDays } = load('smart-plan');
const plan = (commands = [], expires_at = '2026-12-13T01:30:00+01:00') => ({
  id: 1,
  current_state: 'consumptionForceOff',
  commands,
  expires_at,
});
test('offset-free hub wall times respect hub timezone, including DST', () => {
  assert.equal(smartTimestamp('2026-12-12T12:30', 'Europe/Paris'), Date.parse('2026-12-12T11:30Z'));
  assert.equal(smartTimestamp('2026-07-12T12:30', 'Europe/Paris'), Date.parse('2026-07-12T10:30Z'));
  assert.equal(smartTimestamp('2026-10-25T02:30', 'Europe/Paris'), Date.parse('2026-10-25T00:30Z'));
  assert.ok(Number.isNaN(smartTimestamp('2026-03-29T02:30', 'Europe/Paris')));
  assert.ok(Number.isNaN(smartTimestamp('2026-02-30T12:30', 'Europe/Paris')));
  assert.ok(Number.isNaN(smartTimestamp(null, 'Europe/Paris')));
});
test('future commands seed only from the reported current state, leaving earlier hours empty', () => {
  const data = plan([{ timestamp: '2026-12-12T12:30', state: 'selfManagement' }]);
  const observed = Date.parse('2026-12-12T10:00Z');
  const days = smartPlanDays(data, 'Europe/Paris', observed);
  assert.equal(days.length, 2);
  assert.equal(days[0].intervals[0].start, observed);
  assert.equal(days[0].intervals[0].state, 'consumptionForceOff');
  assert.equal(days[0].intervals[0].end, Date.parse('2026-12-12T11:30Z'));
  assert.equal(days[1].intervals.at(-1).end, Date.parse(data.expires_at));
});
test('sorts changes, resolves duplicate timestamps and preserves unknown state without mutating the plan', () => {
  const data = plan([
    { timestamp: '2026-12-12T16:00Z', state: 'selfManagement' },
    { timestamp: '2026-12-12T12:00Z', state: 'first' },
    { timestamp: '2026-12-12T12:00Z', state: 'futureHubState' },
    { timestamp: 'invalid', state: 'bad' },
  ]);
  const before = JSON.stringify(data);
  const days = smartPlanDays(data, 'UTC', Date.parse('2026-12-13T01:00Z'));
  assert.equal(days[0].intervals[0].state, 'futureHubState');
  assert.equal(days[0].intervals[0].end, Date.parse('2026-12-12T16:00Z'));
  assert.equal(JSON.stringify(data), before);
});
test('expired plans do not acquire a current-state segment after their validity', () => {
  const data = plan([{ timestamp: '2026-12-12T12:00Z', state: 'selfManagement' }]);
  const days = smartPlanDays(data, 'UTC', Date.parse('2026-12-14T00:00Z'));
  assert.equal(days.at(-1).intervals.at(-1).end, Date.parse(data.expires_at));
  assert.ok(days.every((day) => day.intervals.every((interval) => interval.end <= Date.parse(data.expires_at))));
  assert.deepEqual(smartPlanDays(plan([], null), 'UTC', Date.now()), []);
});
test('timeline day widths follow real 23/25-hour days, not invented weekly repetition', () => {
  for (const [start, end, hours] of [
    ['2026-03-29T00:00Z', '2026-03-29T23:00Z', 23],
    ['2026-10-24T23:00Z', '2026-10-26T00:00Z', 25],
  ]) {
    const data = plan([{ timestamp: start, state: 'selfManagement' }], end);
    const days = smartPlanDays(data, 'Europe/London', Date.parse(end) + 1000);
    assert.equal(days.length, 1);
    assert.equal((days[0].end - days[0].start) / 3600000, hours);
    assert.equal(days[0].intervals.length, 1);
  }
});
