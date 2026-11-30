const { test } = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
const source = ts.transpileModule(fs.readFileSync('src/data/tariffs.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
}).outputText;
const result = {};
new Function('exports', source)(result);
const { tariffDays } = result;
const interval = (from, to, price = 0.25) => ({ from, to, price });
test('splits intervals at HA midnight rather than browser midnight, without mutation', () => {
  const input = [interval('2026-06-01T22:30:00Z', '2026-06-02T01:30:00Z', -0.1)];
  const snapshot = JSON.stringify(input);
  const days = tariffDays(input, 'Europe/London');
  assert.deepEqual(
    days.map((day) => day.date),
    ['2026-06-01', '2026-06-02'],
  );
  assert.equal(days[0].intervals[0].end, Date.parse('2026-06-01T23:00:00Z'));
  assert.equal(days[1].intervals[0].price, -0.1);
  assert.equal(JSON.stringify(input), snapshot);
});
test('DST timelines use actual 23/25 hour days', () => {
  const spring = tariffDays([interval('2026-03-29T00:00:00Z', '2026-03-29T23:00:00Z')], 'Europe/London');
  const autumn = tariffDays([interval('2026-10-24T23:00:00Z', '2026-10-26T00:00:00Z')], 'Europe/London');
  assert.equal(spring.length, 1);
  assert.equal((spring[0].end - spring[0].start) / 3600000, 23);
  assert.equal(autumn.length, 1);
  assert.equal((autumn[0].end - autumn[0].start) / 3600000, 25);
});
test('sorts intervals, accepts zero, and rejects invalid/empty intervals', () => {
  const days = tariffDays(
    [
      interval('2026-01-01T12:00Z', '2026-01-01T13:00Z', 0),
      interval('invalid', '2026-01-01T11:00Z'),
      interval('2026-01-01T12:00Z', '2026-01-01T12:00Z'),
      interval('2026-01-01T10:00Z', '2026-01-01T11:00Z', -0.1),
    ],
    'UTC',
  );
  assert.equal(days[0].intervals.length, 2);
  assert.deepEqual(
    days[0].intervals.map((item) => item.price),
    [-0.1, 0],
  );
  assert.deepEqual(tariffDays([], 'UTC'), []);
});
