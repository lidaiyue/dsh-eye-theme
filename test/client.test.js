import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import vm from "node:vm";

const source = readFileSync(new URL("../lib/client.js", import.meta.url), "utf8");

function boot(localeId = "zh-CN") {
  const store = new Map();
  const storageListeners = new Set();
  const styles = [];
  const props = new Map();
  const root = {
    lang: "",
    dataset: {},
    style: {
      setProperty(name, value) { props.set(name, value); },
      removeProperty(name) { props.delete(name); },
      getPropertyValue(name) { return props.has(name) ? props.get(name) : ""; }
    }
  };
  const document = {
    documentElement: root,
    head: {
      appendChild(node) {
        node.isConnected = true;
        node.parentNode = document.head;
        styles.push(node);
      }
    },
    createElement() {
      return { dataset: {}, textContent: "", isConnected: false, parentNode: null, remove() { this.isConnected = false; this.parentNode = null; } };
    }
  };
  const overrideCalls = [];
  let activeLayer = null;
  let layerSeq = 0;
  const theme = {
    overrideTokens(plugin, tokens) {
      const id = ++layerSeq;
      activeLayer = id;
      overrideCalls.push({ plugin, tokens, id });
      return () => {
        if (activeLayer === id) activeLayer = null;
        overrideCalls.push({ removed: id });
      };
    }
  };
  const injections = [];
  let registered = null;
  const slots = {
    inject(name, fn) {
      injections.push(name);
      fn();
    },
    register(meta, component) {
      registered = { meta, component };
      return component;
    }
  };
  const locale = {
    getSnapshot() { return { id: localeId }; },
    subscribe() { return () => {}; }
  };
  const disposers = [];
  const ctx = {
    effect(register) {
      const dispose = register();
      if (typeof dispose === "function") disposers.push(dispose);
      return dispose;
    },
    get(name) {
      if (name === "slots") return slots;
      if (name === "theme") return theme;
      if (name === "locale") return locale;
      return undefined;
    }
  };
  const hookState = [];
  let hookCursor = 0;
  const React = {
    Fragment: Symbol.for("react.fragment"),
    useState(init) {
      const index = hookCursor++;
      if (hookState[index] === undefined) {
        hookState[index] = { value: typeof init === "function" ? init() : init };
      }
      const setState = (update) => {
        const prev = hookState[index].value;
        hookState[index].value = typeof update === "function" ? update(prev) : update;
      };
      return [hookState[index].value, setState];
    },
    useEffect(fn) {
      const index = hookCursor++;
      if (hookState[index] === undefined) hookState[index] = { dispose: fn() || null };
    },
    createElement(type, props, ...children) {
      return { type, props: props || {}, children };
    }
  };
  const window = {
    navigator: { language: "zh-CN" },
    localStorage: {
      getItem(key) { return store.has(key) ? store.get(key) : null; },
      setItem(key, value) { store.set(key, String(value)); },
      removeItem(key) { store.delete(key); }
    },
    addEventListener(type, fn) {
      if (type === "storage") storageListeners.add(fn);
    },
    removeEventListener(type, fn) {
      if (type === "storage") storageListeners.delete(fn);
    },
    dispatchStorage(key) {
      for (const fn of storageListeners) fn({ key, storageArea: window.localStorage });
    }
  };
  window.__ModuleLoader__ = {
    load({ factory }) {
      window.__exports = factory((id) => {
        if (id === "react") return React;
        throw new Error(`unexpected module ${id}`);
      });
    }
  };
  const sandbox = { window, document };
  vm.runInContext(source, vm.createContext(sandbox), { filename: "lib/client.js" });
  return {
    api: window.__exports,
    ctx,
    root,
    props,
    styles,
    overrideCalls,
    activeLayer: () => activeLayer,
    injections,
    registered: () => registered,
    disposers,
    storageListeners,
    store,
    render() {
      hookCursor = 0;
      return registered.component();
    }
  };
}

test("loads and registers the settings slot", () => {
  const env = boot();
  assert.equal(typeof env.api.apply, "function");
  assert.equal(env.api.name, "dsh-eye-theme-client");
  env.api.apply(env.ctx);
  assert.deepEqual(env.injections, ["settings.general.item"]);
  assert.equal(env.registered().meta.id, "eye-theme");
  assert.equal(typeof env.registered().component, "function");
});

test("default ink, 430, and snug paint tokens, attributes, and font fallbacks", () => {
  const env = boot();
  env.api.apply(env.ctx);
  assert.equal(env.overrideCalls.length, 1);
  const { plugin, tokens } = env.overrideCalls[0];
  assert.equal(plugin, "dsh-eye-theme");
  assert.equal(tokens["--dsw-alias-bg-base"].dark, "#232729");
  assert.equal(tokens["font-weight"].dark, "430");
  for (const [name, value] of Object.entries(tokens)) {
    assert.equal(typeof value.light, "string", name);
    assert.equal(typeof value.dark, "string", name);
  }
  assert.match(tokens["--dsw-font-markdown-base"].light, /var\(--dsh-content-font-delta, 0px\)/);
  assert.match(tokens["--dsw-font-markdown-base-italic"].dark, /var\(--dsh-content-font-delta, 0px\)/);
  assert.equal(env.root.dataset.dshEye, "ink");
  assert.equal(env.root.dataset.dshEyeWeight, "430");
  assert.equal(env.root.dataset.dshEyeLine, "snug");
  assert.equal(env.props.get("--dsh-eye-weight"), "430");
  assert.equal(env.props.get("--dsh-eye-line-delta"), "-4px");
  assert.match(env.props.get("--dsh-eye-session-selected"), /^#[0-9a-f]{6}$/);
  assert.equal(env.styles.length, 1);
  assert.equal(env.styles[0].dataset.plugin, "dsh-eye-theme");
});

test("changing only line height skips overrideTokens", () => {
  const env = boot();
  env.api.apply(env.ctx);
  const tree = env.render();
  const lineRow = tree.children[2];
  assert.equal(lineRow.props.value, "snug");
  lineRow.props.onChange("tight");
  assert.equal(env.overrideCalls.length, 1);
  assert.equal(env.root.dataset.dshEyeLine, "tight");
  assert.equal(env.props.get("--dsh-eye-line-delta"), "-6px");
  assert.equal(env.root.dataset.dshEye, "ink");
  const again = env.render();
  assert.equal(again.children[2].props.value, "tight");
});

test("stock clears attributes, custom properties, and the token layer", () => {
  const env = boot();
  env.api.apply(env.ctx);
  const tree = env.render();
  tree.children[1].props.onChange("stock");
  tree.children[2].props.onChange("stock");
  tree.children[0].props.onChange("stock");
  assert.equal(env.activeLayer(), null);
  assert.equal(env.root.dataset.dshEye, undefined);
  assert.equal(env.root.dataset.dshEyeWeight, undefined);
  assert.equal(env.root.dataset.dshEyeLine, undefined);
  assert.equal(env.props.get("--dsh-eye-session-selected"), undefined);
  assert.equal(env.props.get("--dsh-eye-weight"), undefined);
  assert.equal(env.props.get("--dsh-eye-line-delta"), undefined);
});

test("uppercase EN-US resolves to English", () => {
  const env = boot("EN-US");
  env.api.apply(env.ctx);
  assert.equal(env.registered().meta.label(), "Background, weight, and leading");
  const tree = env.render();
  assert.equal(tree.children[0].props.title, "Background, weight, and leading");
});

test("effect disposers remove style, tokens, attributes, and the storage listener", () => {
  const env = boot();
  env.api.apply(env.ctx);
  env.render();
  assert.equal(env.storageListeners.size, 1);
  assert.equal(env.styles[0].isConnected, true);
  assert.notEqual(env.activeLayer(), null);
  for (const dispose of env.disposers) dispose();
  assert.equal(env.styles[0].isConnected, false);
  assert.equal(env.activeLayer(), null);
  assert.equal(env.root.dataset.dshEye, undefined);
  assert.equal(env.root.dataset.dshEyeWeight, undefined);
  assert.equal(env.root.dataset.dshEyeLine, undefined);
  assert.equal(env.props.get("--dsh-eye-session-selected"), undefined);
  assert.equal(env.props.get("--dsh-eye-weight"), undefined);
  assert.equal(env.props.get("--dsh-eye-line-delta"), undefined);
  assert.equal(env.storageListeners.size, 0);
});

test("storage events sync line height without rebuilding tokens", () => {
  const env = boot();
  env.api.apply(env.ctx);
  env.render();
  env.store.set("dsh.eye-theme.line", "tight");
  const before = env.overrideCalls.length;
  for (const fn of env.storageListeners) fn({ key: "dsh.eye-theme.line" });
  assert.equal(env.overrideCalls.length, before);
  assert.equal(env.root.dataset.dshEyeLine, "tight");
  assert.equal(env.props.get("--dsh-eye-line-delta"), "-6px");
  const tree = env.render();
  assert.equal(tree.children[2].props.value, "tight");
});
