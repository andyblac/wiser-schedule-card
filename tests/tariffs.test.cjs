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
new Function('exports', 'require', historySource)(history, (name) => {
  assert.equal(name, './tariffs');
  return result;
});
const { recorderTariffs, olderTariffStatistics, fetchTariffHistory, findTariffEntity } = history;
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
  const data = await fetchTariffHistory(hass, 'sensor.renamed', '2026-10-01', 'UTC', Date.parse('2026-11-30T00:00Z'));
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
  const data = await fetchTariffHistory(hass, 'sensor.renamed', '2026-10-01', 'UTC', end);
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
  const data = await fetchTariffHistory(hass, 'sensor.renamed', '2026-10-01', 'UTC', end);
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
  const data = await fetchTariffHistory(hass, 'sensor.renamed', '2026-10-01', 'UTC', end);
  assert.deepEqual(
    data.intervals.map((item) => item.price),
    [-0.1, 0],
  );
  assert.ok(data.intervals.every((item) => item.source === 'statistics' && item.unit === 'EUR/kWh'));
  assert.equal(hass.calls.find((call) => call.type === 'recorder/statistics_during_period').period, 'hour');
});

test('no raw or statistical data remains empty without inventing flat prices', async () => {
  const data = await fetchTariffHistory(mockHass([]), 'sensor.renamed', '2026-10-01', 'UTC', end);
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
    fetchTariffHistory(
      {
        callWS: async (request) => {
          calls.push(request);
          throw new Error('permission');
        },
      },
      'sensor.renamed',
      '2026-10-01',
      'UTC',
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
  const data = await fetchTariffHistory(hass, 'sensor.renamed', '2026-10-01', 'UTC', end);
  assert.equal(data.statisticsFailed, true);
  assert.equal(data.intervals.length, 1);
  // Without any raw interval, a failed statistics query is a visible load error.
  await assert.rejects(
    fetchTariffHistory(
      {
        callWS: async (message) => {
          if (message.type === 'history/history_during_period') return {};
          throw new Error('stats failed');
        },
      },
      'sensor.renamed',
      '2026-10-01',
      'UTC',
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
  const data = await fetchTariffHistory(hass, 'sensor.renamed', '2026-10-01', 'UTC', start + 90 * 60000);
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
    await fetchTariffHistory(hass, 'sensor.renamed', date, 'Europe/London', Date.parse('2026-11-30T00:00Z'));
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
