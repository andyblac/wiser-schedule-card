const { chromium } = require('playwright');
const { createServer } = require('node:http');
const { readFile } = require('node:fs/promises');
const assert = require('node:assert/strict');
(async () => {
  const server = createServer(async (req, res) => {
    const script = req.url.split('?')[0] === '/card.js';
    res.setHeader('Content-Type', script ? 'text/javascript' : 'text/html');
    res.end(await readFile(script ? 'dist/wiser-schedule-card.js' : 'tests/fixture.html'));
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 720, height: 900 }, timezoneId: 'America/New_York' });
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    await page.waitForFunction(() => window.ready);
    await page.clock.install({ time: new Date('2026-11-30T10:30:00Z') });
    await page.evaluate(() => {
      window.tariffData = {
        available: true,
        currency: 'GBP',
        unit: 'GBP/kWh',
        time_zone: 'Europe/London',
        current_price: 0.21,
        daily_average: 0.19,
        current_day: [
          { from: '2026-11-30T00:00:00Z', to: '2026-11-30T07:00:00Z', price: -0.01 },
          { from: '2026-11-30T07:00:00Z', to: '2026-11-30T16:00:00Z', price: 0.21 },
          { from: '2026-11-30T16:00:00Z', to: '2026-12-01T00:00:00Z', price: 0.35 },
        ],
        forecast: [{ from: '2026-12-01T00:00:00Z', to: '2026-12-02T00:00:00Z', price: 0.17 }],
      };
      const original = window.makeHass;
      window.makeHass = () => {
        const hass = original();
        hass.config.time_zone = 'Europe/London';
        hass.locale.time_format = '24';
        const call = hass.callWS;
        hass.callWS = async (request) => {
          if (request.type === 'wiser/tariffs') {
            fixture.calls.push(request);
            if (window.tariffFail) throw new Error('offline');
            return structuredClone(window.tariffData);
          }
          if (request.type === 'config/entity_registry/list') {
            return [
              ...(await call(request)),
              {
                entity_id: 'sensor.renamed_tariff',
                platform: 'wiser',
                device_id: 'hub-device',
                translation_key: 'energy_tariff_current_price',
              },
              {
                entity_id: 'sensor.foreign_tariff',
                platform: 'other',
                device_id: 'hub-device',
                translation_key: 'energy_tariff_current_price',
              },
            ];
          }
          if (request.type === 'history/history_during_period') {
            fixture.calls.push(request);
            const start = Date.parse(request.start_time);
            const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(start);
            const make = (minutes, value) => ({
              s: String(value),
              lu: (start + minutes * 60000) / 1000,
              a: { unit_of_measurement: 'GBP/kWh' },
            });
            if (window.historyHold)
              await new Promise((resolve) => {
                window.releaseHistory = resolve;
              });
            if (date === '2026-10-04') throw new Error('Recorder unavailable');
            if (date === '2026-09-01' || date === '2026-10-03') return {};
            const rows =
              date === '2026-09-30'
                ? [make(197, 0.21), make(240, 'unavailable'), make(270, 0.25)]
                : [make(0, 0.2), make(17.5, 0.3), make(450, 0.1), make(720, 'unavailable'), make(792, 0.25)];
            return { 'sensor.renamed_tariff': rows };
          }
          if (request.type === 'recorder/statistics_during_period') {
            fixture.calls.push(request);
            const start = Date.parse(request.start_time);
            const date = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London' }).format(start);
            if (date === '2026-10-03') return {};
            return {
              'sensor.renamed_tariff': Array.from({ length: 24 }, (_, hour) => ({
                start: start + hour * 3600000,
                end: start + (hour + 1) * 3600000,
                mean: hour < 7 ? 0.15 : 0.22,
              })),
            };
          }
          if (request.type === 'recorder/get_statistics_metadata') {
            fixture.calls.push(request);
            return [{ statistic_id: 'sensor.renamed_tariff', statistics_unit_of_measurement: 'GBP/kWh' }];
          }
          return call(request);
        };
        return hass;
      };
      window.mountCard({ home_screen: 'schedules' });
    });
    const button = (name) => page.getByRole('button', { name, exact: true });
    await button('Tariffs').click();
    await page.getByText('Read-only', { exact: true }).waitFor();
    const view = page.locator('wiser-tariff-schedule');
    await view.locator('tbody tr').first().waitFor();
    assert.equal(await view.locator('tbody tr').count(), 3);
    assert.match(await view.locator('.unit').first().innerText(), /GBP\/kWh/);
    assert.equal(await view.locator('tr[aria-current="time"]').count(), 1);
    assert.equal(await button('Add Schedule').count(), 0);
    assert.equal(await button('Export all schedules').count(), 0);
    assert.match(await view.locator('tbody tr').first().innerText(), /00:00/); // HA timezone, not browser's EST.
    await page.screenshot({ path: '/private/tmp/wiser-tariffs-desktop.png', fullPage: true });
    await page.setViewportSize({ width: 375, height: 850 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.screenshot({ path: '/private/tmp/wiser-tariffs-mobile.png', fullPage: true });
    console.log('PASS initial tariff view and screenshots');
    await button('Forecast').click();
    assert.equal(await view.locator('tbody tr').count(), 1);
    assert.match(await view.locator('h3').innerText(), /December/);
    await page.evaluate(() => {
      tariffData.forecast = [];
      fixture.notify({ event: 'wiser_updated', hub: 'hub-one' });
    });
    await page.getByText('No tariff intervals available.', { exact: true }).waitFor();
    await page.evaluate(() => {
      tariffData.available = false;
      fixture.notify({ event: 'wiser_updated', hub: 'hub-one' });
    });
    await page.getByText('Tariff data unavailable.', { exact: true }).waitFor();
    await page.evaluate(() => {
      tariffFail = true;
      fixture.notify({ event: 'wiser_updated', hub: 'hub-one' });
    });
    await button('Try again').waitFor();
    await page.evaluate(() => {
      tariffFail = false;
      tariffData.available = true;
    });
    await button('Try again').click();
    await page.getByText('No tariff intervals available.', { exact: true }).waitFor();
    await button('Schedules').click();
    await button('Tariffs').waitFor();
    await button('Overview').click();
    await button('Tariffs').waitFor();
    await button('Tariffs').click();
    await view.locator('tbody tr').first().waitFor();
    // Panel mode uses the same view, without additional configuration.
    await page.evaluate(() => mountCard({ panel_mode: true, home_screen: 'schedules' }));
    await button('Tariffs').click();
    await view.locator('tbody tr').first().waitFor();
    assert.equal(
      await page.evaluate(() =>
        fixture.calls.some((call) => /^wiser\/schedule\/(save|create|assign|delete|rename|copy)$/.test(call.type)),
      ),
      false,
    );
    // Stepped chart, not a color bar; labels, current-time marker and a real vertical price change.
    assert.equal(await view.locator('wiser-tariff-chart path.price-line').count(), 1);
    assert.match(await view.locator('wiser-tariff-chart path.price-line').getAttribute('d'), / V /);
    assert.equal(await view.locator('wiser-tariff-chart path.now').count(), 1);
    assert.ok((await view.locator('wiser-tariff-chart .time-axis span').count()) >= 5);
    await button('History').click();
    await view.locator('tbody tr').first().waitFor();
    const date = view.locator('input[type="date"]');
    const selectDate = async (value) => {
      await date.fill(value);
      await date.dispatchEvent('change');
    };
    await selectDate('2026-10-01');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'October 1' }).waitFor();
    assert.equal(await view.locator('tbody tr').count(), 4);
    const requests = await page.evaluate(() =>
      fixture.calls.filter((call) => call.type === 'history/history_during_period'),
    );
    assert.equal(requests.at(-1).entity_ids[0], 'sensor.renamed_tariff');
    assert.equal(requests.at(-1).minimal_response, false);
    assert.equal(requests.at(-1).start_time, '2026-09-30T23:00:00.000Z'); // HA local midnight during BST.
    assert.equal(await view.locator('wiser-tariff-chart path.statistics').count(), 0);
    assert.equal(
      await page.evaluate(
        () => fixture.calls.filter((call) => call.type === 'recorder/statistics_during_period').length,
      ),
      0,
    );
    // Missing readings remain visible gaps in the recorded line, not synthetic hourly fills.
    assert.equal(await view.locator('wiser-tariff-chart path.price-line').count(), 2);
    await page.screenshot({ path: '/private/tmp/wiser-tariff-history-recorder-mobile.png', fullPage: true });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await selectDate('2026-09-01');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'September 1' }).waitFor();
    assert.equal(await view.locator('tbody tr').count(), 24);
    assert.equal(await view.locator('wiser-tariff-chart path.statistics').count(), 1);
    assert.match(await view.locator('.unit').first().innerText(), /Hourly averages/);
    await page.screenshot({ path: '/private/tmp/wiser-tariff-history-lts-mobile.png', fullPage: true });
    await selectDate('2026-09-30');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'September 30' }).waitFor();
    assert.equal(await view.locator('tbody tr').count(), 6); // four older partial-hour stats plus two raw intervals.
    assert.match(await view.locator('.unit').first().innerText(), /only before Recorder history/);
    assert.equal(await view.locator('wiser-tariff-chart path.statistics').count(), 1);
    await page.screenshot({ path: '/private/tmp/wiser-tariff-history-mixed-mobile.png', fullPage: true });
    await selectDate('2026-10-03');
    await view.getByText('No tariff history is available for this date.', { exact: true }).waitFor();
    await selectDate('2026-10-04');
    await view.getByText('Unable to load tariff history.', { exact: true }).waitFor();
    // A slow old selection must never overwrite the newer selected date.
    await page.evaluate(() => {
      historyHold = true;
    });
    await selectDate('2026-10-05');
    await page.waitForFunction(() => typeof window.releaseHistory === 'function');
    await page.evaluate(() => {
      historyHold = false;
    });
    await selectDate('2026-10-06');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'October 6' }).waitFor();
    await page.evaluate(() => releaseHistory());
    assert.match(await view.getByRole('heading', { level: 3 }).innerText(), /October 6/);
    await selectDate('2026-11-30');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'November 30' }).waitFor();
    assert.equal(await button('Next day').isDisabled(), true);
    await button('Previous day').click();
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'November 29' }).waitFor();
    await button('Today').click();
    await view.locator('tr[aria-current="time"]').waitFor();
    assert.equal(await view.locator('tbody tr').count(), 3);
    // HA preference updates must invalidate formatting/day caches without changing the price data.
    await page.evaluate(() => {
      const card = document.querySelector('wiser-schedule-card');
      const hass = makeHass();
      hass.config.time_zone = 'Europe/Paris';
      card.hass = hass;
    });
    await view.locator('.unit').first().filter({ hasText: 'Europe/Paris' }).waitFor();
    assert.match(await view.locator('tbody td').first().innerText(), /01:00/);
    assert.equal(await view.locator('wiser-tariff-chart .time-axis .first').first().innerText(), '00:00');
    await page.evaluate(() => {
      tariffData.time_zone = 'Europe/Paris';
      const card = document.querySelector('wiser-schedule-card');
      const hass = makeHass();
      delete hass.config.time_zone;
      card.hass = hass;
      fixture.notify({ event: 'wiser_updated', hub: 'hub-one' });
    });
    await view.locator('.unit').first().filter({ hasText: 'Europe/Paris' }).waitFor();
    assert.equal(
      await view.locator('wiser-tariff-chart .time-axis .first').first().innerText(),
      '00:00',
      'chart follows API timezone fallback too',
    );
    await page.evaluate(() => {
      const card = document.querySelector('wiser-schedule-card');
      const hass = makeHass();
      hass.locale.language = 'fr-FR';
      card.hass = hass;
    });
    await view.getByText('Prix actuel', { exact: true }).waitFor();
    assert.match(await view.locator('.summary strong').first().innerText(), /0,21/);
    await page.evaluate(() => {
      document.querySelector('wiser-schedule-card').hass = makeHass();
    });
    await button('History').click();
    await selectDate('2026-10-01');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'October 1' }).waitFor();
    await page.evaluate(() => {
      const hass = makeHass();
      hass.config.time_zone = 'Europe/Paris';
      document.querySelector('wiser-schedule-card').hass = hass;
    });
    await page.waitForFunction(() =>
      fixture.calls.some(
        (call) => call.type === 'history/history_during_period' && call.start_time === '2026-09-30T22:00:00.000Z',
      ),
    );
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'October 1' }).waitFor();
    console.log(
      'PASS live timezone/locale updates, API timezone fallback and history refetch for the new HA-local day',
    );
    console.log(
      'PASS stepped prices, Recorder precision at 60 days, older LTS, mixed cutoff, gaps, history navigation/errors and stale-response protection',
    );
    // Unavailable data and older backends keep a visible, disabled button in both homes.
    await page.evaluate(() => {
      tariffData.available = false;
      mountCard({ home_screen: 'schedules' });
    });
    await page.waitForFunction(() => fixture.subscribers > 0);
    await button('Tariffs').waitFor();
    assert.equal(await button('Tariffs').isDisabled(), true);
    await button('Tariffs').evaluate((button) => button.click());
    assert.equal(await page.locator('wiser-tariff-schedule').count(), 0);
    await page.evaluate(() => {
      tariffData.available = true;
      fixture.notify({ event: 'wiser_updated', hub: 'hub-one' });
    });
    await page.waitForFunction(() => {
      const home = document.querySelector('wiser-schedule-card').shadowRoot.querySelector('wiser-schedules-home');
      return home?.shadowRoot.querySelector('wiser-home-navigation')?.tariffsAvailable;
    });
    assert.equal(await button('Tariffs').isEnabled(), true);
    await page.evaluate(() => {
      tariffFail = true;
      mountCard({ home_screen: 'overview' });
    });
    await page.locator('button.overview-device').first().waitFor();
    await button('Tariffs').waitFor();
    assert.equal(await button('Tariffs').isDisabled(), true);
    assert.deepEqual(errors, []);
    console.log(
      'Tariff navigation, read-only behavior, panel mode, HA timezone, refresh, empty/error and mobile checks passed',
    );
  } finally {
    await browser?.close();
    await new Promise((resolve) => server.close(resolve));
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
