import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import vm from "node:vm";

import * as serverEntry from "../lib/index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const clientSource = await readFile(join(__dirname, "..", "lib", "client.js"), "utf8");

function loadClientModule({ withWindow = true, throwOnSetItem = false } = {}) {
  const storage = new Map();
  const styles = [];
  const rootStyle = new Map();
  const rootDataset = {};
  const listeners = new Map();
  const stateValues = [];
  const effectCleanups = [];
  let stateCursor = 0;

  const mockDocument = {
    documentElement: {
      lang: "zh-CN",
      dataset: rootDataset,
      style: {
        setProperty(k, v) { rootStyle.set(k, v); },
        removeProperty(k) { rootStyle.delete(k); },
      },
    },
    head: {
      appendChild(node) {
        node.isConnected = true;
        styles.push(node);
      },
    },
    createElement(tag) {
      return {
        tagName: tag.toUpperCase(),
        dataset: {},
        textContent: "",
        isConnected: false,
        remove() { this.isConnected = false; },
      };
    },
  };

  let loadedExports = null;
  const mockWindow = {
    navigator: { language: "zh-CN" },
    localStorage: {
      getItem: (k) => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => {
        if (throwOnSetItem) throw new Error("storage blocked");
        storage.set(k, String(v));
      },
    },
    addEventListener(type, fn) {
      if (!listeners.has(type)) listeners.set(type, new Set());
      listeners.get(type).add(fn);
    },
    removeEventListener(type, fn) {
      listeners.get(type)?.delete(fn);
    },
    __ModuleLoader__: {
      load({ factory }) {
        loadedExports = factory((id) => {
          if (id === "react") {
            return {
              Fragment: Symbol("Fragment"),
              createElement: (type, props, ...children) => ({ type, props, children }),
              useState: (init) => {
                const idx = stateCursor;
                stateCursor += 1;
                if (!(idx in stateValues)) stateValues[idx] = typeof init === "function" ? init() : init;
                const setter = (next) => {
                  stateValues[idx] = typeof next === "function" ? next(stateValues[idx]) : next;
                };
                return [stateValues[idx], setter];
              },
              useEffect: (fn) => {
                const cleanup = fn();
                if (typeof cleanup === "function") effectCleanups.push(cleanup);
              },
              useRef: (init) => ({ current: init }),
            };
          }
          throw new Error("unexpected require: " + id);
        });
      },
    },
  };

  const sandbox = {
    window: mockWindow,
    document: mockDocument,
    console,
    Object,
    Array,
    Map,
    Set,
    String,
    Number,
    Math,
    Error,
    parseInt,
  };
  vm.runInNewContext(clientSource, sandbox);

  if (!withWindow) {
    sandbox.window = undefined;
  }

  return {
    exports: loadedExports,
    storage,
    styles,
    rootStyle,
    rootDataset,
    listeners,
    sandbox,
    resetRenderCursor: () => { stateCursor = 0; },
    cleanupEffects: () => {
      while (effectCleanups.length) effectCleanups.pop()();
    },
  };
}

test("lib/index.js exports name = 'dsh-eye-theme' and apply()", () => {
  assert.equal(serverEntry.name, "dsh-eye-theme");
  assert.equal(typeof serverEntry.apply, "function");
});

test("palette and weight token validation rejects unknown weight ids", () => {
  const { exports } = loadClientModule();
  const { PALETTES, WEIGHT_IDS, tokensFor, weightTokens, resolveId } = exports._internal;

  for (const palette of PALETTES) {
    const tokens = tokensFor(palette);
    assert.ok(Object.keys(tokens).length > 10);
    for (const entry of Object.values(tokens)) {
      assert.equal(typeof entry.light, "string");
      assert.equal(typeof entry.dark, "string");
    }
  }

  assert.deepEqual(Object.keys(weightTokens("stock")), []);
  assert.deepEqual(Object.keys(weightTokens("999")), []);
  assert.deepEqual(Object.keys(weightTokens("bold")), []);
  assert.deepEqual(Object.keys(weightTokens(null)), []);
  assert.equal(WEIGHT_IDS.has("500"), true);
  assert.equal(weightTokens("500")["font-weight"].dark, "500");
  assert.equal(weightTokens("600")["--dsw-font-s-14"].light.startsWith("600 "), true);

  assert.equal(resolveId("dusk"), "night");
  assert.equal(resolveId("ink"), "ink");
  assert.equal(resolveId("invalid"), undefined);
});

test("isZh() does not throw when window is undefined", () => {
  const { exports } = loadClientModule({ withWindow: false });
  assert.equal(exports._internal.isZh(), true);
});

test("apply(ctx) disposes slots, theme layer, root attributes, and supports late-mounted locale", () => {
  const { exports, storage, listeners, styles, rootDataset, rootStyle } = loadClientModule();
  const effects = [];
  let slotDisposed = false;
  let layerDisposedCount = 0;
  let overrideCalls = 0;
  let registeredLabel = null;
  const lateInjectors = [];

  const ctx = {
    get(key) {
      if (key === "slots") {
        return {
          inject(_name, factory) {
            factory();
            return () => { slotDisposed = true; };
          },
          register(meta) {
            registeredLabel = meta.label;
            return () => {};
          },
        };
      }
      if (key === "theme") {
        return {
          overrideTokens() {
            overrideCalls += 1;
            return () => { layerDisposedCount += 1; };
          },
        };
      }
      return undefined;
    },
    effect(fn) {
      const cleanup = fn();
      if (typeof cleanup === "function") effects.push(cleanup);
    },
    inject(deps, cb) {
      lateInjectors.push({ deps, cb });
    },
  };

  exports.apply(ctx);
  assert.equal(overrideCalls, 1);
  assert.equal(styles.length, 1);
  assert.equal(styles[0].isConnected, true);
  assert.equal(rootDataset.dshEye, "ink");
  assert.equal(rootDataset.dshEyeWeight, "500");
  assert.equal(rootDataset.dshEyeLine, "snug");
  assert.equal(registeredLabel(), "背景");

  // Simulate late-mounted locale switching to English
  let locListener = null;
  let locUnsubbed = false;
  const locCtx = {
    get: (k) => (k === "locale" ? {
      getSnapshot: () => ({ id: "en-US" }),
      subscribe: (fn) => { locListener = fn; return () => { locUnsubbed = true; }; },
    } : undefined),
    effect: (fn) => {
      const cleanup = fn();
      if (typeof cleanup === "function") effects.push(cleanup);
    },
  };
  assert.equal(lateInjectors.length, 1);
  assert.deepEqual(Array.from(lateInjectors[0].deps), ["locale"]);
  lateInjectors[0].cb(locCtx);
  assert.equal(registeredLabel(), "Background");
  assert.equal(typeof locListener, "function");

  // Switching palette via storage keeps token layer non-empty -> should NOT invoke removeLayer() before overrideTokens
  storage.set("dsh.eye-theme", "night");
  for (const fn of listeners.get("storage") || []) fn({ key: "dsh.eye-theme" });
  assert.equal(overrideCalls, 2);
  assert.equal(layerDisposedCount, 0);
  assert.equal(rootDataset.dshEye, "night");

  // Switching both palette and weight to stock empties tokens -> MUST call removeLayer()
  storage.set("dsh.eye-theme", "stock");
  storage.set("dsh.eye-theme.weight", "stock");
  for (const fn of listeners.get("storage") || []) fn({ key: "dsh.eye-theme" });
  assert.equal(overrideCalls, 2);
  assert.equal(layerDisposedCount, 1);
  assert.equal(rootDataset.dshEye, undefined);
  assert.equal(rootDataset.dshEyeWeight, undefined);

  // Restore non-empty palette before testing teardown cleanup
  storage.set("dsh.eye-theme", "ink");
  for (const fn of listeners.get("storage") || []) fn({ key: "dsh.eye-theme" });
  assert.equal(overrideCalls, 3);

  // Dispose plugin: slots, layer, styles, locale subscription, and root attributes must clean up
  for (const cleanup of effects) cleanup();
  assert.equal(slotDisposed, true);
  assert.equal(layerDisposedCount, 2);
  assert.equal(locUnsubbed, true);
  assert.equal(styles[0].isConnected, false);
  assert.equal(rootDataset.dshEye, undefined);
  assert.equal(rootDataset.dshEyeWeight, undefined);
  assert.equal(rootDataset.dshEyeLine, undefined);
  assert.equal(rootStyle.size, 0);
});

test("non-function overrideTokens return resets removeLayer to no-op and disposed onChange skips localStorage", () => {
  const { exports, storage } = loadClientModule();
  const effects = [];
  let registeredComponent = null;
  let callIndex = 0;
  let firstDisposerCalls = 0;

  const ctx = {
    get(key) {
      if (key === "slots") {
        return {
          inject(_name, factory) { return factory(); },
          register(_meta, comp) { registeredComponent = comp; return () => {}; },
        };
      }
      if (key === "theme") {
        return {
          overrideTokens() {
            callIndex += 1;
            if (callIndex === 1) return () => { firstDisposerCalls += 1; };
            return undefined;
          },
        };
      }
      return undefined;
    },
    effect(fn) {
      const cleanup = fn();
      if (typeof cleanup === "function") effects.push(cleanup);
    },
  };

  exports.apply(ctx);
  assert.equal(callIndex, 1);

  const tree = registeredComponent();
  const [paletteTiles, weightRow, lineRow] = tree.children;

  // Second overrideTokens call returns undefined -> must clear old removeLayer
  paletteTiles.props.onChange("night");
  assert.equal(callIndex, 2);
  assert.equal(firstDisposerCalls, 0);
  assert.equal(storage.get("dsh.eye-theme"), "night");

  // Dispose plugin -> stale first disposer MUST NOT be called
  for (const cleanup of effects) cleanup();
  assert.equal(firstDisposerCalls, 0);

  // Calling onChange after dispose must early-return without writing localStorage
  paletteTiles.props.onChange("stock");
  weightRow.props.onChange("600");
  lineRow.props.onChange("tight");
  assert.equal(storage.get("dsh.eye-theme"), "night");
  assert.equal(storage.get("dsh.eye-theme.weight"), undefined);
  assert.equal(storage.get("dsh.eye-theme.line"), undefined);
});

test("settings listeners keep in-memory applied values when localStorage.setItem throws", () => {
  const { exports, storage, listeners, rootDataset, resetRenderCursor, cleanupEffects } = loadClientModule({ throwOnSetItem: true });
  const effects = [];
  let registeredComponent = null;

  const ctx = {
    get(key) {
      if (key === "slots") {
        return {
          inject(_name, factory) { return factory(); },
          register(_meta, comp) { registeredComponent = comp; return () => {}; },
        };
      }
      if (key === "theme") {
        return { overrideTokens: () => () => {} };
      }
      return undefined;
    },
    effect(fn) {
      const cleanup = fn();
      if (typeof cleanup === "function") effects.push(cleanup);
    },
  };

  exports.apply(ctx);

  const render = () => {
    resetRenderCursor();
    return registeredComponent();
  };

  const tree1 = render();
  const [palette1, weight1, line1] = tree1.children;
  palette1.props.onChange("night");
  weight1.props.onChange("600");
  line1.props.onChange("tight");

  assert.equal(storage.get("dsh.eye-theme"), undefined);
  assert.equal(rootDataset.dshEye, "night");
  assert.equal(rootDataset.dshEyeWeight, "600");
  assert.equal(rootDataset.dshEyeLine, "tight");

  const tree2 = render();
  assert.equal(tree2.children[0].props.value, "night");
  assert.equal(tree2.children[1].props.value, "600");
  assert.equal(tree2.children[2].props.value, "tight");

  // External storage event still syncs from localStorage into applied* and UI state
  storage.set("dsh.eye-theme", "stock");
  for (const fn of listeners.get("storage") || []) fn({ key: "dsh.eye-theme" });
  assert.equal(rootDataset.dshEye, undefined);
  const tree3 = render();
  assert.equal(tree3.children[0].props.value, "stock");

  cleanupEffects();
  for (const cleanup of effects) cleanup();
});

test("palette WCAG contrast ratios match documented ranges", () => {
  const { exports } = loadClientModule();
  const luminance = (hex) => {
    const [r, g, b] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a, b) => {
    const la = luminance(a);
    const lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  };
  for (const p of exports._internal.PALETTES) {
    assert.equal(p.canvas, p.sidebar);
    assert.ok(ratio(p.text, p.canvas) >= 9.4);
    assert.ok(ratio(p.textDim, p.canvas) >= 9.4);
    assert.ok(ratio(p.text, p.overlay) >= 5.1);
    assert.ok(ratio(p.textDim, p.overlay) < 4.5);
    assert.ok(ratio(p.text2, p.raised2) >= 5.16);
    assert.ok(ratio(p.text2, p.raised3) < 4.5);
    assert.ok(ratio(p.text3, p.canvas) >= 4.72);
    assert.ok(ratio(p.text3, p.raised1) < 4.5);
    assert.ok(ratio(p.caption, p.raised1) < 4.5);
  }
});
