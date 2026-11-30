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
    assert.match(await view.locator('.unit').innerText(), /GBP\/kWh/);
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
