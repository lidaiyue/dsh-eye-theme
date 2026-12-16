// dsh-eye-theme — dark-mode eye-comfort palettes, interface font weight, and
// chat leading.
//
// The built-in dark canvas is #151517 with #f9fafb text (about 17.5:1) and a
// cool blue cast. Backgrounds are 松烟 (ink) and 夜航 (night, the terminal's
// sRGB blue-gray). They stack
// through ctx.theme.overrideTokens,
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
    const WEIGHT_KEY = "dsh.eye-theme.weight";
    const LINE_KEY = "dsh.eye-theme.line";
    const DEFAULT_ID = "ink";
    const DEFAULT_WEIGHT = "430";
    const DEFAULT_LINE = "snug";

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
        id: "night",
        zh: "夜航",
        en: "Night",
        blurbZh: "终端 Clear Dark 的蓝灰底",
        blurbEn: "Blue-gray of the terminal Clear Dark profile",
        // Terminal "Clear Dark" is generic RGB (0.0984, 0.1139, 0.1526).
        // CSS is sRGB, so the canvas is #212734. A picker on this P3 panel
        // reads the same color as #222734; that display value is not the stylesheet hex.
        canvas: "#212734",
        sidebar: "#212734",
        code: "#1d2431",
        multi: "#262e3b",
        raised1: "#2c3542",
        raised2: "#36404d",
        raised3: "#404b58",
        nav: "#465665",
        overlay: "#4a5a69",
        text: "#d6dce3",
        textDim: "#c8ced5",
        text2: "#aeb7bd",
        text3: "#8a979c",
        caption: "#869399"
      },
      {
        id: "sakura",
        zh: "落樱",
        en: "Sakura",
        scheme: "light",
        blurbZh: "淡粉樱花底，柔和高级",
        blurbEn: "Soft sakura blush canvas",
        canvas: "#fefbfc",
        sidebar: "#fefbfc",
        code: "#fbf5f7",
        multi: "#faf3f5",
        raised1: "#fbf4f6",
        raised2: "#f7eef1",
        raised3: "#f2e7eb",
        nav: "#ede0e4",
        overlay: "#fcf7f9",
        text: "#453138",
        textDim: "#523c44",
        text2: "#6e535c",
        text3: "#8a6c76",
        caption: "#947680"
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

    // Codex runs its whole chrome at 430 (--font-weight-normal), not the 400 the
    // shipped sheet implies, so the pick lands on the body as an inherited
    // `font-weight` and every unset element follows. Two gaps survive that:
    //
    // 1. `font:` shorthands restate their weight -- a shorthand without one
    //    resets to normal, so the composites listed here have to carry the
    //    number or the text they paint drops back to 400.
    // 2. Native form controls take font-weight from the UA sheet rather than
    //    inheriting, which is why plain `button` text would stay thin; the
    //    coverage sheet below hands it back to inheritance at element
    //    specificity, so component rules that mean a weight still win.
    //
    // 500/600/700 ranks are never rewritten, so emphasis keeps its contrast.
    // Code-family tokens are left alone -- SF Mono and friends are not variable,
    // so 430 snaps up to their Medium face and thickens code.
    const SANS_SHAPES = {
      "--dsw-font-markdown-base": ["", "var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta, 0px)) var(--dsw-font-family)"],
      "--dsw-font-markdown-base-italic": ["italic ", "var(--dsh-content-font-size,14px) / calc(24px + var(--dsh-content-font-delta, 0px)) var(--dsw-font-family)"],
      "--dsw-font-markdown-table": ["", "var(--dsh-content-font-size-secondary,13px)/calc(22px + var(--dsh-content-font-delta-secondary,0px)) var(--dsw-font-family)"],
      "--dsw-font-markdown-small": ["", "12px/20px var(--dsw-font-family)"],
      "--dsw-font-markdown-small-italic": ["italic ", "12px/20px var(--dsw-font-family)"],
      "--dsw-font-base-16": ["", "16px/24px var(--dsw-font-family)"],
      "--dsw-font-s-14": ["", "14px/22px var(--dsw-font-family)"],
      "--dsw-font-xs-13": ["", "13px/20px var(--dsw-font-family)"],
      "--dsw-font-xxs-12": ["", "12px/18px var(--dsw-font-family)"],
      "--dsw-font-xxxs-11": ["", "11px/14px var(--dsw-font-family)"]
    };

    const WEIGHTS = [
      { id: "stock", zh: "默认 400", en: "Default 400" },
      { id: "430", zh: "430", en: "430" },
      { id: "450", zh: "450", en: "450" },
      { id: "500", zh: "500", en: "500" }
    ];
    const WEIGHT_IDS = new Set(WEIGHTS.map((weight) => weight.id));

    // Chat leading. The stock sheet paints body text at 14/24 (1.71) and user
    // bubbles at 14/22. Only the line box shrinks: font sizes, icon sizes and
    // the row heights that also ride --dsh-content-font-delta stay untouched,
    // so the pick is a reading-density choice, not a zoom. Steps are 4 and 6px
    // because a 2px trim is invisible at 14px; secondary surfaces take half the
    // step so they never collapse.
    const LINES = [
      { id: "stock", zh: "默认", en: "Default", delta: 0 },
      { id: "snug", zh: "紧凑", en: "Snug", delta: -4 },
      { id: "tight", zh: "更紧凑", en: "Tighter", delta: -6 }
    ];
    const LINE_BY_ID = new Map(LINES.map((line) => [line.id, line]));

    const COPY = {
      zh: {
        title: "背景",
        weightTitle: "界面字重",
        weightDesc: "整界面生效，标题与粗体保持原档。",
        lineTitle: "聊天行高",
        lineDesc: "收紧行距与段间距，字号与图标不变。"
      },
      en: {
        title: "Background",
        weightTitle: "Interface font weight",
        weightDesc: "Applies to the whole interface; headings and bold keep their ranks.",
        lineTitle: "Chat leading",
        lineDesc: "Tightens line and paragraph spacing; font sizes and icons stay the same."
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
      ".dsh-eye-swatch-select {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  gap: 8px;",
      "}",
      ".dsh-eye-swatch-menu {",
      "  box-sizing: border-box;",
      "  position: absolute;",
      "  top: calc(100% + 4px);",
      "  right: 0;",
      "  z-index: 20;",
      "  min-width: 100%;",
      "  width: max-content;",
      "  padding: 0;",
      "  overflow: hidden;",
      "  border: 0.5px solid var(--dsw-alias-border-l4);",
      "  border-radius: 10px;",
      "  background: var(--dsw-alias-bg-layer-1);",
      "  box-shadow: 0 8px 24px rgba(0,0,0,.12);",
      "}",
      ".dsh-eye-swatch-option {",
      "  display: flex;",
      "  align-items: center;",
      "  gap: 8px;",
      "  width: 100%;",
      "  height: 36px;",
      "  margin: 0;",
      "  padding: 0 12px;",
      "  border: 0;",
      "  border-radius: 0;",
      "  font: inherit;",
      "  font-size: 14px;",
      "  line-height: 20px;",
      "  text-align: left;",
      "  cursor: pointer;",
      "}",
      ".dsh-eye-swatch-option:hover {",
      "  box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 32%, transparent);",
      "}",
      ".dsh-eye-swatch-option[aria-selected=true] {",
      "  box-shadow: inset 0 0 0 1.5px color-mix(in srgb, currentColor 60%, transparent);",
      "}",
      ".dsh-eye-swatch-option:focus-visible {",
      "  outline: 2px solid currentColor;",
      "  outline-offset: -2px;",
      "}",
      ".dsh-eye-swatch-rail {",
      "  flex: none;",
      "  width: 6px;",
      "  align-self: stretch;",
      "  margin: 0 0 0 -12px;",
      "  background: var(--dsh-eye-rail);",
      "}",
      ".dsh-eye-swatch-mark {",
      "  flex: none;",
      "  width: 12px;",
      "  height: 12px;",
      "  margin-left: auto;",
      "}",
      "html[data-dsh-eye] body[data-ds-dark-theme] [data-slot='sidebar'] [aria-selected='true'] {",
      "  background: var(--dsh-eye-session-selected) !important;",
      "}",
      // Form controls read font-weight from the UA sheet instead of inheriting.
      // `:where()` keeps this rule at zero specificity, so it still beats the UA
      // declaration (author origin wins over UA whatever the specificity) while
      // any component class that names a weight -- a 500 button label, a 600
      // heading -- keeps winning over it.
      ":where(html[data-dsh-eye-weight]) :where(input, button, select, textarea) {",
      "  font-weight: inherit;",
      "}",
      // A few module sheets pin `font-weight: 400` on their own class, so
      // inheritance never reaches them. The build hash in front of each name
      // changes between releases; the `_title` / `_desc` / `_navCell` /
      // `_navLabel` / `_badgedNameText` / `_triggerEffort` suffix is the stable
      // part. Only these label-ish roles are swept -- anything the components
      // set to 500 or above is a deliberate rank and keeps it.
      "html[data-dsh-eye-weight] [data-slot='settings.general.item'] [class*='_title'],",
      "html[data-dsh-eye-weight] [data-slot='settings.general.item'] [class*='_desc'],",
      "html[data-dsh-eye-weight] [data-slot='settings.section'] [class*='_title'],",
      "html[data-dsh-eye-weight] [data-slot='settings.section'] [class*='_desc'],",
      "html[data-dsh-eye-weight] [class*='_badgedNameText'],",
      "html[data-dsh-eye-weight] [class*='_triggerEffort'],",
      "html[data-dsh-eye-weight] [class*='_navCell'],",
      "html[data-dsh-eye-weight] [class*='_navLabel'] {",
      "  font-weight: var(--dsh-eye-weight, inherit);",
      "}",
      // Chat leading. The shell's own deltas also size rows, icons, and paddings
      // (28px + delta, 15px + delta, ...), so redefining them would shrink the
      // chrome, not just the text. The markdown shorthand tokens and the user
      // bubble are the only line boxes restated here, and each keeps its stock
      // size while adding the eye delta to the leading. The `font-weight` comes
      // from the weight pick so both settings compose; `400` / `600` / `500`
      // stay as written when the weight row does not own the rank.
      // These declarations sit on the chat column itself, so they shadow the
      // body-level tokens the weight row writes.
      "html[data-dsh-eye-line] [data-chat-flow] {",
      "  --dsh-eye-prose-line: calc(24px + var(--dsh-content-font-delta, 0px) + var(--dsh-eye-line-delta, 0px));",
      "  --dsh-eye-table-line: calc(22px + var(--dsh-content-font-delta-secondary, 0px) + var(--dsh-eye-line-delta, 0px) / 2);",
      "  --dsh-eye-small-line: calc(20px + var(--dsh-eye-line-delta, 0px) / 2);",
      "  --dsw-font-markdown-base: var(--dsh-eye-weight, 400) var(--dsh-content-font-size, 14px) / var(--dsh-eye-prose-line) var(--dsw-font-family);",
      "  --dsw-font-markdown-base-italic: italic var(--dsh-eye-weight, 400) var(--dsh-content-font-size, 14px) / var(--dsh-eye-prose-line) var(--dsw-font-family);",
      "  --dsw-font-markdown-base-strong: 600 var(--dsh-content-font-size, 14px) / var(--dsh-eye-prose-line) var(--dsw-font-family);",
      "  --dsw-font-markdown-base-strong-italic: italic 600 var(--dsh-content-font-size, 14px) / var(--dsh-eye-prose-line) var(--dsw-font-family);",
      "  --dsw-font-markdown-table: var(--dsh-eye-weight, 400) var(--dsh-content-font-size-secondary, 13px) / var(--dsh-eye-table-line) var(--dsw-font-family);",
      "  --dsw-font-markdown-table-head: 500 var(--dsh-content-font-size-secondary, 13px) / var(--dsh-eye-table-line) var(--dsw-font-family);",
      "  --dsw-font-markdown-small: var(--dsh-eye-weight, 400) 12px / var(--dsh-eye-small-line) var(--dsw-font-family);",
      "  --dsw-font-markdown-small-italic: italic var(--dsh-eye-weight, 400) 12px / var(--dsh-eye-small-line) var(--dsw-font-family);",
      "  --dsw-font-markdown-small-strong: 600 12px / var(--dsh-eye-small-line) var(--dsw-font-family);",
      "  --dsw-font-markdown-small-strong-italic: italic 600 12px / var(--dsh-eye-small-line) var(--dsw-font-family);",
      // Headings keep their stock sizes and ranks; only their leading takes
      // half the step, which keeps a long answer's outline in proportion.
      "  --dsw-font-markdown-h1: 700 calc(21px + var(--dsh-content-font-delta, 0px)) / calc(30px + var(--dsh-content-font-delta, 0px) + var(--dsh-eye-line-delta, 0px) / 2) var(--dsw-font-family);",
      "  --dsw-font-markdown-h2: 700 calc(19px + var(--dsh-content-font-delta, 0px)) / calc(28px + var(--dsh-content-font-delta, 0px) + var(--dsh-eye-line-delta, 0px) / 2) var(--dsw-font-family);",
      "  --dsw-font-markdown-h3: 700 calc(18px + var(--dsh-content-font-delta, 0px)) / calc(26px + var(--dsh-content-font-delta, 0px) + var(--dsh-eye-line-delta, 0px) / 2) var(--dsw-font-family);",
      "  --dsw-font-markdown-h4: 600 var(--dsh-content-font-size, 14px) / calc(24px + var(--dsh-content-font-delta, 0px) + var(--dsh-eye-line-delta, 0px) / 2) var(--dsw-font-family);",
      "}",
      // Leading alone barely moves a short paragraph; the block rhythm carries
      // most of the density. The markdown root is a div whose hashed class keeps
      // the stable `_markdown_` suffix; the compact reasoning preview shares the
      // class but not the 16px gaps, so it is excluded. First/last child margins
      // are `!important` in the shipped sheet and stay put.
      "html[data-dsh-eye-line] [data-chat-flow] [class*='_markdown_']:not(svg):not([class*='_compact_']) {",
      "  --dsh-eye-block-gap: calc(16px + var(--dsh-eye-line-delta, 0px));",
      "  --dsh-eye-list-gap: calc(6px + var(--dsh-eye-line-delta, 0px) / 2);",
      "}",
      "html[data-dsh-eye-line] [data-chat-flow] [class*='_markdown_']:not(svg):not([class*='_compact_']) :is(p, ul, ol):not(li *) {",
      "  margin-block: var(--dsh-eye-block-gap);",
      "}",
      "html[data-dsh-eye-line] [data-chat-flow] [class*='_markdown_']:not(svg):not([class*='_compact_']) li:not(:first-child) {",
      "  margin-top: var(--dsh-eye-list-gap);",
      "}",
      "html[data-dsh-eye-line] [data-chat-flow] [class*='_markdown_']:not(svg):not([class*='_compact_']) :is(h1, h2, h3) {",
      "  margin-block: calc(32px + var(--dsh-eye-line-delta, 0px) * 2) calc(16px + var(--dsh-eye-line-delta, 0px));",
      "}",
      "html[data-dsh-eye-line] [data-chat-flow] [class*='_markdown_']:not(svg):not([class*='_compact_']) :is(h4, h5, h6) {",
      "  margin-block: calc(16px + var(--dsh-eye-line-delta, 0px));",
      "}",
      // User bubbles carry the same 22px rhythm through a lattice shared with
      // other primitives, so the whole sheet cannot change; this selector is
      // specific enough to win for the bubble only.
      "html[data-dsh-eye-line] [data-chat-flow] [data-message-bubble] {",
      "  line-height: calc(22px + var(--dsh-content-font-delta, 0px) + var(--dsh-eye-line-delta, 0px) / 2);",
      "}"
    ].join("\n");

    function tint(hex, alpha) {
      return hex + alpha;
    }

    function mix(hex, target, amount) {
      const channel = (value, index) => parseInt(value.slice(index, index + 2), 16);
      const blended = [1, 3, 5].map((index) => {
        const value = Math.round(channel(hex, index) + (channel(target, index) - channel(hex, index)) * amount);
        return Math.min(255, Math.max(0, value));
      });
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
      const applyBothSchemes = palette.scheme === "light";
      for (const name of Object.keys(LIGHT)) {
        if (typeof dark[name] !== "string") throw new Error(`dsh-eye-theme: missing dark token ${name}`);
        tokens[name] = { light: applyBothSchemes ? dark[name] : LIGHT[name], dark: dark[name] };
      }
      return tokens;
    }

    let lang = "zh";
    const langListeners = new Set();
    const settingsListeners = new Set();
    function emitSettings() {
      settingsListeners.forEach((fn) => { try { fn(); } catch {} });
    }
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
      const fromDoc = typeof document === "undefined" || document.documentElement == null
        ? ""
        : (document.documentElement.lang || "");
      const fromNav = window.navigator && window.navigator.language || "";
      const id = (fromDoc || fromNav).toLowerCase();
      return id === "" || id.startsWith("zh");
    }
    function langFrom(ctx) {
      try {
        const loc = ctx.get("locale");
        const snap = loc && typeof loc.getSnapshot === "function" ? loc.getSnapshot() : undefined;
        const id = snap && (snap.id || snap.locale || snap.language);
        if (typeof id === "string") {
          const lower = id.toLowerCase();
          if (lower.indexOf("en") === 0) return "en";
          if (lower.indexOf("zh") === 0) return "zh";
        }
      } catch {}
      return isZh() ? "zh" : "en";
    }

    function resolveId(stored) {
      // 暮蓝 was removed; keep existing picks working by falling back to 夜航.
      if (stored === "dusk") stored = "night";
      if (stored === "stock" || BY_ID.has(stored)) return stored;
      return undefined;
    }

    function readId() {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        const resolved = resolveId(stored);
        if (resolved !== undefined) {
          if (resolved !== stored) {
            try { window.localStorage.setItem(STORAGE_KEY, resolved); } catch {}
          }
          return resolved;
        }
      } catch { /* private mode keeps the session default */ }
      return DEFAULT_ID;
    }

    function writeId(id) {
      try { window.localStorage.setItem(STORAGE_KEY, id); } catch { /* ignore quota / private mode */ }
    }

    function readWeight() {
      try {
        const stored = window.localStorage.getItem(WEIGHT_KEY);
        if (WEIGHT_IDS.has(stored)) return stored;
      } catch { /* private mode keeps the session default */ }
      return DEFAULT_WEIGHT;
    }

    function writeWeight(id) {
      try { window.localStorage.setItem(WEIGHT_KEY, id); } catch { /* ignore quota / private mode */ }
    }

    function readLine() {
      try {
        const stored = window.localStorage.getItem(LINE_KEY);
        if (LINE_BY_ID.has(stored)) return stored;
      } catch { /* private mode keeps the session default */ }
      return DEFAULT_LINE;
    }

    function writeLine(id) {
      try { window.localStorage.setItem(LINE_KEY, id); } catch { /* ignore quota / private mode */ }
    }

    // `stock` leaves the shipped sheet alone. Anything else writes a plain
    // `font-weight` layer, which the presenter lands on body as an inline
    // declaration the whole tree inherits, plus the composites, so the `font:`
    // shorthands restate the number instead of resetting to normal. Both schemes
    // get the same value -- weight is not a palette decision. The root attribute
    // and `--dsh-eye-weight` are painted separately, in paintWeight.
    function weightTokens(id) {
      if (id === "stock") return {};
      const tokens = { "font-weight": { light: id, dark: id } };
      for (const name of Object.keys(SANS_SHAPES)) {
        const [prefix, rest] = SANS_SHAPES[name];
        const value = `${prefix}${id} ${rest}`;
        tokens[name] = { light: value, dark: value };
      }
      return tokens;
    }

    function previewStyle(option) {
      if (option === undefined || typeof option.canvas !== "string" || option.canvas === "") return undefined;
      const style = { background: option.canvas };
      if (typeof option.text === "string" && option.text !== "") style.color = option.text;
      if (typeof option.sidebar === "string" && option.sidebar !== "" && option.sidebar.toLowerCase() !== option.canvas.toLowerCase()) {
        style["--dsh-eye-rail"] = option.sidebar;
      }
      return style;
    }

    function previewRail(option) {
      const style = previewStyle(option);
      if (style === undefined || style["--dsh-eye-rail"] === undefined) return null;
      return React.createElement("span", { className: "dsh-eye-swatch-rail", "aria-hidden": "true" });
    }

    function previewMark(selected) {
      if (!selected) return null;
      return React.createElement(
        "svg",
        { className: "dsh-eye-swatch-mark", viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" },
        React.createElement("path", {
          d: "M3.5 8.5l3 3 6-6",
          stroke: "currentColor",
          strokeWidth: 2,
          strokeLinecap: "round",
          strokeLinejoin: "round"
        })
      );
    }

    function SwatchSelect({ title, value, options, onChange }) {
      const [open, setOpen] = React.useState(false);
      const rootRef = React.useRef(null);
      React.useEffect(() => {
        if (!open) return undefined;
        const onPointer = (event) => {
          if (rootRef.current !== null && !rootRef.current.contains(event.target)) setOpen(false);
        };
        const onKey = (event) => {
          if (event.key === "Escape") setOpen(false);
        };
        document.addEventListener("mousedown", onPointer);
        document.addEventListener("keydown", onKey);
        return () => {
          document.removeEventListener("mousedown", onPointer);
          document.removeEventListener("keydown", onKey);
        };
      }, [open]);
      const current = options.find((option) => option.id === value) || options[0];
      return React.createElement("div", { className: "dsh-eye-field", ref: rootRef },
        React.createElement("button", {
          type: "button",
          className: "dsh-eye-select dsh-eye-swatch-select",
          "aria-haspopup": "listbox",
          "aria-expanded": open ? "true" : "false",
          "aria-label": title,
          style: previewStyle(current),
          onClick: () => setOpen((next) => !next)
        }, previewRail(current), React.createElement("span", null, current ? current.label : "")),
        open
          ? React.createElement("div", { className: "dsh-eye-swatch-menu", role: "listbox", "aria-label": title },
            options.map((option) => React.createElement("button", {
              key: option.id,
              type: "button",
              className: "dsh-eye-swatch-option",
              role: "option",
              "aria-selected": option.id === value ? "true" : "false",
              style: previewStyle(option),
              onClick: () => {
                onChange(option.id);
                setOpen(false);
              }
            }, previewRail(option), React.createElement("span", null, option.label), previewMark(option.id === value)))
          )
          : null
      );
    }

    function LookRow({ title, desc, value, options, onChange }) {
      const hasDesc = typeof desc === "string" && desc !== "";
      const hasSwatch = options.some((option) => (option.canvas || option.color));
      return React.createElement("div", { className: "dsh-eye-row" },
        React.createElement("div", { className: "dsh-eye-copy" },
          React.createElement("div", { className: "dsh-eye-title" }, title),
          hasDesc ? React.createElement("p", { className: "dsh-eye-desc" }, desc) : null
        ),
        hasSwatch
          ? React.createElement(SwatchSelect, { title, value, options, onChange })
          : React.createElement("div", { className: "dsh-eye-field" },
            React.createElement("select", {
              className: "dsh-eye-select",
              "aria-label": title,
              title: hasDesc ? desc : title,
              value,
              onChange: (event) => onChange(event.target.value)
            }, options.map((option) => React.createElement("option", {
              key: option.id,
              value: option.id
            }, option.label)))
          )
      );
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
      const root = typeof document === "undefined" ? null : document.documentElement;
      const paintSession = (palette) => {
        if (root == null) return;
        if (palette === undefined) {
          delete root.dataset.dshEye;
          root.style.removeProperty("--dsh-eye-session-selected");
          return;
        }
        root.dataset.dshEye = palette.id;
        root.style.setProperty("--dsh-eye-session-selected", sessionChrome(palette).fill);
      };
      // The root attribute is what arms the coverage rules in CSS; `stock` clears
      // it so every shipped rule applies again exactly as written.
      const paintWeight = (weight) => {
        if (root == null) return;
        if (weight !== "stock" && WEIGHT_IDS.has(weight)) {
          root.dataset.dshEyeWeight = weight;
          root.style.setProperty("--dsh-eye-weight", weight);
          return;
        }
        delete root.dataset.dshEyeWeight;
        root.style.removeProperty("--dsh-eye-weight");
      };
      // The root attribute arms the chat leading rules in CSS and the variable
      // carries the px step; `stock` clears both so the shipped sheet applies
      // again exactly as written. Leading is pure CSS on [data-chat-flow] and
      // does not touch the token layer.
      const paintLine = (line) => {
        if (root == null) return;
        const entry = LINE_BY_ID.get(line);
        if (!entry || entry.id === "stock") {
          delete root.dataset.dshEyeLine;
          root.style.removeProperty("--dsh-eye-line-delta");
          return;
        }
        root.dataset.dshEyeLine = entry.id;
        root.style.setProperty("--dsh-eye-line-delta", `${entry.delta}px`);
      };
      // One layer carries both the palette and the weight: theme.overrideTokens
      // stacks per source, so a second call under the same id would drop the
      // first. `stock` on either pick contributes nothing, and two empties
      // leave the shipped sheet untouched.
      let appliedId = readId();
      let appliedWeight = readWeight();
      let appliedLine = readLine();
      const applyTokens = (id, weight) => {
        const palette = BY_ID.get(id);
        paintSession(palette);
        paintWeight(weight);
        removeLayer();
        removeLayer = () => {};
        const tokens = Object.assign(palette === undefined ? {} : tokensFor(palette), weightTokens(weight));
        if (Object.keys(tokens).length === 0) return;
        const disposer = theme.overrideTokens(PLUGIN, tokens);
        if (typeof disposer === "function") removeLayer = disposer;
      };
      applyTokens(appliedId, appliedWeight);
      paintLine(appliedLine);
      const syncFromStorage = (event) => {
        const key = event && event.key;
        if (key != null && key !== STORAGE_KEY && key !== WEIGHT_KEY && key !== LINE_KEY) return;
        const id = readId();
        const weight = readWeight();
        const line = readLine();
        if (id !== appliedId || weight !== appliedWeight) {
          appliedId = id;
          appliedWeight = weight;
          applyTokens(id, weight);
        }
        if (line !== appliedLine) {
          appliedLine = line;
          paintLine(line);
        }
        emitSettings();
      };
      if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
        window.addEventListener("storage", syncFromStorage);
        ctx.effect(() => () => window.removeEventListener("storage", syncFromStorage));
      }
      ctx.effect(() => () => {
        removeLayer();
        paintSession(undefined);
        paintWeight("stock");
        paintLine("stock");
      });

      function EyeThemeRow() {
        const [id, setId] = React.useState(readId);
        const [weight, setWeight] = React.useState(readWeight);
        const [line, setLine] = React.useState(readLine);
        React.useEffect(() => {
          const fn = () => {
            setId(readId());
            setWeight(readWeight());
            setLine(readLine());
          };
          settingsListeners.add(fn);
          return () => settingsListeners.delete(fn);
        }, []);
        const active = useLang();
        const zh = active !== "en";
        const copy = zh ? COPY.zh : COPY.en;
        return React.createElement(React.Fragment, null,
          React.createElement(LookRow, {
            title: copy.title,
            value: id,
            options: OPTIONS.map((option) => ({ id: option.id, label: zh ? option.zh : option.en, canvas: option.canvas, sidebar: option.sidebar, text: option.text })),
            onChange: (next) => {
              writeId(next);
              appliedId = next;
              applyTokens(next, appliedWeight);
              setId(next);
            }
          }),
          React.createElement(LookRow, {
            title: copy.weightTitle,
            desc: copy.weightDesc,
            value: weight,
            options: WEIGHTS.map((option) => ({ id: option.id, label: zh ? option.zh : option.en })),
            onChange: (next) => {
              writeWeight(next);
              appliedWeight = next;
              applyTokens(appliedId, next);
              setWeight(next);
            }
          }),
          React.createElement(LookRow, {
            title: copy.lineTitle,
            desc: copy.lineDesc,
            value: line,
            options: LINES.map((option) => ({ id: option.id, label: zh ? option.zh : option.en })),
            onChange: (next) => {
              writeLine(next);
              appliedLine = next;
              paintLine(next);
              setLine(next);
            }
          })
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
