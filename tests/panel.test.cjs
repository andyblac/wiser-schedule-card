const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');
const vm = require('node:vm');

function setup(storage = new Map()) {
  const translations = {
    'wiser.panel.title': 'Wiser Schedules',
    'wiser.panel.menu': 'Toggle sidebar',
    'wiser.panel.hubs': 'Wiser hubs',
    'wiser.panel.settings': 'Panel settings',
    'wiser.panel.settings_for_hub': '{hub} - Panel settings',
    'wiser.panel.edit_settings': 'Edit schedule card settings',
    'wiser.panel.loading': 'Loading Wiser schedules…',
    'wiser.panel.cancel': 'Cancel',
    'wiser.panel.save': 'Save',
    'wiser.panel.retry': 'Retry',
    'wiser.panel.editor_error': 'Unable to open the editor. Close this dialog and try again.',
    'wiser.panel.save_error': 'Unable to save settings to Home Assistant. Please try again.',
    'wiser.panel.load_error': 'Unable to load Wiser schedules. Please try again.',
    'wiser.panel.version_error':
      'Wiser Schedules needs its matching schedule card build. Update the card resource and refresh the browser.',
  };
  class Element {
    constructor() {
      this.listeners = {};
    }
    addEventListener(name, callback) {
      this.listeners[name] = callback;
    }
    setAttribute() {}
    removeAttribute() {}
    append(child) {
      (this.children ||= []).push(child);
    }
    showModal() {
      this.open = true;
    }
    close() {
      this.open = false;
    }
    static panelApiVersion = 1;
    static async getConfigElement() {
      return new Element();
    }
    replaceChildren(...children) {
      this.children = children;
    }
    setConfig(config) {
      this.config = config;
    }
    dispatchEvent(event) {
      this.event = event;
    }
    attachShadow() {
      const main = new Element();
      const elements = new Map();
      this.shadowRoot = {
        querySelector: () => main,
        getElementById: (id) => {
          if (!elements.has(id)) elements.set(id, new Element());
          return elements.get(id);
        },
      };
    }
  }
  const registry = new Map([['wiser-schedule-card', Element]]);
  const context = vm.createContext({
    CARD_VERSION: 'test-version',
    HTMLElement: Element,
    window: {
      loadCardHelpers: async () => ({}),
      sessionStorage: {
        getItem: (key) => storage.get(key),
        setItem: (key, value) => storage.set(key, value),
      },
    },
    CustomEvent: class {
      constructor(type, options) {
        Object.assign(this, { type }, options);
      }
    },
    customElements: { get: (key) => registry.get(key), define: (key, value) => registry.set(key, value) },
    document: { createElement: () => new Element() },
    ensureTranslations: () => undefined,
    localizeForHass: (_hass, key, search = '', replace = '') => {
      const text = translations[key] || key;
      return search && replace ? text.replace(search, replace) : text;
    },
    console: { error() {} },
  });
  const source = readFileSync(resolve(__dirname, '../src/wiser-schedules-panel.js'), 'utf8').replace(
    /^import .*;\n/gm,
    '',
  );
  vm.runInContext(source, context);
  return new (registry.get('wiser-schedules-panel'))();
}

test('panel creates a schedule card per enabled hub and forwards hass updates', () => {
  const panel = setup();
  const hass = { states: {} };
  panel.hass = hass;
  panel.panel = { config: { panel_id: 'registry-panel', hubs: ['first', 'second'] } };
  const cards = panel.shadowRoot.querySelector('main').children;
  assert.equal(cards.length, 2);
  assert.equal(cards[0].config.hub, 'first');
  assert.equal(cards[1].config.hub, 'second');
  assert.equal(cards[0].hass, hass);
  const updated = { states: { example: {} } };
  panel.hass = updated;
  assert.equal(cards[1].hass, updated);
  panel.panel = { config: { panel_id: 'registry-panel', hubs: ['first', 'second'] } };
  assert.equal(panel.shadowRoot.querySelector('main').children[0], cards[0]);
});

test('panel settings edit the active hub and preserve the other hub configuration', async () => {
  const panel = setup();
  const calls = [];
  panel.hass = { user: { is_admin: true }, callWS: async (msg) => calls.push(msg) };
  panel.panel = {
    config: {
      panel_id: 'registry-panel',
      hubs: ['first', 'second'],
      card_configs: {
        first: { name: 'First card', home_screen: 'schedules', overview_details: false },
        second: { name: 'Second card', home_screen: 'overview', overview_details: true },
      },
    },
  };
  panel._selectHub('second');

  await panel._openEditor();

  assert.equal(panel.shadowRoot.getElementById('editor-dialog').heading, 'second - Panel settings');
  assert.equal(panel.shadowRoot.getElementById('editor-dialog').headerTitle, 'second - Panel settings');
  assert.equal(panel._editors.length, 1);
  assert.equal(panel._editors[0].config.hub, 'second');
  assert.equal(panel._editors[0].config.name, undefined);
  assert.equal(panel._editors[0].config.home_screen, 'overview');
  panel._editors[0].listeners['config-changed']({
    stopPropagation() {},
    detail: { config: { home_screen: 'overview', overview_details: false } },
  });
  await panel._saveEditor();

  assert.equal(calls[0].configs.first.name, undefined);
  assert.equal(calls[0].configs.first.home_screen, 'schedules');
  assert.equal(calls[0].configs.first.overview_details, false);
  assert.equal(calls[0].configs.second.name, undefined);
  assert.equal(panel._cards[0].config.panel_mode, true);
  assert.equal(panel._cards[1].config.panel_mode, true);
});

test('panel restores the active hub when Home Assistant recreates it after saving', () => {
  const storage = new Map();
  const firstPanel = setup(storage);
  firstPanel.panel = { config: { panel_id: 'registry-panel', hubs: ['first', 'second'] } };
  firstPanel._selectHub('second');

  const replacementPanel = setup(storage);
  replacementPanel.panel = { config: { panel_id: 'registry-panel', hubs: ['first', 'second'] } };

  assert.equal(replacementPanel._activeHub, 'second');
  assert.equal(replacementPanel._cards[0].hidden, true);
  assert.equal(replacementPanel._cards[1].hidden, false);
});

test('panel accepts hass after configuration and replaces cards when hubs change', () => {
  const panel = setup();
  panel.panel = { config: { panel_id: 'registry-panel', hubs: ['first'] } };
  const hass = {};
  panel.hass = hass;
  assert.equal(panel.shadowRoot.querySelector('main').children[0].hass, hass);
  panel.panel = { config: { panel_id: 'registry-panel', hubs: ['second'] } };
  const cards = panel.shadowRoot.querySelector('main').children;
  assert.equal(cards.length, 1);
  assert.equal(cards[0].config.hub, 'second');
  assert.equal(cards[0].hass, hass);
});

test("menu button dispatches Home Assistant's sidebar event", () => {
  const panel = setup();
  panel.shadowRoot.getElementById('menu').listeners.click();
  assert.equal(panel.event.type, 'hass-toggle-menu');
  assert.equal(panel.event.composed, true);
  assert.equal(panel.event.bubbles, true);
});

test('load errors display a retry action', async () => {
  const panel = setup();
  panel.panel = { config: { panel_id: 'registry-panel', hubs: null } };
  const children = panel.shadowRoot.querySelector('main').children;
  assert.ok(children[0].textContent);
  assert.equal(children[1].textContent, 'Retry');
  panel._config = { panel_id: 'registry-panel', hubs: ['recovered'] };
  await children[1].listeners.click();
  assert.equal(panel.shadowRoot.querySelector('main').children[0].config.hub, 'recovered');
});

test('cog saves shared integration config over websocket', async () => {
  const panel = setup();
  const calls = [];
  panel.hass = { user: { is_admin: true }, callWS: async (msg) => calls.push(msg) };
  panel.panel = { config: { panel_id: 'registry-panel', hubs: ['hub'] } };
  await panel.shadowRoot.getElementById('settings').listeners.click();
  assert.equal(panel.shadowRoot.getElementById('editor-dialog').open, true);
  panel._editors[0].listeners['config-changed']({
    stopPropagation() {},
    detail: { config: { name: 'My heating', hide_hw_schedule: true } },
  });
  await panel.shadowRoot.getElementById('save').listeners.click();
  assert.equal(calls[0].type, 'wiser/panel/configure');
  assert.equal(calls[0].panel_id, 'registry-panel');
  assert.equal(calls[0].configs.hub.hide_hw_schedule, true);
  assert.equal(panel.shadowRoot.getElementById('editor-dialog').open, false);
  assert.equal(panel._cards[0].config.hide_hw_schedule, true);
  const reloaded = setup();
  reloaded.panel = { config: { panel_id: 'registry-panel', hubs: ['hub'], card_configs: calls[0].configs } };
  assert.equal(reloaded._cards[0].config.name, undefined);
});

test('failed save keeps editor open and offers retry', async () => {
  const panel = setup();
  panel.hass = {
    user: { is_admin: true },
    callWS: async () => {
      throw Error('Offline');
    },
  };
  panel.panel = { config: { panel_id: 'registry-panel', hubs: ['hub'] } };
  await panel._openEditor();
  await panel._saveEditor();
  assert.equal(panel.shadowRoot.getElementById('editor-dialog').open, true);
  assert.match(panel.shadowRoot.getElementById('editor-error').textContent, /Unable to save/);
  assert.equal(panel.shadowRoot.getElementById('save').disabled, false);
});

test('Cancel leaves the card unchanged', async () => {
  const panel = setup();
  panel.hass = { user: { is_admin: true } };
  panel.panel = { config: { panel_id: 'registry-panel', hubs: ['hub'] } };
  await panel._openEditor();
  panel._editors[0].listeners['config-changed']({
    stopPropagation() {},
    detail: { config: { name: 'Discard me' } },
  });
  panel.shadowRoot.getElementById('cancel').listeners.click();
  assert.equal(panel._cards[0].config.name, undefined);
  await panel._openEditor();
  assert.equal(panel._editors[0].config.name, undefined);
});

test('unexpected panel failures use translated fallback text and keep version mismatch distinct', async () => {
  const panel = setup();
  panel.panel = { config: { panel_id: 'test', hubs: ['one'] } };
  const prototype = Object.getPrototypeOf(panel._cards[0]);
  const original = prototype.setConfig;
  try {
    prototype.setConfig = () => {
      throw new Error('English internal chunk failure');
    };
    for (const language of ['da', 'de', 'en-GB', 'en', 'es', 'fi', 'fr', 'hu', 'nb', 'nl', 'pt', 'sv']) {
      panel._t = (key) => `${language}: ${key}`;
      await panel._loadCards();
      assert.equal(
        panel.shadowRoot.querySelector('main').children[0].textContent,
        `${language}: wiser.panel.load_error`,
      );
    }
    prototype.setConfig = original;
    const api = prototype.constructor.panelApiVersion;
    prototype.constructor.panelApiVersion = 0;
    await panel._loadCards();
    assert.equal(panel.shadowRoot.querySelector('main').children[0].textContent, 'sv: wiser.panel.version_error');
    prototype.constructor.panelApiVersion = api;
  } finally {
    prototype.setConfig = original;
  }
});
