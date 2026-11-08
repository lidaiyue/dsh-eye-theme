// dsh-eye-theme — dark-mode eye-comfort palettes.
//
// The built-in dark canvas is #151517 with #f9fafb text (about 17.5:1) and a
// cool blue cast. Kept backgrounds are 松烟, 平灰, and an IDEA dark whose
// editor was measured at #191a1e. They stack through
// ctx.theme.overrideTokens,
// so 浅色 / 深色 / 跟随系统 stays as-is. Light values repeat the stock stylesheet
// so a light (or system-light) scheme does not change. Status colors are not
// overridden.

window.__ModuleLoader__.load({
  id: "dsh-eye-theme",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;

    let React = require("react");
    if (React === null || typeof React !== "object") throw new Error("dsh-eye-theme: react is unavailable");
    if (React.useState === undefined && React.default !== undefined && typeof React.default === "object") React = React.default;

    const PLUGIN = "dsh-eye-theme";
    const STORAGE_KEY = "dsh.eye-theme";
    const DEFAULT_ID = "ink";

    // Stock light values from design-platform.css. Inline overrides replace the
    // alias, so light mode must restate the original reference, not a dark hex.
    const LIGHT = {
      "--dsw-alias-bg-base": "var(--dsw-static-neutral-bluish-00)",
      "--dsw-alias-bg-document-preview": "var(--dsw-static-neutral-bluish-100)",
      "--dsw-specific-sidebar-fill": "var(--dsw-static-neutral-bluish-50)",
      "--dsw-alias-bg-layer-1": "var(--dsw-static-neutral-bluish-00)",
      "--dsw-alias-bg-layer-2": "var(--dsw-static-neutral-bluish-00)",
      "--dsw-alias-bg-layer-3": "var(--dsw-static-neutral-bluish-00)",
      "--dsw-alias-bg-module-platform": "var(--dsw-static-neutral-bluish-60)",
      "--dsw-alias-bg-multi-select": "var(--dsw-static-neutral-bluish-60)",
      "--dsw-alias-bg-overlay": "var(--dsw-static-neutral-bluish-150)",
      "--dsw-alias-markdown-code-block": "var(--dsw-static-neutral-bluish-50)",
      "--dsw-alias-markdown-code-block-banner": "var(--dsw-static-neutral-bluish-50)",
      "--dsw-alias-markdown-inline-code": "var(--dsw-static-neutral-50)",
      "--dsw-alias-markdown-citation": "var(--dsw-static-neutral-bluish-100)",
      "--dsw-alias-markdown-tag": "var(--dsw-static-neutral-bluish-75)",
      "--dsw-alias-markdown-placeholder": "var(--dsw-static-neutral-bluish-60)",
      "--dsw-alias-markdown-code-segment-selected": "var(--dsw-static-neutral-bluish-00)",
      "--dsw-alias-markdown-code-segment-unselected": "var(--dsw-static-neutral-bluish-75)",
      "--dsw-specific-sidebar-nav-item-active": "var(--dsw-static-neutral-bluish-100)",
      "--dsw-specific-sidebar-nav-item-hover": "var(--dsw-static-neutral-bluish-75)",
      "--dsw-specific-sidebar-nav-item-active-accent": "var(--dsw-static-deepseek-100)",
      "--dsw-specific-bubble": "var(--dsw-static-deepseek-50)",
      "--dsw-specific-bubble-highlight": "var(--dsw-static-deepseek-200)",
      "--dsw-specific-input-major": "var(--dsw-static-neutral-bluish-00)",
      "--dsw-specific-login-input": "var(--dsw-static-neutral-bluish-50)",
      "--dsw-specific-selector": "var(--dsw-static-neutral-bluish-60)",
      "--dsw-specific-tip": "var(--dsw-static-neutral-bluish-60)",
      "--dsw-alias-toast-bg": "var(--dsw-static-neutral-bluish-800)",
      "--dsw-alias-toast-label": "var(--dsw-static-neutral-bluish-00)",
      "--dsw-alias-interactive-bg-hover-solid": "var(--dsw-static-neutral-bluish-75)",
      "--dsw-alias-button-elevated-fill": "var(--dsw-static-neutral-bluish-00)",
      "--dsw-alias-button-floating-fill": "var(--dsw-static-neutral-bluish-00)",
      "--dsw-alias-button-ghost-active-fill": "var(--dsw-static-neutral-bluish-100)",
      "--dsw-alias-button-tool-bar-fill": "#54555780",
      "--dsw-alias-button-tool-bar-fill-invisible": "#1f1f1f5c",
      "--dsw-alias-scrollbar-bg-l1": "var(--dsw-static-neutral-200)",
      "--dsw-alias-scrollbar-bg-l2": "var(--dsw-static-neutral-200)",
      "--dsw-alias-scrollbar-hover-l1": "var(--dsw-static-neutral-300)",
      "--dsw-alias-scrollbar-hover-l2": "var(--dsw-static-neutral-300)",
      "--dsw-alias-switch-thumb": "var(--dsw-static-neutral-bluish-00)",
      "--dsw-alias-label-primary": "var(--dsw-static-neutral-bluish-1000)",
      "--dsw-alias-label-primary-bluish": "var(--dsw-static-blue-900)",
      "--dsw-alias-label-primary-dimmed": "var(--dsw-static-neutral-bluish-950)",
      "--dsw-alias-label-secondary": "var(--dsw-static-neutral-bluish-700)",
      "--dsw-alias-label-tertiary": "var(--dsw-static-neutral-bluish-600)",
      "--dsw-alias-label-caption": "var(--dsw-static-neutral-bluish-400)",
      "--dsw-alias-label-dimmed": "var(--dsw-static-neutral-bluish-200)",
      "--dsw-alias-label-document-preview": "var(--dsw-static-neutral-bluish-700)",
      "--dsw-alias-border-l1": "#0000000a",
      "--dsw-alias-border-l2": "#0000001a",
      "--dsw-alias-border-l2-darkmode-thin": "#0000001a",
      "--dsw-alias-border-l3": "#0000001f",
      "--dsw-alias-border-l4": "#00000029",
      "--dsw-alias-border-inverted": "#0000",
      "--dsw-alias-border-inverted2": "#0000",
      "--dsw-alias-interactive-bg-hover": "#2631480f",
      "--dsw-alias-interactive-bg-active": "#2631481a",
      "--dsw-alias-interactive-bg-hover-accent": "#26314824",
      "--dsw-alias-bg-skeleton": "#0000000a",
      "--dsw-menu-surface-fill": "#f8f9fa94",
      "--dsw-alias-menu-group-header-fill": "#f8f9faf0",
      "--dsw-alias-bg-mask-drop": "#ffffffb3",
      "--dsw-linear-gradient-think": "linear-gradient(180deg, #fff 20.19%, #fff0 100%)",
      "--dsw-linear-think-select": "linear-gradient(180deg, #f5f6f7 20.19%, #f5f6f700 100%)"
    };

    // Surface steps follow the stock ramp (canvas < sidebar < layers < nav).
    // Text stays at least 7:1 on the canvas and 4.5:1 on raised cards.
    const PALETTES = [
      {
        id: "ink",
        zh: "松烟",
        en: "Ink",
        blurbZh: "侧栏与会话同色，少一条黑带",
        blurbEn: "Sidebar matches the page, no dark strip",
        canvas: "#232729",
        sidebar: "#232729",
        code: "#1f2426",
        multi: "#282e30",
        raised1: "#2e3537",
        raised2: "#384042",
        raised3: "#424b4d",
        nav: "#48565a",
        overlay: "#4c5a5e",
        text: "#d6dcd9",
        textDim: "#c8cecb",
        text2: "#aeb7b3",
        text3: "#8a9792",
        caption: "#86938f"
      },
      {
        id: "flat",
        zh: "平灰",
        en: "Flat",
        blurbZh: "侧栏和会话几乎同色",
        blurbEn: "Sidebar and page nearly one tone",
        canvas: "#262c2e",
        sidebar: "#23292b",
        code: "#242a2c",
        multi: "#2c3234",
        raised1: "#32383a",
        raised2: "#3a4143",
        raised3: "#444c4e",
        nav: "#4a5254",
        overlay: "#50585a",
        text: "#e0e6e4",
        textDim: "#d0d6d3",
        text2: "#b4bdb9",
        text3: "#9aa6a2",
        caption: "#8e9a96"
      },
      {
        id: "idea",
        zh: "IDEA",
        en: "IDEA",
        blurbZh: "冷灰编辑区，接近 IDEA 暗色",
        blurbEn: "Cool gray editor, close to IDEA dark",
        canvas: "#191a1e",
        sidebar: "#191a1e",
        code: "#14161a",
        multi: "#22242a",
        raised1: "#26282e",
        raised2: "#2c2f36",
        raised3: "#34373f",
        nav: "#3c4048",
        overlay: "#444852",
        text: "#dfe1e5",
        textDim: "#c8ccd3",
        text2: "#a9adb6",
        text3: "#8e939c",
        caption: "#81868f"
      }
    ];

    const STOCK = {
      id: "stock",
      zh: "原色",
      en: "Default",
      blurbZh: "内置深色",
      blurbEn: "Built-in dark",
      canvas: "#151517",
      sidebar: "#1b1b1c",
      text: "#f9fafb"
    };

    const OPTIONS = [STOCK, ...PALETTES];
    const BY_ID = new Map(PALETTES.map((palette) => [palette.id, palette]));

    const COPY = {
      zh: {
        title: "护眼背景",
        desc: "松烟、平灰，以及接近 IDEA 的冷灰。浅色与状态色不变。"
      },
      en: {
        title: "Eye-comfort background",
        desc: "Ink, flat gray, and an IDEA-like cool gray. Light mode and status colors stay as they are."
      }
    };

    const CSS = [
      ".dsh-eye-row {",
      "  box-sizing: border-box;",
      "  display: flex;",
      "  justify-content: space-between;",
      "  align-items: center;",
      "  gap: 24px;",
      "  padding: 16px 0;",
      "  border-bottom: 0.5px solid var(--dsw-alias-border-l2);",
      "}",
      ".dsh-eye-copy { min-width: 0; }",
      ".dsh-eye-title {",
      "  color: var(--dsw-alias-label-primary);",
      "  font-size: 14px;",
      "  line-height: 20px;",
      "}",
      ".dsh-eye-desc {",
      "  margin: 4px 0 0;",
      "  color: var(--dsw-alias-label-secondary);",
      "  font-size: 12px;",
      "  line-height: 18px;",
      "}",
      ".dsh-eye-field {",
      "  position: relative;",
      "  flex: none;",
      "}",
      ".dsh-eye-field::after {",
      "  content: \"\";",
      "  position: absolute;",
      "  top: 11px;",
      "  right: 12px;",
      "  width: 7px;",
      "  height: 7px;",
      "  border-right: 1.5px solid var(--dsw-alias-label-tertiary);",
      "  border-bottom: 1.5px solid var(--dsw-alias-label-tertiary);",
      "  transform: rotate(45deg);",
      "  pointer-events: none;",
      "}",
      ".dsh-eye-select {",
      "  box-sizing: border-box;",
      "  width: auto;",
      "  height: 32px;",
      "  margin: 0;",
      "  padding: 0 28px 0 12px;",
      "  border: 0.5px solid var(--dsw-alias-border-l4);",
      "  border-radius: 10px;",
      "  background: var(--dsw-alias-bg-layer-1);",
      "  color: var(--dsw-alias-label-primary);",
      "  font: inherit;",
      "  font-size: 14px;",
      "  cursor: pointer;",
      "  appearance: none;",
      "  -webkit-appearance: none;",
      "}",
      ".dsh-eye-select:hover {",
      "  border-color: var(--dsw-alias-border-l2);",
      "}",
      ".dsh-eye-select:focus-visible {",
      "  outline: 2px solid var(--dsw-alias-brand-primary, currentColor);",
      "  outline-offset: 2px;",
      "}",
      "html[data-dsh-eye] body[data-ds-dark-theme] [data-slot='sidebar'] [aria-selected='true'] {",
      "  background: var(--dsh-eye-session-selected) !important;",
      "}"
    ].join("\n");

    function tint(hex, alpha) {
      return hex + alpha;
    }

    function mix(hex, target, amount) {
      const channel = (value, index) => parseInt(value.slice(index, index + 2), 16);
      const blended = [1, 3, 5].map((index) => Math.round(channel(hex, index) + (channel(target, index) - channel(hex, index)) * amount));
      return `#${blended.map((value) => value.toString(16).padStart(2, "0")).join("")}`;
    }

    // Selected rows share the 8% hover wash and disappear on 松烟. A small lift
    // is enough; a mark or a heavy chip reads as too strong. The fill is a
    // dark mix, so the rule above only matches body[data-ds-dark-theme].
    function sessionChrome(palette) {
      return { fill: mix(palette.sidebar, palette.text, 0.1) };
    }

    // Map one palette onto the alias tokens the shell actually paints.
    function tokensFor(palette) {
      const ink = palette.text;
      const dark = {
        "--dsw-alias-bg-base": palette.canvas,
        "--dsw-alias-bg-document-preview": palette.canvas,
        "--dsw-specific-sidebar-fill": palette.sidebar,
        "--dsw-alias-bg-layer-1": palette.raised1,
        "--dsw-alias-bg-layer-2": palette.raised2,
        "--dsw-alias-bg-layer-3": palette.raised3,
        "--dsw-alias-bg-module-platform": palette.raised3,
        "--dsw-alias-bg-multi-select": palette.multi,
        "--dsw-alias-bg-overlay": palette.overlay,
        "--dsw-alias-markdown-code-block": palette.code,
        "--dsw-alias-markdown-code-block-banner": palette.raised1,
        "--dsw-alias-markdown-inline-code": palette.multi,
        "--dsw-alias-markdown-citation": palette.raised3,
        "--dsw-alias-markdown-tag": palette.raised2,
        "--dsw-alias-markdown-placeholder": palette.raised2,
        "--dsw-alias-markdown-code-segment-selected": palette.raised3,
        "--dsw-alias-markdown-code-segment-unselected": palette.code,
        "--dsw-specific-sidebar-nav-item-active": palette.nav,
        "--dsw-specific-sidebar-nav-item-hover": palette.raised2,
        "--dsw-specific-sidebar-nav-item-active-accent": palette.raised3,
        "--dsw-specific-bubble": palette.raised2,
        "--dsw-specific-bubble-highlight": palette.nav,
        "--dsw-specific-input-major": palette.raised2,
        "--dsw-specific-login-input": palette.sidebar,
        "--dsw-specific-selector": palette.raised3,
        "--dsw-specific-tip": palette.raised3,
        "--dsw-alias-toast-bg": palette.nav,
        "--dsw-alias-toast-label": palette.text,
        "--dsw-alias-interactive-bg-hover-solid": palette.raised3,
        "--dsw-alias-button-elevated-fill": palette.nav,
        "--dsw-alias-button-floating-fill": palette.raised2,
        "--dsw-alias-button-ghost-active-fill": palette.nav,
        "--dsw-alias-button-tool-bar-fill": tint(palette.nav, "80"),
        "--dsw-alias-button-tool-bar-fill-invisible": tint(palette.canvas, "5c"),
        "--dsw-alias-scrollbar-bg-l1": palette.raised3,
        "--dsw-alias-scrollbar-bg-l2": palette.nav,
        "--dsw-alias-scrollbar-hover-l1": palette.nav,
        "--dsw-alias-scrollbar-hover-l2": palette.overlay,
        "--dsw-alias-switch-thumb": palette.text3,
        "--dsw-alias-label-primary": palette.text,
        "--dsw-alias-label-primary-bluish": palette.text,
        "--dsw-alias-label-primary-dimmed": palette.textDim,
        "--dsw-alias-label-secondary": palette.text2,
        "--dsw-alias-label-tertiary": palette.text3,
        "--dsw-alias-label-caption": palette.caption,
        "--dsw-alias-label-dimmed": palette.caption,
        "--dsw-alias-label-document-preview": palette.text2,
        "--dsw-alias-border-l1": tint(ink, "0f"),
        "--dsw-alias-border-l2": tint(ink, "1f"),
        "--dsw-alias-border-l2-darkmode-thin": tint(ink, "0f"),
        "--dsw-alias-border-l3": tint(ink, "29"),
        "--dsw-alias-border-l4": tint(ink, "33"),
        "--dsw-alias-border-inverted": tint(ink, "0f"),
        "--dsw-alias-border-inverted2": tint(ink, "14"),
        "--dsw-alias-interactive-bg-hover": tint(ink, "14"),
        "--dsw-alias-interactive-bg-active": tint(ink, "24"),
        "--dsw-alias-interactive-bg-hover-accent": tint(ink, "3d"),
        "--dsw-alias-bg-skeleton": tint(ink, "14"),
        "--dsw-menu-surface-fill": tint(palette.nav, "73"),
        "--dsw-alias-menu-group-header-fill": tint(palette.raised1, "f0"),
        "--dsw-alias-bg-mask-drop": tint(palette.canvas, "b3"),
        "--dsw-linear-gradient-think": `linear-gradient(180deg, ${palette.canvas} 20.19%, ${palette.canvas}00 100%)`,
        "--dsw-linear-think-select": `linear-gradient(180deg, ${palette.raised1} 20.19%, ${palette.raised1}00 100%)`
      };
      const tokens = {};
      for (const name of Object.keys(LIGHT)) {
        if (typeof dark[name] !== "string") throw new Error(`dsh-eye-theme: missing dark token ${name}`);
        tokens[name] = { light: LIGHT[name], dark: dark[name] };
      }
      return tokens;
    }

    let lang = "zh";
    const langListeners = new Set();
    function setLang(next) {
      if (next !== "en" && next !== "zh") next = "zh";
      if (next === lang) return;
      lang = next;
      langListeners.forEach((fn) => { try { fn(); } catch {} });
    }
    function useLang() {
      const [, bump] = React.useState(0);
      React.useEffect(() => {
        const fn = () => bump((n) => n + 1);
        langListeners.add(fn);
        return () => langListeners.delete(fn);
      }, []);
      return lang;
    }
    function isZh() {
      const id = (document.documentElement.lang || window.navigator.language || "").toLowerCase();
      return id === "" || id.startsWith("zh");
    }
    function langFrom(ctx) {
      try {
        const loc = ctx.get("locale");
        const snap = loc && typeof loc.getSnapshot === "function" ? loc.getSnapshot() : undefined;
        const id = snap && (snap.id || snap.locale || snap.language);
        if (typeof id === "string" && id.indexOf("en") === 0) return "en";
        if (typeof id === "string" && id.indexOf("zh") === 0) return "zh";
      } catch {}
      return isZh() ? "zh" : "en";
    }

    function readId() {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === "stock" || BY_ID.has(stored)) return stored;
      } catch { /* private mode keeps the session default */ }
      return DEFAULT_ID;
    }

    function writeId(id) {
      try { window.localStorage.setItem(STORAGE_KEY, id); } catch { /* ignore quota / private mode */ }
    }

    function apply(ctx) {
      const slots = ctx.get("slots");
      const theme = ctx.get("theme");
      if (slots === undefined || theme === undefined || typeof theme.overrideTokens !== "function") return;
      setLang(langFrom(ctx));
      try {
        const loc = ctx.get("locale");
        if (loc && typeof loc.subscribe === "function") ctx.effect(() => loc.subscribe(() => setLang(langFrom(ctx))));
      } catch {}

      if (typeof document !== "undefined") {
        const style = document.createElement("style");
        style.dataset.plugin = PLUGIN;
        style.textContent = CSS;
        document.head.appendChild(style);
        ctx.effect(() => () => {
          if (style.isConnected) style.remove();
        });
      }

      // Latest overrideTokens call wins for this source. The previous disposer
      // becomes a no-op, so only the current layer needs to be removed.
      let removeLayer = () => {};
      const root = document.documentElement;
      const paintSession = (palette) => {
        if (palette === undefined) {
          delete root.dataset.dshEye;
          root.style.removeProperty("--dsh-eye-session-selected");
          return;
        }
        root.dataset.dshEye = palette.id;
        root.style.setProperty("--dsh-eye-session-selected", sessionChrome(palette).fill);
      };
      const applyPalette = (id) => {
        const palette = BY_ID.get(id);
        paintSession(palette);
        if (palette === undefined) {
          removeLayer();
          removeLayer = () => {};
          return;
        }
        // Retire the previous layer first: overrideTokens stacks per source, so
        // swapping palettes without removing would pile one layer on the last.
        removeLayer();
        removeLayer = theme.overrideTokens(PLUGIN, tokensFor(palette));
      };
      applyPalette(readId());
      ctx.effect(() => () => {
        removeLayer();
        paintSession(undefined);
      });

      function EyeThemeRow() {
        const [id, setId] = React.useState(readId);
        const active = useLang();
        const zh = active !== "en";
        const copy = zh ? COPY.zh : COPY.en;
        return React.createElement("div", { className: "dsh-eye-row" },
          React.createElement("div", { className: "dsh-eye-copy" },
            React.createElement("div", { className: "dsh-eye-title" }, copy.title),
            React.createElement("p", { className: "dsh-eye-desc" }, copy.desc)
          ),
          React.createElement("div", { className: "dsh-eye-field" },
            React.createElement("select", {
              className: "dsh-eye-select",
              "aria-label": copy.title,
              title: copy.desc,
              value: id,
              onChange: (event) => {
                const next = event.target.value;
                writeId(next);
                applyPalette(next);
                setId(next);
              }
            }, OPTIONS.map((option) => React.createElement("option", {
              key: option.id,
              value: option.id
            }, zh ? option.zh : option.en)))
          )
        );
      }

      slots.inject("settings.general.item", () => slots.register(
        { name: "settings.general.item", id: "eye-theme", order: 12, label: () => (lang === "en" ? COPY.en.title : COPY.zh.title) },
        EyeThemeRow
      ));
    }

    exports.apply = apply;
    exports.inject = ["slots", "theme"];
    exports.name = "dsh-eye-theme-client";
    return module.exports;
  }
});
