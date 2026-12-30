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
    const page = await browser.newPage({ viewport: { width: 800, height: 1000 }, timezoneId: 'America/New_York' });
    page.setDefaultTimeout(10000);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(`http://127.0.0.1:${server.address().port}`);
    await page.waitForFunction(() => window.ready);
    await page.clock.install({ time: new Date('2026-12-12T10:00:00Z') });
    await page.evaluate(() => {
      window.smartData = {
        available: true,
        time_zone: 'Europe/Paris',
        schedules: [
          {
            id: 1,
            read_only: true,
            current_state: 'consumptionForceOff',
            expiration_date: '2026-12-13T01:30',
            expires_at: '2026-12-13T01:30:00+01:00',
            expired: false,
            commands: [
              { timestamp: '2026-12-12T12:30', state: 'selfManagement' },
              { timestamp: '2026-12-12T14:30', state: 'consumptionForceOff' },
              { timestamp: '2026-12-12T15:30', state: 'futureHubState' },
            ],
            devices: [
              {
                equipment_id: 17,
                name: 'Laundry plug',
                type: 'SmartPlug',
                control_mode: 'Schedule',
                entity_id: 'switch.laundry',
              },
            ],
          },
        ],
      };
      window.smartData.schedules.push({
        ...structuredClone(window.smartData.schedules[0]),
        id: 2,
        devices: [
          { equipment_id: 21, name: 'Car charger', type: 'EVSE', control_mode: 'Smart', entity_id: 'switch.charger' },
        ],
      });
      window.initialSmartData = structuredClone(window.smartData);
      const original = window.makeHass;
      window.makeHass = () => {
        const hass = original();
        hass.locale.time_format = '24';
        const call = hass.callWS;
        hass.callWS = async (request) => {
          if (request.type === 'wiser/schedules/smart') {
            window.fixture.calls.push(request);
            if (window.smartError) throw { message: 'Smart hub unavailable' };
            return structuredClone(window.smartData);
          }
          return call(request);
        };
        return hass;
      };
      // Give the middle dot in the Smart subtitle different fallback font metrics.
      const metricStyle = document.createElement('style');
      metricStyle.id = 'smart-subtitle-font';
      metricStyle.textContent = `@font-face {
        font-family: ExtendedMetrics;
        src: local("Arial"), local("Liberation Sans"), local("DejaVu Sans");
        unicode-range: U+00B7;
        ascent-override: 105%;
        descent-override: 35%;
        line-gap-override: 10%;
      }`;
      document.head.append(metricStyle);
      document.body.style.fontFamily = 'ExtendedMetrics, system-ui, sans-serif';
      // A narrow dashboard column can wrap the toolbar despite a wide viewport.
      document.querySelector('#mount').style.maxWidth = '540px';

      // Mock the active HA theme and use non-default card colours to verify precedence.
      document.body.style.setProperty('--rgb-primary-color', '0,160,200');
      window.smartColourOptions = { on_color: '#2358a6', off_color: '#824216' };
      window
        .mountCard({
          home_screen: 'schedules',
          panel_mode: true,
          theme_colors: true,
          ...window.smartColourOptions,
        })
        .setAttribute('panel-mode', '');
    });
    const normalTile = page.locator('wiser-schedules-home').locator('.schedule-tile').first();
    await normalTile.waitFor();
    await page.evaluate(() => document.fonts.ready);
    const normalSize = await normalTile.boundingBox();
    const headerMetrics = (element) => {
      const heading = element.querySelector('[slot="heading"]');
      const subtitle = element.querySelector('[slot="subtitle"]');
      const { x, y, height } = heading.getBoundingClientRect();
      return {
        x,
        y,
        height,
        fontSize: getComputedStyle(heading).fontSize,
        subtitleY: subtitle.getBoundingClientRect().y,
        actionsY: element.shadowRoot.querySelector('.actions').getBoundingClientRect().y,
      };
    };
    const normalHeader = await page.locator('wiser-schedules-home wiser-card-header').evaluate(headerMetrics);
    assert.ok(normalHeader.actionsY > normalHeader.subtitleY, 'the toolbar stacks in a narrow card');
    await page.getByRole('button', { name: 'Smart schedules', exact: true }).click();
    const view = page.locator('wiser-smart-schedules');
    await view.getByRole('heading', { name: 'Smart plugs', exact: true }).waitFor();
    await view.getByRole('heading', { name: 'EV chargers', exact: true }).waitFor();
    await view
      .locator('[data-category="smartplug"]')
      .getByRole('button', { name: /Laundry plug/ })
      .waitFor();
    await view
      .locator('[data-category="evse"]')
      .getByRole('button', { name: /Car charger/ })
      .waitFor();
    assert.equal(await view.getByText('ID: 1', { exact: true }).count(), 1);
    assert.equal(await view.getByText('Consumption forced off', { exact: true }).count(), 0);
    await page.evaluate(() => document.fonts.ready);
    const smartSize = await view.locator('[data-category="smartplug"]').locator('.schedule-tile').boundingBox();
    assert.deepEqual(await view.locator('wiser-card-header').evaluate(headerMetrics), normalHeader);
    assert.ok(Math.abs(normalSize.x - smartSize.x) < 1);
    assert.ok(Math.abs(normalSize.y - smartSize.y) < 1, JSON.stringify({ normalSize, smartSize }));
    assert.ok(Math.abs(normalSize.width - smartSize.width) < 1);
    assert.ok(Math.abs(normalSize.height - smartSize.height) < 1);
    await page.evaluate(() => {
      document.querySelector('#smart-subtitle-font')?.remove();
      document.body.style.removeProperty('font-family');
    });

    await view.getByRole('button', { name: /Laundry plug/ }).click();
    await view.getByRole('heading', { name: 'Laundry plug' }).waitFor();
    await view
      .locator('wiser-schedule-slot-editor')
      .getByRole('img', { name: /Automatic control/ })
      .first()
      .waitFor();
    await view
      .locator('wiser-schedule-slot-editor')
      .getByRole('img', { name: /futureHubState/ })
      .first()
      .waitFor();
    const timeline = view.locator('wiser-schedule-slot-editor');
    const background = (name) =>
      timeline
        .getByRole('img', { name })
        .first()
        .evaluate((element) => getComputedStyle(element).backgroundColor);
    assert.equal(await background(/Automatic control/), 'rgba(0, 160, 200, 0.7)');
    assert.equal(await background(/Consumption forced off/), 'rgba(0, 160, 200, 0.7)');
    assert.match(
      await timeline
        .getByRole('img', { name: /Not reported/ })
        .first()
        .evaluate((element) => getComputedStyle(element).backgroundImage),
      /repeating-linear-gradient/,
    );
    assert.match(await view.evaluate((element) => element.shadowRoot.textContent), /12:30/); // Hub wall time, not browser New York time.
    assert.match(await view.evaluate((element) => element.shadowRoot.textContent), /Europe\/Paris/);
    assert.equal(await view.getByRole('button', { name: /add|save|delete|copy|assign/i }).count(), 0);
    assert.equal(await view.getByRole('button', { name: 'Device controls', exact: true }).count(), 0);
    assert.equal(await view.locator('wiser-schedule-assignment, ha-selector').count(), 0);
    assert.equal(await view.locator('wiser-time-bar').count(), 1);
    assert.equal(await view.locator('.schedule-id').textContent(), 'Schedule ID: 1');
    assert.equal(
      await page.evaluate(() =>
        window.fixture.calls.some((call) => /schedule\/(save|create|delete|assign|copy)/.test(call.type)),
      ),
      false,
    );
    assert.equal(await view.getByRole('group', { name: 'Plan timeline' }).count(), 1);
    await page.screenshot({ path: '/tmp/wiser-smart-schedules-desktop.png', fullPage: true });
    await page.setViewportSize({ width: 375, height: 900 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: '/tmp/wiser-smart-schedules-mobile.png', fullPage: true });
    await view.getByRole('button', { name: /^back$/i }).click();
    await view.getByRole('button', { name: /Laundry plug/ }).waitFor();
    await page.screenshot({ path: '/tmp/wiser-smart-schedules-tiles.png', fullPage: true });
    await view.getByRole('button', { name: /Laundry plug/ }).click();
    await page.evaluate(() => {
      window.smartData.schedules[0].expires_at = '2026-12-12T01:30:00+01:00';
      document.querySelector('wiser-schedule-card').shadowRoot.querySelector('wiser-smart-schedules').load();
    });
    await view.getByText(/This plan has expired/).waitFor();
    // A mounted plan expires without another hub update.
    await page.evaluate(() => {
      window.smartData.schedules[0].expires_at = '2026-12-12T10:00:30Z';
      document.querySelector('wiser-schedule-card').shadowRoot.querySelector('wiser-smart-schedules').load();
    });
    await page.waitForFunction(
      () =>
        !document
          .querySelector('wiser-schedule-card')
          .shadowRoot.querySelector('wiser-smart-schedules')
          .shadowRoot.textContent.includes('This plan has expired'),
    );
    await page.clock.fastForward(60000);
    await view.getByText(/This plan has expired/).waitFor();
    await page.evaluate(() => {
      window.smartData.schedules = [];
      document.querySelector('wiser-schedule-card').shadowRoot.querySelector('wiser-smart-schedules').load();
    });
    await view.getByText(/not reporting any Smart schedule plans/).waitFor();
    await page.evaluate(() => {
      window.smartError = true;
      document.querySelector('wiser-schedule-card').shadowRoot.querySelector('wiser-smart-schedules').load();
    });
    await view.getByRole('alert').filter({ hasText: 'Smart hub unavailable' }).waitFor();
    await page.evaluate(() => {
      window.smartError = false;
    });
    await view.getByRole('button', { name: 'Try again', exact: true }).click();
    await view.getByText(/not reporting any Smart schedule plans/).waitFor();
    await page.getByRole('button', { name: 'Schedules', exact: true }).click();
    await page.locator('wiser-schedules-home').waitFor();
    await page.evaluate(() => {
      window.smartData = structuredClone(window.initialSmartData);
      window.mountCard({
        home_screen: 'schedules',
        display_only: true,
        theme_colors: false,
        ...window.smartColourOptions,
      });
    });
    await page.getByRole('button', { name: 'Smart schedules', exact: true }).click();
    await view.getByRole('button', { name: /Laundry plug/ }).click();
    await view.getByRole('heading', { name: 'Laundry plug' }).waitFor();
    assert.equal(await view.getByRole('button', { name: 'Device controls', exact: true }).count(), 0);
    assert.equal(await background(/Automatic control/), 'rgb(35, 88, 166)');
    assert.equal(await background(/Consumption forced off/), 'rgb(130, 66, 22)');
    assert.deepEqual(errors, []);
    console.log(
      'Smart schedules browser: tiles/detail/back navigation, dated timeline, commands, hub timezone, no assignment controls, expiry, empty/error/retry, mobile passed',
    );
  } finally {
    await browser?.close();
    await new Promise((resolve) => server.close(resolve));
  }
})().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
