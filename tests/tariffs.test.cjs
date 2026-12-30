const { test } = require('node:test');
const assert = require('node:assert/strict');
const ts = require('typescript');
const fs = require('node:fs');
const source = ts.transpileModule(fs.readFileSync('src/data/tariffs.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
}).outputText;
const result = {};
new Function('exports', source)(result);
const { tariffDays, tariffTimeFormatter } = result;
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

test('Paris times are local without UTC labels except during the repeated autumn hour', () => {
  const time = tariffTimeFormatter('fr-FR', 'Europe/Paris', false);
  assert.equal(time(Date.parse('2026-11-30T00:30:00Z')), '01:30');
  assert.equal(time(Date.parse('2026-06-30T00:30:00Z')), '02:30');
  const first = time(Date.parse('2026-10-25T00:30:00Z'));
  const second = time(Date.parse('2026-10-25T01:30:00Z'));
  assert.match(first, /02:30/);
  assert.match(second, /02:30/);
  assert.notEqual(first, second);
  assert.equal(time(Date.parse('2026-10-25T02:30:00Z')), '03:30');
});

const historySource = ts.transpileModule(fs.readFileSync('src/data/tariff-history.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
}).outputText;
const history = {};
new Function('exports', historySource)(history);
const { recorderTariffs, olderTariffStatistics, fetchTariffHistoryRange, findTariffEntity } = history;
const start = Date.parse('2026-10-01T00:00:00Z'),
  end = start + 86400000;
const state = (minutes, price, unit = 'GBP/kWh') => ({
  s: String(price),
  lu: (start + minutes * 60000) / 1000,
  a: { unit_of_measurement: unit },
});
const mockHass = (rows, stats = [], unit = 'GBP/kWh') => {
  const calls = [];
  return {
    calls,
    callWS: async (request) => {
      calls.push(request);
      if (request.type === 'history/history_during_period') return { 'sensor.renamed': rows };
      if (request.type === 'recorder/statistics_during_period') return { 'sensor.renamed': stats };
      if (request.type === 'recorder/get_statistics_metadata')
        return [{ statistic_id: 'sensor.renamed', statistics_unit_of_measurement: unit }];
      throw new Error('Unexpected request');
    },
  };
};

test('full detail is retained at 60 days: no hourly query or rounding of change times', async () => {
  const hass = mockHass([state(0, 0.21), state(17.5, 0.19), state(35.25, 0), state(90, -0.05)]);
  const data = await fetchTariffHistoryRange(hass, 'sensor.renamed', start, end, Date.parse('2026-11-30T00:00Z'));
  assert.equal(data.intervals.length, 4);
  assert.equal(data.intervals[1].from, new Date(start + 17.5 * 60000).toISOString());
  assert.deepEqual(
    data.intervals.map((item) => item.price),
    [0.21, 0.19, 0, -0.05],
  );
  assert.ok(data.intervals.every((item) => item.source === 'recorder'));
  assert.equal(hass.calls.length, 1);
  assert.equal(hass.calls[0].minimal_response, false);
  assert.equal(hass.calls[0].significant_changes_only, false);
  assert.equal(hass.calls[0].include_start_time_state, true);
  assert.equal(hass.calls[0].no_attributes, false);
});

test('unknown/unavailable gaps within Recorder history never get statistics', async () => {
  const hass = mockHass([state(0, 'unavailable'), state(30, 0.21), state(60, 'unknown'), state(90, 0.19)]);
  const data = await fetchTariffHistoryRange(hass, 'sensor.renamed', start, end, end);
  assert.equal(hass.calls.length, 1);
  assert.equal(data.intervals.length, 2);
  assert.equal(Date.parse(data.intervals[0].from), start + 30 * 60000);
  assert.equal(Date.parse(data.intervals[0].to), start + 60 * 60000);
  assert.equal(Date.parse(data.intervals[1].from), start + 90 * 60000);
});

test('LTS fills only the older prefix and is clipped at the exact sub-hour Recorder boundary', async () => {
  const stats = [0, 1, 2, 3, 4].map((hour) => ({
    start: start + hour * 3600000,
    end: start + (hour + 1) * 3600000,
    mean: 0.15,
  }));
  const hass = mockHass([state(197, 0.21), state(240, 'unavailable'), state(270, 0.25)], stats);
  const data = await fetchTariffHistoryRange(hass, 'sensor.renamed', start, end, end);
  const averages = data.intervals.filter((item) => item.source === 'statistics');
  assert.equal(averages.length, 4);
  const boundary = start + 197 * 60000;
  assert.equal(Date.parse(averages[3].to), boundary);
  assert.ok(averages.every((item) => Date.parse(item.to) <= boundary));
  assert.equal(
    hass.calls.find((call) => call.type === 'recorder/statistics_during_period').end_time,
    new Date(boundary).toISOString(),
  );
  assert.equal(data.intervals.filter((item) => item.source === 'recorder').length, 2);
});

test('older dates with no raw states use hourly means and statistics metadata units', async () => {
  const hass = mockHass(
    [],
    [
      { start, end: start + 3600000, mean: -0.1 },
      { start: start + 3600000, end: start + 7200000, mean: 0 },
    ],
    'EUR/kWh',
  );
  const data = await fetchTariffHistoryRange(hass, 'sensor.renamed', start, end, end);
  assert.deepEqual(
    data.intervals.map((item) => item.price),
    [-0.1, 0],
  );
  assert.ok(data.intervals.every((item) => item.source === 'statistics' && item.unit === 'EUR/kWh'));
  assert.equal(hass.calls.find((call) => call.type === 'recorder/statistics_during_period').period, 'hour');
});

test('no raw or statistical data remains empty without inventing flat prices', async () => {
  const data = await fetchTariffHistoryRange(mockHass([]), 'sensor.renamed', start, end, end);
  assert.deepEqual(data.intervals, []);
  assert.deepEqual(
    olderTariffStatistics(
      [
        { start, end, mean: null },
        { start, end, mean: Infinity },
      ],
      start,
      end,
      'EUR/kWh',
    ),
    [],
  );
});

test('Recorder failures do not silently fall back to LTS', async () => {
  const calls = [];
  await assert.rejects(
    fetchTariffHistoryRange(
      {
        callWS: async (request) => {
          calls.push(request);
          throw new Error('permission');
        },
      },
      'sensor.renamed',
      start,
      end,
      end,
    ),
    /permission/,
  );
  assert.equal(calls.length, 1);
});

test('statistics failure preserves available Recorder detail and reports the missing prefix', async () => {
  const hass = mockHass([state(60, 0.2)]);
  const request = hass.callWS;
  hass.callWS = async (message) => {
    if (message.type === 'recorder/statistics_during_period') throw new Error('stats failed');
    return request(message);
  };
  const data = await fetchTariffHistoryRange(hass, 'sensor.renamed', start, end, end);
  assert.equal(data.statisticsFailed, true);
  assert.equal(data.intervals.length, 1);
  // Without any raw interval, a failed statistics query is a visible load error.
  await assert.rejects(
    fetchTariffHistoryRange(
      {
        callWS: async (message) => {
          if (message.type === 'history/history_during_period') return {};
          throw new Error('stats failed');
        },
      },
      'sensor.renamed',
      start,
      end,
      end,
    ),
    /stats failed/,
  );
});

test('historical units, attribute-only changes and unavailable timestamps are preserved', () => {
  const rows = [state(0, 0.2), state(60, 0.2, 'EUR/kWh'), state(90, 'unavailable'), state(120, 0.25, 'EUR/kWh')];
  // lu is the event boundary; lc may describe an older unchanged price.
  rows[1].lc = start / 1000;
  const data = recorderTariffs(rows, start, end);
  assert.equal(data.intervals[1].from, new Date(start + 3600000).toISOString());
  assert.deepEqual(
    data.intervals.map((item) => item.unit),
    ['GBP/kWh', 'EUR/kWh', 'EUR/kWh'],
  );
  assert.equal(data.intervals[1].to, new Date(start + 90 * 60000).toISOString());
});

test('initial carried state is clipped to midnight and today never extends beyond now', async () => {
  const hass = mockHass([state(-60, 0.2), state(60, 0.3), state(180, 0.4)]);
  const data = await fetchTariffHistoryRange(hass, 'sensor.renamed', start, end, start + 90 * 60000);
  assert.equal(data.intervals[0].from, new Date(start).toISOString());
  assert.equal(data.intervals[data.intervals.length - 1].to, new Date(start + 90 * 60000).toISOString());
  assert.equal(data.intervals.length, 2);
});

test('history query boundaries follow HA timezone including 23/25-hour days', async () => {
  for (const [date, hours, expectedStart] of [
    ['2026-03-29', 23, '2026-03-29T00:00:00.000Z'],
    ['2026-10-25', 25, '2026-10-24T23:00:00.000Z'],
  ]) {
    const hass = mockHass([]);
    const bounds = result.tariffDayBounds(date, 'Europe/London');
    await fetchTariffHistoryRange(hass, 'sensor.renamed', bounds.start, bounds.end, Date.parse('2026-11-30T00:00Z'));
    const query = hass.calls[0];
    assert.equal(query.start_time, expectedStart);
    assert.equal((Date.parse(query.end_time) - Date.parse(query.start_time)) / 3600000, hours);
  }
});

test('entity lookup respects selected hub and renamed IDs, excluding x100 and foreign sensors', async () => {
  const entities = [
    {
      entity_id: 'sensor.renamed',
      platform: 'wiser',
      device_id: 'hub-a',
      translation_key: 'energy_tariff_current_price',
    },
    {
      entity_id: 'sensor.other',
      platform: 'wiser',
      device_id: 'hub-b',
      translation_key: 'energy_tariff_current_price',
    },
    {
      entity_id: 'sensor.scaled',
      platform: 'wiser',
      device_id: 'hub-a',
      translation_key: 'energy_tariff_current_price_100_multiplier',
    },
    {
      entity_id: 'sensor.foreign',
      platform: 'other',
      device_id: 'hub-a',
      translation_key: 'energy_tariff_current_price',
    },
  ];
  const hass = {
    callWS: async ({ type }) =>
      type === 'config/entity_registry/list'
        ? entities
        : type === 'wiser/hubs'
          ? ['selected']
          : [
              { id: 'hub-a', identifiers: [['wiser', 'selected']] },
              { id: 'hub-b', identifiers: [['wiser', 'other']] },
            ],
  };
  assert.equal(await findTariffEntity(hass, 'selected'), 'sensor.renamed');
  assert.equal(await findTariffEntity(hass, ''), 'sensor.renamed');
  assert.equal(await findTariffEntity(hass, 'other'), 'sensor.other');
  assert.equal(await findTariffEntity(hass, 'unknown'), undefined);
  entities.push({ ...entities[0], entity_id: 'sensor.duplicate' });
  assert.equal(await findTariffEntity(hass, 'selected'), undefined);
});

test('stepped paths keep vertical changes, flat/negative values, gaps and source distinctions', () => {
  const day = result.tariffDays(
    [
      { ...interval('2026-10-01T00:00Z', '2026-10-01T01:00Z', -0.1), source: 'statistics' },
      { ...interval('2026-10-01T01:00Z', '2026-10-01T02:00Z', 0), source: 'recorder' },
      { ...interval('2026-10-01T02:00Z', '2026-10-01T03:00Z', 0.2), source: 'recorder' },
      { ...interval('2026-10-01T04:00Z', '2026-10-01T05:00Z', 0.2), source: 'recorder' },
    ],
    'UTC',
  )[0];
  const chart = result.tariffChart(day);
  assert.equal(chart.paths.length, 3);
  assert.equal(chart.paths[0].source, 'statistics');
  assert.match(chart.paths[1].d, / V .* H /);
  assert.ok(chart.paths.every((path) => !/NaN|Infinity/.test(path.d)));
  const flat = result.tariffChart(result.tariffDays([interval('2026-10-01T00:00Z', '2026-10-02T00:00Z', 0)], 'UTC')[0]);
  assert.ok(flat.ticks.every(Number.isFinite));
  assert.ok(!/NaN|Infinity/.test(flat.paths[0].d));
});

test('history labels preserve sub-minute change times without cluttering exact-minute boundaries', () => {
  const time = result.tariffTimeFormatter('en-GB', 'UTC', false, true);
  assert.equal(time(start), '00:00');
  assert.equal(time(start + 17.5 * 60000), '00:17:30');
});

test('exact multi-day range retains raw transitions and clips both selected endpoints', async () => {
  const selectedStart = start + 17 * 60000 + 12345;
  const selectedEnd = end + 18 * 3600000 + 987;
  const hass = mockHass([state(0, 0.2), state(17.5, 0.3), state(1445, -0.1)]);
  const data = await fetchTariffHistoryRange(hass, 'sensor.renamed', selectedStart, selectedEnd, selectedEnd + 1000);
  assert.equal(hass.calls.length, 1);
  assert.equal(hass.calls[0].start_time, new Date(selectedStart).toISOString());
  assert.equal(hass.calls[0].end_time, new Date(selectedEnd).toISOString());
  assert.equal(data.intervals.length, 3);
  assert.equal(data.intervals[0].from, new Date(selectedStart).toISOString());
  assert.equal(data.intervals[1].from, new Date(start + 17.5 * 60000).toISOString());
  assert.equal(data.intervals.at(-1).to, new Date(selectedEnd).toISOString());
});

test('range crossing retention boundary uses LTS only before the first Recorder row', async () => {
  const hass = mockHass(
    [state(1440, 0.2), state(1457.5, 0.4)],
    [
      { start, end, mean: 0.1 },
      { start: end, end: end + 3600000, mean: 9 },
    ],
  );
  const data = await fetchTariffHistoryRange(hass, 'sensor.renamed', start, end + 86400000, end + 86400000);
  assert.deepEqual(
    data.intervals.map((i) => i.source),
    ['statistics', 'recorder', 'recorder'],
  );
  assert.equal(hass.calls[1].end_time, new Date(end).toISOString());
  assert.equal(data.intervals[0].to, data.intervals[1].from);
});

test('range requests cap future endpoints, skip entirely future ranges and reject invalid ranges', async () => {
  const hass = mockHass([state(0, 0.2)]);
  const now = start + 3600000;
  const data = await fetchTariffHistoryRange(hass, 'sensor.renamed', start, end, now);
  assert.equal(data.intervals.at(-1).to, new Date(now).toISOString());
  hass.calls.length = 0;
  assert.deepEqual((await fetchTariffHistoryRange(hass, 'sensor.renamed', end, end + 3600000, now)).intervals, []);
  assert.equal(hass.calls.length, 0);
  for (const [from, to] of [
    [end, start],
    [start, start],
    [NaN, end],
    [start, Infinity],
  ]) {
    await assert.rejects(fetchTariffHistoryRange(hass, 'sensor.renamed', from, to, now), /Invalid/);
  }
  assert.equal(hass.calls.length, 0);
});

test('native History picker loader retries failures, loads once concurrently and does not mount a panel', async () => {
  const exports = {};
  const code = ts.transpileModule(fs.readFileSync('src/components/ha-history-picker.ts', 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017 },
  }).outputText;
  const elements = new Map();
  new Function('exports', 'customElements', code)(exports, { get: (name) => elements.get(name) });
  await assert.rejects(exports.loadHaHistoryPicker(), /loader is unavailable/);
  let calls = 0;
  let release;
  class Resolver {
    constructor() {
      throw new Error('Must not mount or instantiate the History panel');
    }
    _getRoutes(panels) {
      assert.equal(panels.history.component_name, 'history');
      return {
        routes: {
          history: {
            load: async () => {
              calls++;
              await new Promise((resolve) => {
                release = resolve;
              });
              elements.set('ha-date-range-nav', class {});
            },
          },
        },
      };
    }
  }
  elements.set('partial-panel-resolver', Resolver);
  const first = exports.loadHaHistoryPicker();
  const second = exports.loadHaHistoryPicker();
  assert.equal(calls, 1);
  release();
  await Promise.all([first, second]);
  await exports.loadHaHistoryPicker();
  assert.equal(calls, 1);
});

test('history range stays continuous across local midnights and retains the exact selected domain', () => {
  const start = Date.parse('2026-10-24T21:15Z');
  const end = Date.parse('2026-10-26T18:45Z');
  const input = [
    interval('2026-10-24T20:00Z', '2026-10-25T02:30Z', 0.2),
    interval('2026-10-25T02:30Z', '2026-10-26T20:00Z', 0.3),
  ];
  const snapshot = JSON.stringify(input);
  const ranges = result.tariffRange(input, start, end);
  assert.equal(ranges.length, 1);
  assert.equal(ranges[0].start, start);
  assert.equal(ranges[0].end, end);
  assert.equal(ranges[0].intervals.length, 2, 'no synthetic midnight splits');
  assert.equal(ranges[0].intervals[0].start, start);
  assert.equal(ranges[0].intervals[1].end, end);
  assert.equal(result.tariffChart(ranges[0]).paths.length, 1);
  assert.equal(JSON.stringify(input), snapshot);
});

test('continuous history range preserves gaps and drops invalid or out-of-range intervals', () => {
  const ranges = result.tariffRange(
    [
      interval('2026-09-30T00:00Z', '2026-09-30T12:00Z'),
      interval('2026-10-01T00:00Z', '2026-10-01T01:00Z', 0),
      interval('2026-10-02T02:00Z', '2026-10-02T03:00Z', -0.1),
      interval('invalid', '2026-10-02T03:00Z'),
    ],
    start,
    end + 86400000,
  );
  assert.equal(ranges[0].intervals.length, 2);
  assert.equal(result.tariffChart(ranges[0]).paths.length, 2);
  assert.deepEqual(result.tariffRange([], start, end), []);
});

test('daily averages weight durations, preserve zero and negative prices, and never count gaps as zero', () => {
  const input = [
    interval('2026-10-01T00:00Z', '2026-10-01T01:00Z', -0.1),
    interval('2026-10-01T01:00Z', '2026-10-01T04:00Z', 0.3),
    interval('2026-10-01T05:00Z', '2026-10-01T06:00Z', 0),
  ];
  const snapshot = JSON.stringify(input);
  const [row] = result.tariffDailyAverages(input, 'UTC', start, end, end);
  assert.ok(Math.abs(row.average - 0.16) < 1e-12); // (-0.1*1 + 0.3*3 + 0*1) / 5
  assert.equal(row.coverage, 5 / 24);
  assert.equal(row.partial, true);
  assert.equal(row.statistics, false);
  assert.equal(JSON.stringify(input), snapshot);
});

test('daily averages follow HA local days, handle midnight spans and include wholly missing days', () => {
  const rows = result.tariffDailyAverages(
    [interval('2026-10-01T21:00Z', '2026-10-02T01:00Z', 0.2)],
    'Europe/Paris',
    Date.parse('2026-10-01T20:00Z'),
    Date.parse('2026-10-04T00:00Z'),
    Date.parse('2026-10-04T00:00Z'),
  );
  assert.deepEqual(
    rows.map((r) => r.date),
    ['2026-10-01', '2026-10-02', '2026-10-03', '2026-10-04'],
  );
  assert.equal(rows[0].coverage, 1 / 24);
  assert.equal(rows[1].coverage, 3 / 24);
  assert.equal(rows[2].average, null);
  assert.equal(rows[2].coverage, 0);
  assert.equal(rows[2].partial, true);
});

test('full 23/25-hour DST days use actual durations and are complete', () => {
  for (const date of ['2026-03-29', '2026-10-25']) {
    const bounds = result.tariffDayBounds(date, 'Europe/London');
    const middle = bounds.start + 3600000;
    const [row] = result.tariffDailyAverages(
      [
        interval(new Date(bounds.start).toISOString(), new Date(middle).toISOString(), 0.1),
        interval(new Date(middle).toISOString(), new Date(bounds.end).toISOString(), 0.3),
      ],
      'Europe/London',
      bounds.start,
      bounds.end,
      bounds.end,
    );
    const hours = (bounds.end - bounds.start) / 3600000;
    assert.ok(Math.abs(row.average - (0.1 + 0.3 * (hours - 1)) / hours) < 1e-12);
    assert.equal(row.coverage, 1);
    assert.equal(row.partial, false);
  }
});

test('partial selections and today average only available selected time and disclose LTS', () => {
  const input = [{ ...interval('2026-10-01T00:00Z', '2026-10-02T00:00Z', 0.2), source: 'statistics' }];
  const [row] = result.tariffDailyAverages(input, 'UTC', start + 6 * 3600000, end, start + 12 * 3600000);
  assert.ok(Math.abs(row.average - 0.2) < 1e-12);
  assert.equal(row.coverage, 6 / 24);
  assert.equal(row.partial, true);
  assert.equal(row.statistics, true);
  assert.deepEqual(result.tariffDailyAverages(input, 'UTC', end, end, end), []);
});

test('daily averages avoid double-counting overlaps and include sub-minute durations', () => {
  const [row] = result.tariffDailyAverages(
    [
      interval('2026-10-01T00:00:00Z', '2026-10-01T00:00:30Z', 0.1),
      interval('2026-10-01T00:00:15Z', '2026-10-01T00:01:00Z', 0.3),
    ],
    'UTC',
    start,
    end,
    end,
  );
  assert.ok(Math.abs(row.average - 0.2) < 1e-12);
  assert.equal(row.coverage, 1 / 1440);
});

test('daily averages retain a constant carried price across ranges longer than a year', () => {
  const from = '2025-01-01T00:00:00Z',
    to = '2026-01-03T00:00:00Z';
  const rows = result.tariffDailyAverages(
    [interval(from, to, 0.2)],
    'UTC',
    Date.parse(from),
    Date.parse(to),
    Date.parse(to),
  );
  assert.equal(rows.length, 367);
  assert.ok(rows.every((row) => Math.abs(row.average - 0.2) < 1e-12 && row.coverage === 1 && !row.partial));
});

test('explicit 24-hour tariff formatting uses 00 at midnight even for en-US', () => {
  assert.equal(tariffTimeFormatter('en-US', 'UTC', false)(Date.parse('2026-12-13T00:05:00Z')), '00:05');
});
