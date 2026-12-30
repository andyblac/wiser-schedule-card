const { tmpdir } = require('node:os');
const path = require('node:path');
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
      // Contract stub only: HA supplies the real calendar/popover at runtime.
      // Exercise loading it before History has ever been opened.
      customElements.define(
        'partial-panel-resolver',
        class extends HTMLElement {
          _getRoutes() {
            return {
              routes: {
                history: {
                  load: async () => {
                    window.historyPickerLoads = (window.historyPickerLoads || 0) + 1;
                    customElements.define('ha-date-range-nav', class extends HTMLElement {});
                  },
                },
              },
            };
          }
        },
      );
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
        const nativeLocalize = hass.localize;
        hass.localize = (key, ...args) =>
          ({
            'ui.panel.config.energy.grid.dialog.cost_number_label': 'HA Price',
            'ui.panel.config.developer-tools.tabs.statistics.data_table.source': 'HA Source',
          })[key] || nativeLocalize(key, ...args);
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
    const tab = (name) => view.getByRole('tab', { name, exact: true });
    await view.locator('.intervals tbody tr').first().waitFor();
    assert.equal(await view.locator('.intervals tbody tr').count(), 3);
    assert.match(await view.locator('.unit').first().innerText(), /GBP\/kWh/);
    assert.equal(await view.locator('tr[aria-current="time"]').count(), 1);
    assert.equal(await button('Add Schedule').count(), 0);
    assert.equal(await button('Export all schedules').count(), 0);
    assert.equal(
      await view
        .locator('.intervals th')
        .filter({ hasText: /^HA Price$/ })
        .count(),
      1,
    );
    assert.match(await view.locator('.intervals tbody tr').first().innerText(), /00:00/); // HA timezone, not browser's EST.
    assert.equal(await view.getByRole('tablist').count(), 1);
    assert.equal(await view.getByRole('tab').count(), 3);
    assert.equal(await tab('Today').getAttribute('aria-selected'), 'true');
    assert.equal(await tab('Today').getAttribute('tabindex'), '0');
    assert.equal(await tab('Forecast').getAttribute('tabindex'), '-1');
    const style = await tab('Today').evaluate((element) => {
      const css = getComputedStyle(element);
      return {
        radius: css.borderRadius,
        underline: css.borderBottomWidth,
        background: css.backgroundColor,
        font: css.fontSize,
      };
    });
    assert.deepEqual(style, { radius: '0px', underline: '3px', background: 'rgba(0, 0, 0, 0)', font: '17px' });
    const left = await view.getByRole('tablist').evaluate((element) => element.getBoundingClientRect().left);
    const headingLeft = await view.locator('h2').evaluate((element) => element.getBoundingClientRect().left);
    assert.ok(Math.abs(left - headingLeft) < 1, 'content tabs align with the view heading');
    await tab('Today').focus();
    await tab('Today').press('ArrowRight');
    await view.getByRole('tab', { name: 'Forecast', exact: true, selected: true }).waitFor();
    assert.equal(await tab('Forecast').evaluate((element) => element.getRootNode().activeElement === element), true);
    await tab('Forecast').press('Home');
    await view.getByRole('tab', { name: 'Today', exact: true, selected: true }).waitFor();
    await tab('Today').press('End');
    await view.getByRole('tab', { name: 'History', exact: true, selected: true }).waitFor();
    await tab('History').press('ArrowRight');
    await view.getByRole('tab', { name: 'Today', exact: true, selected: true }).waitFor();
    assert.equal(await view.getByRole('tabpanel').getAttribute('aria-labelledby'), 'tariff-tab-current_day');
    await page.screenshot({ path: path.join(tmpdir(), 'wiser-tariffs-desktop.png'), fullPage: true });
    await page.setViewportSize({ width: 375, height: 850 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.screenshot({ path: path.join(tmpdir(), 'wiser-tariffs-mobile.png'), fullPage: true });
    console.log('PASS initial tariff view and screenshots');
    await tab('Forecast').click();
    assert.equal(await view.locator('.intervals tbody tr').count(), 1);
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
    await view.locator('.intervals tbody tr').first().waitFor();
    // Panel mode uses the same view, without additional configuration.
    await page.evaluate(() => mountCard({ panel_mode: true, home_screen: 'schedules' }));
    await button('Tariffs').click();
    await view.locator('.intervals tbody tr').first().waitFor();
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
    await tab('History').click();
    await view.locator('.intervals tbody tr').first().waitFor();
    assert.ok(
      (await view
        .locator('.intervals th')
        .filter({ hasText: /^HA Source$/ })
        .count()) > 0,
    );
    const picker = view.locator('ha-date-range-nav');
    assert.equal(await picker.count(), 1);
    assert.equal(await page.evaluate(() => historyPickerLoads), 1);
    assert.equal(await picker.getAttribute('time-picker'), '');
    assert.equal(await picker.getAttribute('extended-presets'), '');
    const selectRange = async (start, end) => {
      await picker.evaluate(
        (el, [start, end]) => {
          el.dispatchEvent(
            new CustomEvent('value-changed', {
              detail: { value: { startDate: new Date(start), endDate: new Date(end) } },
              bubbles: true,
              composed: true,
            }),
          );
        },
        [start, end],
      );
    };
    const selectDate = async (value) => {
      const bounds = await picker.evaluate((el, value) => {
        const zone = el.hass.config.time_zone || tariffData.time_zone;
        // Match HA's local calendar independently of the browser timezone.
        const midnight = (date) => {
          const target = Date.parse(date + 'T00:00:00Z');
          let time = target;
          for (let i = 0; i < 3; i++) {
            const text = new Intl.DateTimeFormat('sv-SE', {
              timeZone: zone,
              year: 'numeric',
              month: '2-digit',
              day: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
              second: '2-digit',
              hourCycle: 'h23',
            }).format(time);
            time += target - Date.parse(text.replace(' ', 'T') + 'Z');
          }
          return time;
        };
        const next = new Date(Date.parse(value + 'T00:00:00Z') + 86400000).toISOString().slice(0, 10);
        return [midnight(value), midnight(next)];
      }, value);
      await selectRange(...bounds);
    };
    await selectDate('2026-10-01');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'October 1' }).waitFor();
    assert.equal(await view.locator('.intervals tbody tr').count(), 4);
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
    await page.screenshot({ path: path.join(tmpdir(), 'wiser-tariff-history-recorder-mobile.png'), fullPage: true });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    const daily = view.locator('.daily-averages');
    assert.equal(await daily.locator('tbody tr').count(), 1);
    assert.match(await daily.locator('tbody tr').innerText(), /95%.*Partial/s);
    await selectDate('2026-09-01');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'September 1' }).waitFor();
    assert.equal(await view.locator('.intervals tbody tr').count(), 24);
    assert.equal(await view.locator('wiser-tariff-chart path.statistics').count(), 1);
    assert.match(await view.locator('.unit').first().innerText(), /Hourly averages/);
    assert.match(await daily.locator('tbody tr').innerText(), /100%/);
    assert.doesNotMatch(await daily.locator('tbody tr').innerText(), /Partial/);
    assert.match(await daily.locator('tbody tr').innerText(), /Hourly averages/);
    await page.screenshot({ path: path.join(tmpdir(), 'wiser-tariff-history-lts-mobile.png'), fullPage: true });
    await selectDate('2026-09-30');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'September 30' }).waitFor();
    assert.equal(await view.locator('.intervals tbody tr').count(), 6); // four older partial-hour stats plus two raw intervals.
    assert.match(await view.locator('.unit').first().innerText(), /only before Recorder history/);
    assert.equal(await view.locator('wiser-tariff-chart path.statistics').count(), 1);
    await page.screenshot({ path: path.join(tmpdir(), 'wiser-tariff-history-mixed-mobile.png'), fullPage: true });
    await selectDate('2026-10-03');
    await view.getByText('No tariff history is available for this range.', { exact: true }).waitFor();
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
    await selectDate('2026-11-29');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'November 29' }).waitFor();
    await tab('Today').click();
    await view.locator('tr[aria-current="time"]').waitFor();
    assert.equal(await view.locator('.intervals tbody tr').count(), 3);
    // HA preference updates must invalidate formatting/day caches without changing the price data.
    await page.evaluate(() => {
      const card = document.querySelector('wiser-schedule-card');
      const hass = makeHass();
      hass.config.time_zone = 'Europe/Paris';
      card.hass = hass;
    });
    await view.locator('.unit').first().filter({ hasText: 'Europe/Paris' }).waitFor();
    assert.match(await view.locator('.intervals tbody td').first().innerText(), /01:00/);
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
      hass.locale.number_format = 'language';
      card.hass = hass;
    });
    await view.getByText('Prix actuel', { exact: true }).waitFor();
    assert.match(await view.locator('.summary strong').first().innerText(), /0,21/);
    // Number and clock preferences are independent of the interface language.
    for (const [preference, sample] of [
      ['comma_decimal', '0.21'],
      ['decimal_comma', '0,21'],
      ['none', '0.21'],
    ]) {
      await page.evaluate((preference) => {
        const card = document.querySelector('wiser-schedule-card');
        card.hass = { ...card._hass, locale: { ...card._hass.locale, number_format: preference } };
      }, preference);
      await view.locator('.summary strong').first().filter({ hasText: sample }).waitFor();
      const expected = await view.locator('wiser-tariff-chart').evaluate((chart, preference) => {
        const locale = preference === 'comma_decimal' ? 'en-US' : 'de';
        const values = chart.geometry.chart.ticks;
        return values.map((value) =>
          preference === 'none'
            ? String(Math.round(value * 1e6) / 1e6)
            : new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 6 }).format(value),
        );
      }, preference);
      assert.deepEqual(await view.locator('wiser-tariff-chart .y-axis span').allTextContents(), expected);
    }
    for (const preference of ['system', 'language', '12', '24']) {
      await page.evaluate((preference) => {
        const card = document.querySelector('wiser-schedule-card');
        card.hass = { ...card._hass, locale: { ...card._hass.locale, time_format: preference } };
      }, preference);
      const chart = view.locator('wiser-tariff-chart');
      await chart.evaluate((el) => el.updateComplete);
      const expected = await chart.evaluate((el, preference) => {
        const language = el.hass.locale.language;
        const twelve =
          preference === '12' ||
          (preference !== '24' &&
            new Intl.DateTimeFormat(preference === 'system' ? undefined : language, {
              hour: 'numeric',
            }).resolvedOptions().hour12 === true);
        return new Intl.DateTimeFormat(language, {
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: twelve ? 'h12' : 'h23',
          timeZone: el.timeZone,
        }).format(el.day.start);
      }, preference);
      assert.equal(await chart.locator('.time-axis .first').first().innerText(), expected);
    }
    await page.evaluate(() => {
      document.querySelector('wiser-schedule-card').hass = makeHass();
    });
    await tab('History').click();
    await selectDate('2026-10-01');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'October 1' }).waitFor();
    await page.evaluate(() => {
      const hass = makeHass();
      hass.config.time_zone = 'Europe/Paris';
      document.querySelector('wiser-schedule-card').hass = hass;
    });
    await view.locator('.unit').first().filter({ hasText: 'Europe/Paris' }).waitFor();
    const unchanged = await picker.evaluate((el) => el.startDate.toISOString());
    assert.equal(unchanged, '2026-09-30T23:00:00.000Z', 'timezone changes preserve selected instants');
    await selectRange('2026-10-01T09:15:00Z', '2026-10-03T18:45:00Z');
    await view.getByRole('heading', { level: 3 }).filter({ hasText: 'October 3' }).waitFor();
    assert.equal(await view.getByRole('heading', { level: 3 }).count(), 1);
    assert.equal(await view.locator('wiser-tariff-chart').count(), 1);
    assert.equal(await view.locator('table.intervals').count(), 1);
    assert.equal(await view.locator('.daily-averages tbody tr').count(), 3);
    const chart = view.locator('wiser-tariff-chart');
    assert.match(await chart.locator('.time-axis .first').innerText(), /Oct 1.*11:15/s);
    assert.match(await chart.locator('.time-axis .last').innerText(), /Oct 3.*20:45/s);
    assert.match(await view.locator('.intervals tbody td').first().innerText(), /Oct 1, 2026 11:15/);
    assert.match(
      await view.locator('.intervals tbody tr').last().locator('td').nth(1).innerText(),
      /Oct 3, 2026 20:45/,
    );
    assert.equal(await chart.evaluate((el) => el.day.start), Date.parse('2026-10-01T09:15:00Z'));
    assert.equal(await chart.evaluate((el) => el.day.end), Date.parse('2026-10-03T18:45:00Z'));
    await page.screenshot({ path: path.join(tmpdir(), 'wiser-tariff-history-range-mobile.png'), fullPage: true });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.screenshot({ path: path.join(tmpdir(), 'wiser-tariff-history-range-desktop.png'), fullPage: true });
    const rangeQuery = await page.evaluate(() =>
      fixture.calls.filter((c) => c.type === 'history/history_during_period').at(-1),
    );
    assert.equal(rangeQuery.start_time, '2026-10-01T09:15:00.000Z');
    assert.equal(rangeQuery.end_time, '2026-10-03T18:45:00.000Z');
    const queryCount = await page.evaluate(() => fixture.calls.length);
    await selectRange('2026-10-03T18:45:00Z', '2026-10-01T09:15:00Z');
    await page.waitForTimeout(50);
    assert.equal(await page.evaluate(() => fixture.calls.length), queryCount, 'invalid ranges ignored');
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
