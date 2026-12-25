var XqStudio = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/gallery.ts
  var gallery_exports = {};
  __export(gallery_exports, {
    filter: () => filter,
    update: () => update
  });

  // src/styles/base.css
  var base_default = `/* Preview Sandbox base styles — 统一规范驱动的画廊展陈质感 */

*, *::before, *::after { box-sizing: border-box; }
html, body { margin: 0; padding: 0; min-height: 100%; }
:root {
  --font-song: var(--font-family-serif, "Songti SC", "STSong", "Noto Serif CJK SC", SimSun, serif);
  --font-pen: var(--font-family-hand, "Kaiti SC", "STKaiti", "KaiTi", var(--font-song));
  /* v1 → v2 token 名称兼容层 */
  --color-brand-50: var(--sys-color-brand-primary-soft);
  --color-brand-100: var(--ref-color-brand-100);
  --color-brand-200: var(--ref-color-brand-200);
  --color-brand-300: var(--ref-color-brand-300);
  --color-brand-400: var(--ref-color-brand-400);
  --color-brand-500: var(--comp-button-primary-bg);
  --color-brand-600: var(--sys-text-link);
  --color-brand-700: var(--sys-text-link);
  --color-brand-800: var(--ref-color-brand-800);
  --color-brand-900: var(--ref-color-brand-900);
  /* neutral */
  --color-neutral-50: var(--sys-surface-page);
  --color-neutral-100: var(--sys-surface-sunken);
  --color-neutral-200: var(--sys-border-subtle);
  --color-neutral-300: var(--sys-border-subtle);
  --color-neutral-400: var(--sys-border-strong);
  --color-neutral-500: var(--sys-text-muted);
  --color-neutral-600: var(--sys-text-muted);
  --color-neutral-700: var(--sys-text-default);
  --color-neutral-800: var(--sys-text-default);
  --color-neutral-900: var(--sys-text-default);
  /* success / warning / danger / info */
  --color-success-50:  var(--ref-color-success-50,  #e6f8f4);
  --color-success-100: var(--ref-color-success-100, #ccf1e9);
  --color-success-200: var(--ref-color-success-200, #9be3d5);
  --color-success-500: var(--ref-color-success-500, #1b9b87);
  --color-success-600: var(--ref-color-success-600, #12796a);
  --color-success-700: var(--ref-color-success-700, #0f5c52);
  --color-success-800: var(--ref-color-success-800, #103531);
  --color-warning-50:  var(--ref-color-warning-50,  #fff7e5);
  --color-warning-100: var(--ref-color-warning-100, #ffedc2);
  --color-warning-200: var(--ref-color-warning-200, #fdd98a);
  --color-warning-500: var(--ref-color-warning-500, #d98a1c);
  --color-warning-600: var(--ref-color-warning-600, #9e5c06);
  --color-warning-700: var(--ref-color-warning-700, #7a4607);
  --color-warning-800: var(--ref-color-warning-800, #3d2a0d);
  --color-danger-50:  var(--ref-color-danger-50,  #fff0f3);
  --color-danger-100: var(--ref-color-danger-100, #ffdce4);
  --color-danger-200: var(--ref-color-danger-200, #fdb8c8);
  --color-danger-500: var(--ref-color-danger-500, #e24669);
  --color-danger-600: var(--ref-color-danger-600, #c52e50);
  --color-danger-700: var(--ref-color-danger-700, #9a223e);
  --color-danger-800: var(--ref-color-danger-800, #451724);
  --color-info-50:  var(--ref-color-info-50,  #e6f7fc);
  --color-info-100: var(--ref-color-info-100, #cceef8);
  --color-info-200: var(--ref-color-info-200, #99ddf2);
  --color-info-500: var(--ref-color-info-500, #1f98bd);
  --color-info-600: var(--ref-color-info-600, #0e7490);
  --color-info-700: var(--ref-color-info-700, #0c5970);
  --color-info-800: var(--ref-color-info-800, #113140);
  /* radius */
  --radius-sm: var(--ref-radius-sm, 8px);
  --radius-md: var(--ref-radius-md, 12px);
  --radius-lg: var(--ref-radius-lg, 16px);
  /* font-size */
  --font-size-caption: var(--ref-font-caption-size, 0.75rem);
  --font-size-label:   var(--ref-font-label-size,   0.875rem);
  --font-size-body:    var(--ref-font-body-size,    0.9375rem);
  --font-size-title:   var(--ref-font-title-size,   1.25rem);
  --sandbox-divider: var(--pattern-divider-default, none);
  --sandbox-divider-strong: var(--pattern-divider-strong, none);
}

html { font-size: calc(100% * var(--density-font-scale, 1)); }
body {
  font-family: var(--font-family-sans, -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif);
  font-size: var(--ref-font-body-size);
  background: var(--sys-surface-page);
  color: var(--sys-text-default);
  -webkit-font-smoothing: antialiased;
}
body[data-page="components"] {
  background: transparent;
}
body[data-density='compact']     { --density-scale: 0.875; }
body[data-density='cozy']        { --density-scale: 1;     }
body[data-density='comfortable'] { --density-scale: 1.125; }
#app { min-height: 100%; }

/* ── comp.focus.ringStyle ── */
body[data-comp-focus-ring-style='dashed'] *:focus-visible { outline-style: dashed !important; }
body[data-comp-focus-ring-style='glow'] *:focus-visible {
  outline: none !important;
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--sys-border-focus) 36%, transparent),
              0 0 14px 2px color-mix(in srgb, var(--sys-border-focus) 26%, transparent);
}

/* ── LottieFiles 风格画廊陈列栅格（组件展示） ── */
body .cx-page {
  min-height: auto;
  padding: 6px 2px 28px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 22px;
  align-items: stretch;
}
body .cx-section {
  position: relative;
  background: var(--sys-surface-raised);
  border: var(--ref-border-hairline) solid color-mix(in srgb, var(--sys-border-subtle) 85%, transparent);
  border-radius: var(--comp-card-radius, 16px);
  padding: 22px 24px 18px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  scroll-margin-top: 18px;
  box-shadow: var(--comp-card-shadow);
  transition: transform 220ms cubic-bezier(.22, 1, .36, 1),
              box-shadow 220ms cubic-bezier(.22, 1, .36, 1),
              border-color 220ms ease;
}
body .cx-section:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--sys-color-brand-primary) 34%, var(--sys-border-subtle));
  box-shadow: var(--sys-shadow-overlay);
}

/* ── 暖纸阁楼（无四面边框暖色块 + 交替暖宣纸/浅豆绿/暖杏桃 + 顶置纸胶带 + 暖纸展台） ── */
body[data-scene="attic"] .cx-page {
  gap: 28px 24px;
  padding-top: 14px;
}
body[data-scene="attic"] .cx-section {
  border: 0;
  border-radius: var(--ref-radius-sm);
  background: var(--sys-surface-raised);
  padding: 24px 22px 18px;
  overflow: visible;
}
body[data-scene="attic"][data-theme="light"] .cx-section:nth-child(3n+2) {
  background: var(--sys-color-brand-primary-soft);
}
body[data-scene="attic"][data-theme="light"] .cx-section:nth-child(3n) {
  background: var(--ref-color-warning-50);
}
body[data-scene="attic"] .cx-section::before {
  content: "";
  position: absolute;
  top: -10px;
  left: 50%;
  width: 86px;
  height: 20px;
  transform: translateX(-50%) rotate(-1.5deg);
  background: repeating-linear-gradient(100deg, color-mix(in srgb, var(--sys-surface-raised) 22%, transparent) 1px 3px, transparent 3px 5px),
    color-mix(in srgb, var(--ref-color-warning-300) 62%, transparent);
  clip-path: polygon(0 0,100% 0,98% 22%,100% 44%,98% 66%,100% 84%,98% 100%,0 100%,2% 76%,0 56%,2% 38%,0 18%);
  pointer-events: none;
}
body[data-scene="attic"] .cx-section:nth-child(even)::before {
  transform: translateX(-50%) rotate(1.6deg);
  background: repeating-linear-gradient(100deg, color-mix(in srgb, var(--sys-surface-raised) 22%, transparent) 1px 3px, transparent 3px 5px),
    color-mix(in srgb, var(--sys-color-brand-primary) 28%, transparent);
}
body[data-scene="attic"] .cx-section__num {
  border: 0;
  border-radius: 4px 8px 5px 7px;
  background: var(--sys-surface-sunken);
  font-family: var(--font-pen);
}
body[data-scene="attic"] .cx-stage {
  background-color: var(--sys-surface-page);
  background-image: none;
  border: 0;
  border-radius: var(--ref-radius-xs);
}
body[data-scene="attic"] .cx-section summary {
  border-radius: 4px 9px 5px 7px;
  font-family: var(--font-pen);
  font-size: .9rem;
}
body[data-scene="attic"] .app-card {
  border: 0;
  background: var(--sys-surface-raised);
  box-shadow: var(--sys-shadow-item);
}
body[data-scene="attic"] .app-card--subtle {
  background: var(--sys-surface-sunken);
  box-shadow: none;
}
body[data-scene="attic"] .app-card--soft {
  background: var(--sys-color-brand-primary-soft);
  box-shadow: none;
}
body[data-scene="attic"] .app-button--primary {
  border-radius: 28px 30px 27px 32px;
  letter-spacing: .08em;
}
body[data-scene="attic"] .app-button--secondary {
  border: 0;
  border-radius: 4px 9px 5px 7px;
  background: var(--sys-surface-sunken);
}
body .cx-section--wide { grid-column: 1 / -1; }
body .cx-section[hidden] { display: none !important; }

body .cx-section__heading {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  padding-bottom: 12px;
  border-bottom: 1px dashed color-mix(in srgb, var(--sys-border-subtle) 90%, transparent);
}
.cx-section__num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 28px;
  height: 24px;
  padding: 0 8px;
  border-radius: var(--ref-radius-pill);
  font: 700 11px/1 var(--font-family-mono);
  letter-spacing: .04em;
  color: var(--sys-text-link);
  background: var(--sys-color-brand-primary-soft);
  border: 1px solid color-mix(in srgb, var(--sys-color-brand-primary) 18%, transparent);
}
body .cx-section__title {
  font-family: var(--font-song);
  font-size: 1.15rem;
  font-weight: 700;
  letter-spacing: .05em;
  white-space: nowrap;
  color: var(--sys-text-default);
}
body .cx-section__hint {
  font-family: var(--font-pen);
  font-size: .88rem;
  color: var(--sys-text-muted);
  margin-left: auto;
}

/* LottieFiles 风格画板展台区 */
.cx-stage {
  background-color: color-mix(in srgb, var(--sys-surface-page) 84%, var(--sys-surface-sunken));
  background-image: radial-gradient(color-mix(in srgb, var(--sys-border-strong) 26%, transparent) 1px, transparent 1px);
  background-size: 18px 18px;
  border: 1px solid color-mix(in srgb, var(--sys-border-subtle) 65%, transparent);
  border-radius: 16px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
body[data-theme="dark"] .cx-stage {
  background-color: color-mix(in srgb, var(--sys-surface-page) 78%, #000);
  background-image: radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px);
}
.cx-stage > .app-button { align-self: flex-start; }

.cx-grid-2 > * { min-width: 0; }
body .cx-row, body .cx-stack { gap: var(--ref-space-3); }
body .app-button--primary { color: var(--comp-button-primary-text); }
body .app-button--md { padding: var(--comp-button-padding-y) var(--comp-button-padding-x); }
body .app-modal, body .app-card--surface, body .login-card,
body .app-input, body .dash-sidebar { background: var(--sys-surface-raised); color: var(--sys-text-default); }

/* 折叠代码示例条 */
body .cx-section details {
  border-top: 1px solid color-mix(in srgb, var(--sys-border-subtle) 65%, transparent);
  padding-top: 12px;
  margin-top: auto;
}
body .cx-section summary {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: .8rem;
  font-weight: 600;
  cursor: pointer;
  color: var(--sys-text-link);
  padding: 5px 12px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--sys-color-brand-primary-soft) 72%, transparent);
  list-style: none;
  transition: background 160ms ease, transform 160ms ease;
}
body .cx-section summary::-webkit-details-marker { display: none; }
body .cx-section summary::before { content: "⟨/⟩"; font-family: ui-monospace, monospace; font-size: .75rem; opacity: .85; }
body .cx-section summary:hover { background: var(--sys-color-brand-primary-soft); transform: translateY(-1px); }
body .cx-section pre {
  margin: 10px 0 0;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  background: var(--sys-surface-page);
  border: 1px solid var(--sys-border-subtle);
  padding: 14px 16px;
  border-radius: 12px;
  font-size: .8rem;
  line-height: 1.6;
  color: var(--sys-text-default);
}

.cx-empty {
  grid-column: 1 / -1;
  text-align: center;
  padding: 56px 24px;
  font: 18px/1.6 var(--font-pen);
  color: var(--sys-text-muted);
  background: var(--sys-surface-raised);
  border: 1px dashed var(--sys-border-subtle);
  border-radius: 22px;
}

/* 组件卡片与标题沿用统一宋体变量 */
.app-card__title {
  font-family: var(--font-song);
  letter-spacing: .04em;
}

dialog { padding: 0; border: 0; border-radius: var(--radius-lg); background: transparent; width: min(440px, 95%); }
dialog .app-modal-stage { padding: 0; background: transparent; border: 0; min-height: 0; }
dialog .app-modal-stage__backdrop { display: none; }
dialog::backdrop { background: var(--sys-surface-overlay); backdrop-filter: blur(4px); }
body .app-tooltip { margin-inline-start: min(22vw, 110px); }

@media (max-width: 960px) {
  body .cx-page { grid-template-columns: 1fr; gap: 18px; }
  body .cx-section__hint { margin-left: 0; width: 100%; }
}
@media (max-width: 600px) {
  body .cx-grid-2 { grid-template-columns: 1fr; }
  body .cx-page { padding: 4px 0 20px; gap: 14px; }
  body .cx-section { padding: 16px; border-radius: 18px; }
  .cx-stage { padding: 14px; border-radius: 14px; }
  body .cx-icon-grid { grid-template-columns: repeat(auto-fit, minmax(118px, 1fr)); }
  body .cx-space-demo { overflow: auto; }
}
`;

  // src/comp-tokens.ts
  var COMP_VARIANT_SLOTS = [
    "button.shadowStyle",
    "button.shape",
    "input.shellStyle",
    "card.cornerStyle",
    "card.hoverLift",
    "modal.frameStyle",
    "tag.shape",
    "tag.style",
    "banner.style",
    "switch.visual",
    "focus.ringStyle",
    "nav.itemStyle",
    "tooltip.style",
    "icon.style"
  ];
  var BASELINE = {
    "button.shadowStyle": "soft",
    "button.shape": "rounded",
    "input.shellStyle": "outlined",
    "card.cornerStyle": "uniform",
    "card.hoverLift": "shadow",
    "modal.frameStyle": "rounded",
    "tag.shape": "pill",
    "tag.style": "filled",
    "banner.style": "line",
    "switch.visual": "minimal",
    "focus.ringStyle": "solid",
    "nav.itemStyle": "flat",
    "tooltip.style": "plain",
    "icon.style": "outline"
  };
  function kebab(slot) {
    return slot.replace(/\./g, "-").replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
  }
  function attrName(slot) {
    return `data-comp-${kebab(slot)}`;
  }
  function hydrateCompTokens() {
    const rootStyle = getComputedStyle(document.documentElement);
    for (const slot of COMP_VARIANT_SLOTS) {
      const cssVar = `--comp-${kebab(slot)}`;
      const raw = rootStyle.getPropertyValue(cssVar).trim();
      const value = raw || BASELINE[slot];
      document.body.setAttribute(attrName(slot), value);
    }
  }

  // src/components/button.ts
  var _stylesInjected = false;
  function injectStyles() {
    if (_stylesInjected) return;
    _stylesInjected = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-button {
      display: inline-flex; align-items: center; gap: 6px;
      border: 1px solid transparent; border-radius: var(--radius-md, 12px);
      font-size: var(--font-size-label, 0.875rem); font-weight: 500; font-family: inherit;
      cursor: pointer; white-space: nowrap;
      transition: background 0.15s, opacity 0.15s, transform 0.12s, box-shadow 0.12s;
      outline: none; line-height: 1.4; position: relative;
    }
    .app-button--xs { padding: 4px 10px; font-size: 0.75rem; }
    .app-button--sm { padding: 6px 12px; }
    .app-button--md { padding: 8px 16px; }
    .app-button--primary {
      background: var(--color-brand-500, #c93636); color: var(--comp-button-primary-text);
      border-color: var(--color-brand-500, #c93636);
    }
    .app-button--primary:hover:not(:disabled) {
      background: var(--comp-button-primary-bg-hover);
      border-color: var(--comp-button-primary-bg-hover);
      transform: translateY(-1px);
    }
    /*
     * secondary：默认底色取 neutral-200，比 pattern-bg-page 的 neutral-50
     * 至少深一档，避免按钮完全融进页面背景（动森配色下 neutral-100 与
     * 奶油底色几乎同色）。border 走 neutral-400 给出清晰轮廓。
     */
    .app-button--secondary {
      background: var(--color-neutral-200, #e7edf6); color: var(--color-neutral-800, #2e3847);
      border-color: var(--color-neutral-400, #a7b3c4);
    }
    .app-button--secondary:hover:not(:disabled) { background: var(--color-neutral-300, #d4deed); }
    .app-button--ghost { background: transparent; color: var(--color-neutral-700, #516072); }
    .app-button--ghost:hover:not(:disabled) { background: var(--color-neutral-100, #eff3f9); }
    .app-button--destructive {
      background: var(--color-danger-500, #c95a49); color: #fff;
      border-color: var(--color-danger-500, #c95a49);
    }
    .app-button--destructive:hover:not(:disabled) { background: var(--color-danger-600, #b64734); }
    .app-button:focus-visible {
      outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px;
    }
    /*
     * disabled：不用 opacity 掩盖（opacity .45 会让 primary 文字对比度
     * 掉到 2:1 以下），而是统一改用中性配色 —— 任何 variant 失能后都是
     * 同一副"灰掉"外观，text/bg 维持 ≥3:1 对比。
     */
    .app-button:disabled {
      background: var(--color-neutral-200, #e7edf6);
      color: var(--color-neutral-600, #516072);
      border-color: var(--color-neutral-300, #d4deed);
      cursor: not-allowed;
      opacity: 0.85;
    }
    .app-button--loading { pointer-events: none; opacity: 0.75; }
    .app-button__spinner {
      width: 14px; height: 14px; flex-shrink: 0;
      border: 2px solid currentColor; border-top-color: transparent;
      border-radius: 50%; animation: btn-spin 0.6s linear infinite;
    }
    @keyframes btn-spin { to { transform: rotate(360deg); } }

    /* ── comp.button.shape ── */
    body[data-comp-button-shape='pill'] .app-button { border-radius: 9999px; }
    body[data-comp-button-shape='square'] .app-button { border-radius: 4px; }

    /* ── comp.button.shadowStyle ── */
    body[data-comp-button-shadow-style='flat'] .app-button { box-shadow: none; }
    body[data-comp-button-shadow-style='soft'] .app-button--primary:hover:not(:disabled),
    body[data-comp-button-shadow-style='soft'] .app-button--destructive:hover:not(:disabled) {
      box-shadow: 0 2px 6px rgba(20,27,39,0.12);
    }
    /*
     * hard-3d：AC 式"橡皮压感"按钮 —— 实色偏移阴影（无模糊），按压时
     * shadow 塌缩 + translateY 补偿。阴影色走 neutral-400（暖棕灰），不是
     * 黑色，这样在奶油底色上看起来像木头/橡皮而非塑料。
     */
    body[data-comp-button-shadow-style='hard-3d'] .app-button {
      box-shadow: 0 5px 0 var(--color-neutral-400, #a7b3c4);
      transition: transform 0.08s ease, box-shadow 0.08s ease, background 0.15s;
    }
    body[data-comp-button-shadow-style='hard-3d'] .app-button:hover:not(:disabled) {
      box-shadow: 0 6px 0 var(--color-neutral-500, #7b8799);
    }
    body[data-comp-button-shadow-style='hard-3d'] .app-button:active:not(:disabled) {
      transform: translateY(4px);
      box-shadow: 0 1px 0 var(--color-neutral-400, #a7b3c4);
    }
    /* disabled 状态下 3D 阴影塌成 0，避免看起来仍可按压 */
    body[data-comp-button-shadow-style='hard-3d'] .app-button:disabled { box-shadow: none; }
  `;
    document.head.appendChild(s);
  }
  function createButton(options) {
    injectStyles();
    const {
      variant = "primary",
      size = "md",
      type = "button",
      label,
      leadingIcon,
      trailingIcon,
      loading = false,
      disabled = false,
      ariaLabel,
      onClick
    } = options;
    const btn = document.createElement("button");
    btn.type = type;
    btn.className = `app-button app-button--${variant} app-button--${size}${loading ? " app-button--loading" : ""}`;
    btn.setAttribute("data-rule-id", `components.button.${variant}`);
    if (disabled || loading) btn.disabled = true;
    if (ariaLabel) btn.setAttribute("aria-label", ariaLabel);
    if (onClick) btn.addEventListener("click", onClick);
    if (loading) {
      const spinner = document.createElement("span");
      spinner.className = "app-button__spinner";
      spinner.setAttribute("aria-hidden", "true");
      btn.appendChild(spinner);
    }
    if (leadingIcon) btn.appendChild(renderIconSlot(leadingIcon));
    const labelSpan = document.createElement("span");
    labelSpan.textContent = label;
    btn.appendChild(labelSpan);
    if (trailingIcon) btn.appendChild(renderIconSlot(trailingIcon));
    return btn;
  }
  function renderIconSlot(icon) {
    const span = document.createElement("span");
    span.setAttribute("aria-hidden", "true");
    span.style.display = "inline-flex";
    span.style.alignItems = "center";
    if (typeof icon === "string") {
      span.innerHTML = icon;
    } else {
      span.appendChild(icon);
    }
    return span;
  }

  // src/components/banner.ts
  var ICONS = {
    info: '<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zm-1 9a1 1 0 01-1-1v-4a1 1 0 112 0v4a1 1 0 01-1 1z" clip-rule="evenodd"/></svg>',
    success: '<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>',
    warning: '<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true"><path fill-rule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>',
    danger: '<svg viewBox="0 0 20 20" fill="currentColor" width="18" height="18" aria-hidden="true"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"/></svg>'
  };
  var _stylesInjected2 = false;
  function injectStyles2() {
    if (_stylesInjected2) return;
    _stylesInjected2 = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-banner {
      display: flex; align-items: flex-start; gap: 12px;
      padding: 12px 16px; border-radius: var(--radius-md, 12px); border: 1px solid;
    }
    .app-banner--info    { background: var(--color-info-50, #ecf3fe);    border-color: var(--color-info-200, #b0c7f8);    color: var(--color-info-800, #172a61); }
    .app-banner--success { background: var(--color-success-50, #eefaf2); border-color: var(--color-success-200, #c5ead2); color: var(--color-success-800, #0e3f23); }
    .app-banner--warning { background: var(--color-warning-50, #fff4de); border-color: var(--color-warning-200, #f1d6a8); color: var(--color-warning-800, #552d08); }
    .app-banner--danger  { background: var(--color-danger-50, #fdf1ef);  border-color: var(--color-danger-200, #f4cfc8);  color: var(--color-danger-800, #5e2218); }
    .app-banner__icon { flex-shrink: 0; margin-top: 1px; display: flex; }
    .app-banner__body { flex: 1; min-width: 0; }
    .app-banner__title { font-size: var(--font-size-label, 0.875rem); font-weight: 600; display: block; }
    .app-banner__desc { font-size: var(--font-size-caption, 0.75rem); margin: 4px 0 0; opacity: 0.85; }
    .app-banner__actions { margin-top: 8px; display: flex; gap: 8px; }
    .app-banner__dismiss {
      flex-shrink: 0; background: none; border: none; cursor: pointer; padding: 2px 4px;
      border-radius: var(--radius-sm, 8px); color: currentColor; opacity: 0.6;
      font-size: 18px; line-height: 1; font-family: inherit;
    }
    .app-banner__dismiss:hover { opacity: 1; }
    .app-banner__dismiss:focus-visible { outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; }

    /* ── comp.banner.style ── */
    body[data-comp-banner-style='line'] .app-banner {
      background: transparent;
      border-left-width: 4px;
      border-top: none; border-right: none; border-bottom: none;
      border-radius: 0;
    }
    body[data-comp-banner-style='illustrated'] .app-banner {
      position: relative; overflow: hidden;
      padding-right: 72px;
    }
    body[data-comp-banner-style='illustrated'] .app-banner::after {
      content: '';
      position: absolute; right: -12px; top: -8px; bottom: -8px; width: 96px;
      background: radial-gradient(circle at 30% 40%, currentColor 0%, transparent 28%),
                  radial-gradient(circle at 70% 70%, currentColor 0%, transparent 22%);
      opacity: 0.18;
      pointer-events: none;
    }

    /*
     * filled：AC 风格「饱满通知条」—— 用 variant-100 档做底色（比默认 bg-50
     * 重一档，视觉分量足），去掉描边，把 icon 单独放进一颗 variant-500 的
     * 圆形 badge 里（白色图标），通知条有明确的色块重心。
     * 适合 animal-island 这类需要"提示感强"但又不带装饰纹的模板。
     */
    body[data-comp-banner-style='filled'] .app-banner {
      border: none;
      border-radius: 16px;
      padding: 14px 18px;
      box-shadow: 0 2px 0 rgba(0,0,0,0.05);
    }
    body[data-comp-banner-style='filled'] .app-banner--info    { background: var(--color-info-100, #dbe7fb); }
    body[data-comp-banner-style='filled'] .app-banner--success { background: var(--color-success-100, #d5f0dd); }
    body[data-comp-banner-style='filled'] .app-banner--warning { background: var(--color-warning-100, #ffe3a8); }
    body[data-comp-banner-style='filled'] .app-banner--danger  { background: var(--color-danger-100, #f9dbd5); }
    /* icon badge —— 圆形 variant-500 底、白色笔画 */
    body[data-comp-banner-style='filled'] .app-banner__icon {
      width: 28px; height: 28px;
      border-radius: 50%;
      display: inline-flex; align-items: center; justify-content: center;
      color: #fff;
      margin-top: 0;
    }
    body[data-comp-banner-style='filled'] .app-banner--info    .app-banner__icon { background: var(--color-info-500, #4f7fe8); }
    body[data-comp-banner-style='filled'] .app-banner--success .app-banner__icon { background: var(--color-success-500, #2fa866); }
    body[data-comp-banner-style='filled'] .app-banner--warning .app-banner__icon { background: var(--color-warning-500, #e39a2b); }
    body[data-comp-banner-style='filled'] .app-banner--danger  .app-banner__icon { background: var(--color-danger-500, #c95a49); }
  `;
    document.head.appendChild(s);
  }
  function createBanner(options) {
    injectStyles2();
    const { variant, title, description, dismissible = false, onDismiss, actionsHtml } = options;
    const role = variant === "danger" || variant === "warning" ? "alert" : "status";
    const banner = document.createElement("div");
    banner.className = `app-banner app-banner--${variant}`;
    banner.setAttribute("role", role);
    banner.setAttribute("data-rule-id", `components.banner.${variant}`);
    const iconWrap = document.createElement("span");
    iconWrap.className = "app-banner__icon";
    iconWrap.innerHTML = ICONS[variant];
    banner.appendChild(iconWrap);
    const body = document.createElement("div");
    body.className = "app-banner__body";
    const titleEl = document.createElement("strong");
    titleEl.className = "app-banner__title";
    titleEl.textContent = title;
    body.appendChild(titleEl);
    if (description) {
      const desc = document.createElement("p");
      desc.className = "app-banner__desc";
      desc.textContent = description;
      body.appendChild(desc);
    }
    if (actionsHtml) {
      const acts = document.createElement("div");
      acts.className = "app-banner__actions";
      acts.innerHTML = actionsHtml;
      body.appendChild(acts);
    }
    banner.appendChild(body);
    if (dismissible) {
      const closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "app-banner__dismiss";
      closeBtn.setAttribute("aria-label", "关闭通知");
      closeBtn.textContent = "×";
      closeBtn.addEventListener("click", () => {
        if (onDismiss) onDismiss();
        else banner.remove();
      });
      banner.appendChild(closeBtn);
    }
    return banner;
  }

  // src/components/card.ts
  var _stylesInjected3 = false;
  function injectStyles3() {
    if (_stylesInjected3) return;
    _stylesInjected3 = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-card {
      border-radius: var(--radius-lg, 16px); overflow: hidden;
      border: 1px solid var(--color-neutral-200, #e7edf6);
      background: var(--sys-surface-raised, #ffffff);
      box-shadow: 0 2px 10px color-mix(in srgb, var(--sys-text-default, #2b1b17) 5%, transparent);
    }
    .app-card--subtle { background: var(--color-neutral-100, #fff2e3); box-shadow: none; }
    .app-card--soft {
      background: color-mix(in srgb, var(--sys-color-brand-primary, #fa5c5c) 7%, var(--sys-surface-raised, #ffffff));
      border-color: color-mix(in srgb, var(--sys-color-brand-primary, #fa5c5c) 24%, var(--sys-border-subtle, #f2dcc6));
    }
    .app-card--overlay { background: rgba(255,255,255,0.85); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); }
    body[data-theme='dark'] .app-card { background: var(--sys-surface-raised); border-color: rgba(255,255,255,0.08); }
    body[data-theme='dark'] .app-card--subtle { background: rgba(255,255,255,0.04); }
    .app-card__header { padding: 16px 16px 0; display: flex; align-items: baseline; gap: 8px; }
    .app-card__title { font-size: var(--font-size-title, 1.25rem); font-weight: 600; margin: 0; }
    .app-card__meta { font-size: var(--font-size-caption, 0.75rem); color: var(--color-neutral-500, #7b8799); margin: 0 0 0 auto; white-space: nowrap; }
    .app-card__body--none { padding: 0; }
    .app-card__body--sm { padding: 8px; }
    .app-card__body--md { padding: 16px; }
    .app-card__body--lg { padding: 24px; }
    .app-card__footer {
      padding: 12px 16px; border-top: 1px solid var(--color-neutral-200, #e7edf6);
      display: flex; justify-content: flex-end; gap: 8px;
    }
    .app-card--interactive { cursor: pointer; transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s; }
    .app-card--interactive:hover { border-color: var(--color-neutral-400, #a7b3c4); box-shadow: 0 2px 8px rgba(20,27,39,0.10); }
    .app-card--interactive:focus-visible { outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; }

    /* ── comp.card.cornerStyle ── */
    body[data-comp-card-corner-style='organic'] .app-card {
      border-top-left-radius: calc(var(--radius-lg, 16px) * 1.6);
      border-top-right-radius: var(--radius-lg, 16px);
      border-bottom-right-radius: calc(var(--radius-lg, 16px) * 1.4);
      border-bottom-left-radius: calc(var(--radius-lg, 16px) * 0.85);
    }

    /* ── comp.card.hoverLift ── */
    body[data-comp-card-hover-lift='none'] .app-card--interactive:hover {
      transform: none;
      box-shadow: none;
    }
    body[data-comp-card-hover-lift='translate'] .app-card--interactive:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 10px rgba(20,27,39,0.14);
    }
  `;
    document.head.appendChild(s);
  }
  function createCard(options) {
    injectStyles3();
    const { variant = "surface", padding = "md", interactive = false, header, body, footer } = options;
    const card = document.createElement("article");
    card.className = `app-card app-card--${variant}${interactive ? " app-card--interactive" : ""}`;
    card.setAttribute("data-rule-id", `components.card.${variant}`);
    if (interactive) {
      card.setAttribute("role", "button");
      card.setAttribute("tabindex", "0");
    }
    if (header) {
      const hdr = document.createElement("header");
      hdr.className = "app-card__header";
      if (header.title) {
        const h3 = document.createElement("h3");
        h3.className = "app-card__title";
        h3.textContent = header.title;
        hdr.appendChild(h3);
      }
      if (header.meta) {
        const meta = document.createElement("span");
        meta.className = "app-card__meta";
        meta.textContent = header.meta;
        hdr.appendChild(meta);
      }
      if (header.actionsHtml) {
        const acts = document.createElement("div");
        acts.innerHTML = header.actionsHtml;
        hdr.appendChild(acts);
      }
      card.appendChild(hdr);
    }
    const bodyEl = document.createElement("div");
    bodyEl.className = `app-card__body app-card__body--${padding}`;
    if (typeof body === "string") bodyEl.innerHTML = body;
    else bodyEl.appendChild(body);
    card.appendChild(bodyEl);
    if (footer) {
      const footerEl = document.createElement("footer");
      footerEl.className = "app-card__footer";
      if (typeof footer === "string") footerEl.innerHTML = footer;
      else footerEl.appendChild(footer);
      card.appendChild(footerEl);
    }
    return card;
  }

  // src/components/input.ts
  var _stylesInjected4 = false;
  function injectStyles4() {
    if (_stylesInjected4) return;
    _stylesInjected4 = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-field { display: flex; flex-direction: column; gap: 4px; }
    .app-field__label { font-size: var(--font-size-label, 0.875rem); font-weight: 500; color: var(--color-neutral-800, #2e3847); }
    .app-field__required { color: var(--color-danger-500, #c95a49); margin-left: 2px; }
    .app-input-wrap { position: relative; display: flex; align-items: center; }
    .app-input {
      width: 100%; padding: 8px 12px; font-size: var(--font-size-body, 0.9375rem); font-family: inherit;
      background: var(--color-neutral-50, #f8faff); color: var(--color-neutral-900, #141b27);
      border: 1px solid var(--color-neutral-300, #d4deed);
      border-radius: var(--radius-md, 12px); outline: none; transition: border-color 0.15s, box-shadow 0.15s;
      /*
       * 去掉 UA 的 native chrome：Safari/旧 WebKit 会在 type=text 上
       * 画一层系统边框，导致我们设的 border-color 在"看起来"像没生效
       * （实际是被原生描边覆盖）。统一 reset 掉，让下面的 branch 样式
       * 永远胜出。
       */
      appearance: none;
      -webkit-appearance: none;
    }
    .app-input:hover:not(:disabled) { border-color: var(--color-neutral-400, #a7b3c4); }
    .app-input:focus-visible { border-color: var(--color-brand-500, #4f6df5); box-shadow: 0 0 0 3px var(--color-brand-100, #e2e8ff); }
    .app-input:disabled { opacity: 0.5; cursor: not-allowed; background: var(--color-neutral-100, #eff3f9); }
    .app-input--invalid { border-color: var(--color-danger-500, #c95a49); }
    .app-input--invalid:focus-visible { box-shadow: 0 0 0 3px var(--color-danger-100, #fbddd7); }
    .app-input--has-prefix { padding-left: 36px; }
    .app-input--has-suffix { padding-right: 36px; }
    .app-input-adorn {
      position: absolute; top: 50%; transform: translateY(-50%);
      color: var(--color-neutral-500, #7b8799); pointer-events: none; font-size: 0.875rem;
    }
    .app-input-adorn--prefix { left: 12px; }
    .app-input-adorn--suffix { right: 12px; }
    .app-field__helper { font-size: var(--font-size-caption, 0.75rem); color: var(--color-neutral-500, #7b8799); margin: 0; }
    .app-field__error { font-size: var(--font-size-caption, 0.75rem); color: var(--color-danger-600, #b64734); margin: 0; }

    /* ── comp.input.shellStyle ── */
    body[data-comp-input-shell-style='filled'] .app-input {
      background: var(--color-neutral-100, #eff3f9);
      border-color: transparent;
    }
    body[data-comp-input-shell-style='filled'] .app-input:focus-visible {
      background: var(--color-neutral-50, #f8faff);
      border-color: var(--color-brand-500, #4f6df5);
    }
    body[data-comp-input-shell-style='embossed'] .app-input {
      background: var(--color-neutral-100, #eff3f9);
      border-color: var(--color-neutral-300, #d4deed);
      box-shadow: inset 0 2px 4px rgba(20,27,39,0.08);
    }
    /*
     * organic：AC 式输入框 —— 对齐 animal-island-ui 参考。
     * pill 外形 + 奶油底 + 细暖棕描边；bottom "well" 阴影（0 3px 0 neutral.300）
     * 给出轻微按压感；focus 用 warning.500 粗描边做黄色 ring（不是弥散 glow）。
     * 颜色全部走 tokens：模板供给时自动切；无模板时 fallback 到 AC 默认暖色。
     */
    body[data-comp-input-shell-style='organic'] .app-input {
      background: var(--comp-input-bg, #f0e8d8);
      color: var(--color-neutral-700, #725d42);
      border: 2px solid var(--comp-input-border, var(--color-neutral-400, #b8a788));
      border-radius: 999px;
      padding: 10px 18px;
      box-shadow: 0 3px 0 var(--color-neutral-300, #d2c1a4);
    }
    body[data-comp-input-shell-style='organic'] .app-input::placeholder {
      color: var(--color-neutral-500, #9f927d);
      opacity: 1;
    }
    body[data-comp-input-shell-style='organic'] .app-input:hover:not(:disabled) {
      border-color: var(--color-neutral-500, #9f927d);
    }
    /*
     * active / focus 必须排在 hover 之后：相同特异度下靠源顺序决出胜者，
     * 这样 hover+active 同时命中时用 active 的黄色描边，不会被 hover 的
     * 浅棕覆盖掉。focus-visible 与 active 视觉一致（typing 与 pressed 都
     * 是"正在交互"），避免出现 hover 黄边、focus 棕边的视觉错乱。
     */
    body[data-comp-input-shell-style='organic'] .app-input:active:not(:disabled),
    body[data-comp-input-shell-style='organic'] .app-input:focus-visible {
      border-color: var(--comp-input-border-focus, var(--color-warning-500, #f5c31c));
      border-width: 3px;
      padding: 9px 17px;
      box-shadow: 0 3px 0 var(--color-neutral-300, #d2c1a4);
    }
    body[data-comp-input-shell-style='organic'] .app-input--invalid {
      border-color: var(--color-danger-500, #e05a5a);
    }
    body[data-comp-input-shell-style='organic'] .app-input--has-prefix { padding-left: 40px; }
    body[data-comp-input-shell-style='organic'] .app-input--has-suffix { padding-right: 40px; }
    body[data-comp-input-shell-style='organic'] .app-input-adorn {
      color: var(--color-neutral-600, #826f57);
    }
  `;
    document.head.appendChild(s);
  }
  function createInput(options) {
    injectStyles4();
    const {
      id,
      label,
      type = "text",
      value,
      placeholder,
      required = false,
      disabled = false,
      invalid = false,
      helper,
      error,
      prefix,
      suffix,
      onChange
    } = options;
    const field = document.createElement("div");
    field.className = "app-field";
    field.setAttribute("data-rule-id", "components.input.text");
    const lbl = document.createElement("label");
    lbl.setAttribute("for", id);
    lbl.className = "app-field__label";
    lbl.textContent = label;
    if (required) {
      const req = document.createElement("span");
      req.className = "app-field__required";
      req.setAttribute("aria-hidden", "true");
      req.textContent = "*";
      lbl.appendChild(req);
    }
    field.appendChild(lbl);
    const wrap = document.createElement("div");
    wrap.className = "app-input-wrap";
    if (prefix) {
      const pfx = document.createElement("span");
      pfx.className = "app-input-adorn app-input-adorn--prefix";
      pfx.setAttribute("aria-hidden", "true");
      pfx.innerHTML = prefix;
      wrap.appendChild(pfx);
    }
    const input = document.createElement("input");
    input.id = id;
    input.type = type;
    const classes = ["app-input"];
    if (prefix) classes.push("app-input--has-prefix");
    if (suffix) classes.push("app-input--has-suffix");
    if (invalid) classes.push("app-input--invalid");
    input.className = classes.join(" ");
    if (value !== void 0) input.value = value;
    if (placeholder) input.placeholder = placeholder;
    if (required) {
      input.required = true;
      input.setAttribute("aria-required", "true");
    }
    if (disabled) input.disabled = true;
    if (invalid) input.setAttribute("aria-invalid", "true");
    const descIds = [];
    if (helper) descIds.push(`${id}-helper`);
    if (error) descIds.push(`${id}-error`);
    if (descIds.length) input.setAttribute("aria-describedby", descIds.join(" "));
    if (onChange) input.addEventListener("input", () => onChange(input.value));
    wrap.appendChild(input);
    if (suffix) {
      const sfx = document.createElement("span");
      sfx.className = "app-input-adorn app-input-adorn--suffix";
      sfx.setAttribute("aria-hidden", "true");
      sfx.innerHTML = suffix;
      wrap.appendChild(sfx);
    }
    field.appendChild(wrap);
    if (helper) {
      const helperEl = document.createElement("p");
      helperEl.id = `${id}-helper`;
      helperEl.className = "app-field__helper";
      helperEl.textContent = helper;
      field.appendChild(helperEl);
    }
    if (error) {
      const errorEl = document.createElement("p");
      errorEl.id = `${id}-error`;
      errorEl.className = "app-field__error";
      errorEl.setAttribute("role", "alert");
      errorEl.textContent = error;
      field.appendChild(errorEl);
    }
    return field;
  }

  // src/components/list-item.ts
  var _stylesInjected5 = false;
  function injectStyles5() {
    if (_stylesInjected5) return;
    _stylesInjected5 = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-list-item {
      display: flex; align-items: center; gap: 12px; padding: 10px 12px;
      border-radius: var(--radius-md, 12px); background: transparent;
      border: none; width: 100%; text-align: left; text-decoration: none;
      color: inherit; font-family: inherit; font-size: inherit; transition: background 0.12s;
    }
    .app-list-item--interactive { cursor: pointer; }
    .app-list-item--interactive:hover { background: var(--color-neutral-100, #eff3f9); }
    .app-list-item--selected { background: var(--color-brand-50, #eef2ff); color: var(--color-brand-700, #3f5ddd); }
    .app-list-item--selected:hover { background: var(--color-brand-100, #e2e8ff); }
    .app-list-item:focus-visible { outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; }
    .app-list-item__icon {
      width: 20px; height: 20px; flex-shrink: 0;
      display: flex; align-items: center; justify-content: center;
      color: var(--color-neutral-500, #7b8799);
    }
    .app-list-item__content { flex: 1; min-width: 0; }
    .app-list-item__title {
      font-size: var(--font-size-body, 0.9375rem); font-weight: 500;
      white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .app-list-item__description {
      font-size: var(--font-size-caption, 0.75rem); color: var(--color-neutral-500, #7b8799);
      margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .app-list-item__meta {
      font-size: var(--font-size-caption, 0.75rem); color: var(--color-neutral-400, #a7b3c4);
      flex-shrink: 0; white-space: nowrap;
    }
    .app-list-item__trailing { flex-shrink: 0; }
  `;
    document.head.appendChild(s);
  }
  function createListItem(options) {
    injectStyles5();
    const {
      title,
      meta,
      description,
      leadingIcon,
      trailingContent,
      selected = false,
      interactive = false,
      href,
      onClick
    } = options;
    const tag = href ? "a" : interactive || onClick ? "button" : "div";
    const el = document.createElement(tag);
    const classes = ["app-list-item"];
    if (interactive || href || onClick) classes.push("app-list-item--interactive");
    if (selected) classes.push("app-list-item--selected");
    el.className = classes.join(" ");
    el.setAttribute("data-rule-id", "components.list-item.default");
    if (href && el instanceof HTMLAnchorElement) el.href = href;
    if (el instanceof HTMLButtonElement) el.type = "button";
    if (selected) el.setAttribute("aria-selected", "true");
    if (onClick) el.addEventListener("click", onClick);
    if (leadingIcon) {
      const iconWrap = document.createElement("span");
      iconWrap.className = "app-list-item__icon";
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.innerHTML = leadingIcon;
      el.appendChild(iconWrap);
    }
    const content = document.createElement("div");
    content.className = "app-list-item__content";
    const titleEl = document.createElement("div");
    titleEl.className = "app-list-item__title";
    titleEl.textContent = title;
    content.appendChild(titleEl);
    if (description) {
      const descEl = document.createElement("div");
      descEl.className = "app-list-item__description";
      descEl.textContent = description;
      content.appendChild(descEl);
    }
    el.appendChild(content);
    if (meta) {
      const metaEl = document.createElement("span");
      metaEl.className = "app-list-item__meta";
      metaEl.textContent = meta;
      el.appendChild(metaEl);
    }
    if (trailingContent) {
      const trailing = document.createElement("div");
      trailing.className = "app-list-item__trailing";
      if (typeof trailingContent === "string") trailing.innerHTML = trailingContent;
      else trailing.appendChild(trailingContent);
      el.appendChild(trailing);
    }
    return el;
  }

  // src/components/modal.ts
  var _stylesInjected6 = false;
  function injectStyles6() {
    if (_stylesInjected6) return;
    _stylesInjected6 = true;
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("width", "0");
    svg.setAttribute("height", "0");
    svg.setAttribute("aria-hidden", "true");
    svg.style.position = "absolute";
    const defs = document.createElementNS(svgNS, "defs");
    const clip = document.createElementNS(svgNS, "clipPath");
    clip.setAttribute("id", "app-modal-organic-clip");
    clip.setAttribute("clipPathUnits", "objectBoundingBox");
    const path = document.createElementNS(svgNS, "path");
    path.setAttribute(
      "d",
      "M0.501,0.005 L0.501,0.005 L0.523,0.005 L0.549,0.006 C0.704,0.01,0.796,0.017,0.825,0.027 L0.827,0.028 C0.872,0.045,0.939,0.044,0.978,0.17 C1,0.254,1,0.365,0.99,0.505 L0.988,0.513 C0.979,0.558,0.971,0.598,0.965,0.633 C0.956,0.689,0.979,0.77,0.964,0.865 C0.953,0.928,0.921,0.966,0.869,0.979 C0.821,0.986,0.773,0.992,0.726,0.995 L0.712,0.996 L0.694,0.997 C0.648,1,0.586,1,0.507,1 L0.501,1 L0.464,1 C0.385,1,0.325,0.998,0.283,0.995 C0.234,0.992,0.184,0.987,0.133,0.979 C0.081,0.966,0.05,0.928,0.039,0.865 C0.023,0.77,0.047,0.689,0.037,0.633 C0.031,0.595,0.023,0.552,0.013,0.505 C-0.006,0.365,-0.002,0.254,0.024,0.17 C0.064,0.045,0.13,0.045,0.174,0.028 L0.175,0.028 C0.204,0.017,0.303,0.009,0.474,0.005 L0.501,0.005"
    );
    clip.appendChild(path);
    defs.appendChild(clip);
    svg.appendChild(defs);
    document.body.appendChild(svg);
    const s = document.createElement("style");
    s.textContent = `
    .app-modal-stage {
      position: relative;
      border-radius: var(--radius-lg, 16px);
      padding: 24px;
      background: var(--color-neutral-100, #eff3f9);
      border: 1px dashed var(--color-neutral-300, #d4deed);
      min-height: 280px;
      display: flex; align-items: center; justify-content: center;
      overflow: hidden;
    }
    .app-modal-stage__backdrop {
      position: absolute; inset: 0;
      background: rgba(15, 23, 42, 0.32);
      backdrop-filter: blur(2px);
    }
    .app-modal {
      position: relative; z-index: 1;
      width: min(440px, 100%);
      background: var(--sys-surface-raised);
      border-radius: var(--radius-lg, 16px);
      box-shadow: 0 20px 48px rgba(15, 23, 42, 0.22);
      padding: 20px 20px 16px;
      display: flex; flex-direction: column; gap: 12px;
    }
    .app-modal__title {
      margin: 0; font-size: 1.0625rem; font-weight: 600;
      color: var(--color-neutral-900, #141b27);
    }
    .app-modal__desc {
      margin: 0; font-size: var(--font-size-label, 0.875rem);
      color: var(--color-neutral-600, #516072); line-height: 1.5;
    }
    .app-modal__body { font-size: var(--font-size-label, 0.875rem); color: var(--color-neutral-700, #3a4555); }
    .app-modal__actions {
      display: flex; justify-content: flex-end; gap: 8px;
      margin-top: 4px; padding-top: 8px;
      border-top: 1px solid var(--color-neutral-200, #e7edf6);
    }

    /* ── comp.modal.frameStyle ── */
    body[data-comp-modal-frame-style='rect'] .app-modal { border-radius: 4px; }
    /*
     * organic：AC 式"云朵对话框"—— 照搬 animal-island-ui 的 clip-path 方案。
     * objectBoundingBox 让 path 坐标随 modal 自动缩放；奶油底色贴近 AC 配色。
     * drop-shadow 跟着 clip 后的 alpha 走，所以阴影是云朵形而不是矩形。
     */
    body[data-comp-modal-frame-style='organic'] .app-modal {
      /* 颜色走 tokens：模板供给时自动切；无模板时 fallback 到奶油色 */
      background: var(--comp-dialog-bg, #f7f3df);
      color: var(--color-neutral-700, #807359);
      border-radius: 0;
      box-shadow: none;
      clip-path: url(#app-modal-organic-clip);
      padding: 48px 48px 32px;
    }
    body[data-comp-modal-frame-style='organic'] .app-modal-stage {
      /* 暖棕 tint 贴合 animal-island shadow 语言（rgba(61,46,34,*)） */
      filter: drop-shadow(0 10px 16px rgba(61, 46, 34, 0.18));
    }
    body[data-comp-modal-frame-style='organic'] .app-modal__title,
    body[data-comp-modal-frame-style='organic'] .app-modal__desc,
    body[data-comp-modal-frame-style='organic'] .app-modal__body {
      color: inherit;
    }
    body[data-comp-modal-frame-style='organic'] .app-modal__actions {
      border-top: none;
    }
    body[data-theme='dark'][data-comp-modal-frame-style='organic'] .app-modal {
      background: #2a2f42;
      color: var(--sys-text-default);
    }
  `;
    document.head.appendChild(s);
  }
  function createModal(options, actions) {
    injectStyles6();
    const stage = document.createElement("div");
    stage.className = "app-modal-stage";
    stage.setAttribute("data-rule-id", "patterns.modal.stage");
    const backdrop = document.createElement("div");
    backdrop.className = "app-modal-stage__backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    stage.appendChild(backdrop);
    const modal = document.createElement("div");
    modal.className = "app-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("data-rule-id", "components.modal");
    const title = document.createElement("h3");
    title.className = "app-modal__title";
    title.textContent = options.title;
    modal.appendChild(title);
    if (options.description) {
      const desc = document.createElement("p");
      desc.className = "app-modal__desc";
      desc.textContent = options.description;
      modal.appendChild(desc);
    }
    if (options.body) {
      const body = document.createElement("div");
      body.className = "app-modal__body";
      if (typeof options.body === "string") body.innerHTML = options.body;
      else body.appendChild(options.body);
      modal.appendChild(body);
    }
    if (actions?.length) {
      const row2 = document.createElement("div");
      row2.className = "app-modal__actions";
      actions.forEach((a) => row2.appendChild(a));
      modal.appendChild(row2);
    }
    stage.appendChild(modal);
    return stage;
  }

  // src/components/spinner.ts
  var _stylesInjected7 = false;
  function injectStyles7() {
    if (_stylesInjected7) return;
    _stylesInjected7 = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-spinner {
      display: inline-flex; align-items: center; gap: 8px;
      color: var(--color-brand-500, #4f6df5);
      font-size: var(--font-size-caption, 0.75rem);
    }
    .app-spinner__ring {
      flex-shrink: 0; border-radius: 50%;
      border: 2px solid currentColor; border-top-color: transparent;
      animation: app-spinner-spin 0.7s linear infinite;
    }
    .app-spinner--sm .app-spinner__ring { width: 14px; height: 14px; }
    .app-spinner--md .app-spinner__ring { width: 20px; height: 20px; border-width: 2.5px; }
    .app-spinner--lg .app-spinner__ring { width: 28px; height: 28px; border-width: 3px; }
    .app-spinner__label { color: var(--color-neutral-600, #516072); }
    .app-spinner__sr {
      position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px;
      overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0;
    }
    @keyframes app-spinner-spin { to { transform: rotate(360deg); } }
  `;
    document.head.appendChild(s);
  }
  function createSpinner(options = {}) {
    injectStyles7();
    const { size = "md", label = "加载中", showLabel = false } = options;
    const el = document.createElement("span");
    el.className = `app-spinner app-spinner--${size}`;
    el.setAttribute("role", "status");
    el.setAttribute("data-rule-id", `components.spinner.${size}`);
    const ring = document.createElement("span");
    ring.className = "app-spinner__ring";
    ring.setAttribute("aria-hidden", "true");
    el.appendChild(ring);
    const text = document.createElement("span");
    text.className = showLabel ? "app-spinner__label" : "app-spinner__sr";
    text.textContent = label;
    el.appendChild(text);
    return el;
  }

  // src/components/tag.ts
  var _stylesInjected8 = false;
  function injectStyles8() {
    if (_stylesInjected8) return;
    _stylesInjected8 = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-tag {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 2px 8px; border-radius: 999px;
      font-size: var(--font-size-caption, 0.75rem); font-weight: 500;
      line-height: 1.5; white-space: nowrap;
      border: 1px solid transparent;
    }
    .app-tag__dot {
      width: 6px; height: 6px; border-radius: 50%;
      background: currentColor; opacity: 0.9;
    }
    .app-tag--neutral { background: var(--color-neutral-100, #eff3f9); color: var(--color-neutral-700, #3a4555); border-color: var(--color-neutral-200, #e7edf6); }
    .app-tag--brand   { background: var(--color-brand-50, #eef2ff);    color: var(--color-brand-700, #3f5ddd);    border-color: var(--color-brand-200, #c5d0ff); }
    .app-tag--success { background: var(--color-success-50, #ecfdf3);  color: var(--color-success-700, #027a48);  border-color: var(--color-success-200, #a6f4c5); }
    .app-tag--warning { background: var(--color-warning-50, #fef6e7);  color: var(--color-warning-700, #b54708);  border-color: var(--color-warning-200, #fcd9a2); }
    .app-tag--danger  { background: var(--color-danger-50, #fdecea);   color: var(--color-danger-700, #9f3524);   border-color: var(--color-danger-200, #f5b0a6); }
    .app-tag--info    { background: var(--color-info-50, #eff8ff);     color: var(--color-info-800, #0a5394);     border-color: var(--color-info-200, #b2ddff); }

    /* ── comp.tag.shape ── */
    body[data-comp-tag-shape='rect'] .app-tag { border-radius: 4px; }
    body[data-comp-tag-shape='ribbon'] .app-tag {
      border-radius: 0;
      padding-right: 14px;
      clip-path: polygon(0 0, 100% 0, calc(100% - 8px) 50%, 100% 100%, 0 100%);
    }

    /* ── comp.tag.style ── */
    body[data-comp-tag-style='flat'] .app-tag {
      background: transparent;
      border-color: transparent;
      padding-left: 0; padding-right: 0;
    }
    body[data-comp-tag-style='outlined'] .app-tag {
      background: transparent;
    }
    /*
     * sticker：手绘贴纸风 —— 2px dashed currentColor 描边、非对称椭圆圆角、
     * 2px 偏移的硬阴影模拟贴纸翘起；右上角一片斜向 🍃 贴纸角标（用
     * emoji 做，不依赖资源）。适合 tag / status / chip 这种"小块贴在面上"
     * 的场景，比把手绘语言铺到整条 banner 背景上更合适。
     */
    body[data-comp-tag-style='sticker'] .app-tag {
      position: relative;
      border: 1.5px dashed currentColor;
      border-radius: 14px 18px 16px 20px / 16px 14px 20px 16px;
      padding: 2px 10px 2px 10px;
      box-shadow: 1.5px 2px 0 rgba(0,0,0,0.08);
    }
    /* status 型 tag（带 dot）体量大一点，给 leaf 留位置 */
    body[data-comp-tag-style='sticker'] .app-tag:has(.app-tag__dot) {
      padding-right: 14px;
    }
    body[data-comp-tag-style='sticker'] .app-tag::after {
      content: '🍃';
      position: absolute;
      top: -8px; right: -4px;
      font-size: 12px;
      transform: rotate(22deg);
      filter: drop-shadow(0 1px 0 rgba(0,0,0,0.15));
      pointer-events: none;
      line-height: 1;
    }
    /* ribbon 形状下 clip-path 会裁掉 ::after，退化回无叶子；shape 胜于 style */
    body[data-comp-tag-shape='ribbon'][data-comp-tag-style='sticker'] .app-tag::after {
      display: none;
    }
  `;
    document.head.appendChild(s);
  }
  function createTag(options) {
    injectStyles8();
    const { label, variant = "neutral", dot = false } = options;
    const el = document.createElement("span");
    el.className = `app-tag app-tag--${variant}`;
    el.setAttribute("data-rule-id", `components.tag.${variant}`);
    if (dot) {
      const d = document.createElement("span");
      d.className = "app-tag__dot";
      d.setAttribute("aria-hidden", "true");
      el.appendChild(d);
    }
    const labelSpan = document.createElement("span");
    labelSpan.textContent = label;
    el.appendChild(labelSpan);
    return el;
  }

  // src/components/tooltip.ts
  var _stylesInjected9 = false;
  function injectStyles9() {
    if (_stylesInjected9) return;
    _stylesInjected9 = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-tooltip {
      position: relative;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: help;
      color: var(--color-neutral-700, #3a4555);
      font-size: var(--font-size-label, 0.875rem);
      border-bottom: 1px dashed var(--color-neutral-400, #a7b3c4);
      padding-bottom: 1px;
    }
    .app-tooltip__bubble {
      position: absolute;
      left: 50%;
      transform: translateX(-50%) translateY(-4px);
      bottom: calc(100% + 10px);
      padding: 8px 14px;
      border-radius: 6px;
      background: var(--color-neutral-800, #2e3847);
      color: #ffffff;
      font-size: var(--font-size-caption, 0.75rem);
      line-height: 1.4;
      white-space: nowrap;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      opacity: 0;
      pointer-events: none;
      transition: opacity 160ms ease, transform 160ms ease;
      z-index: 10;
    }
    .app-tooltip__bubble::after {
      /* 默认下箭头 */
      content: '';
      position: absolute;
      left: 50%;
      top: 100%;
      transform: translateX(-50%);
      border: 6px solid transparent;
      border-top-color: var(--color-neutral-800, #2e3847);
    }
    .app-tooltip:hover .app-tooltip__bubble,
    .app-tooltip:focus-within .app-tooltip__bubble {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }

    /* ── comp.tooltip.style = cloud：动森式有机云朵气泡 ── */
    body[data-comp-tooltip-style='cloud'] .app-tooltip__bubble {
      background: var(--color-warning-50, #fef6e7);
      color: var(--color-neutral-800, #2e3847);
      border-radius: 22px 28px 20px 30px / 26px 18px 30px 22px;
      padding: 10px 18px;
      box-shadow: 0 6px 0 rgba(0, 0, 0, 0.08), 0 12px 24px rgba(107, 75, 40, 0.18);
      font-weight: 500;
    }
    body[data-comp-tooltip-style='cloud'] .app-tooltip__bubble::after {
      /*
       * 云朵尾巴 —— 用 3 层 radial-gradient 直接在同一 ::after 上画 3 颗独立
       * 渐缩圆珠，不用 box-shadow 方案，避免 spread/偏移被 clip 裁掉。
       * 容器 44×32，从右上（最大 7px）到左下（最小 3px）逐渐缩小。
       * filter: drop-shadow 让 3 颗圆共享一层统一的纸面投影。
       */
      content: '';
      position: absolute;
      left: 50%;
      top: 100%;
      width: 44px; height: 32px;
      border: none;
      border-radius: 0;
      background:
        radial-gradient(circle 7px at 34px 6px,  var(--color-warning-50, #fef6e7) 99%, transparent 100%),
        radial-gradient(circle 5px at 20px 16px, var(--color-warning-50, #fef6e7) 99%, transparent 100%),
        radial-gradient(circle 3px at 8px  26px, var(--color-warning-50, #fef6e7) 99%, transparent 100%);
      background-repeat: no-repeat;
      transform: translate(-60%, -2px);
      filter: drop-shadow(0 2px 0 rgba(107, 75, 40, 0.18));
    }
    body[data-theme='dark'][data-comp-tooltip-style='cloud'] .app-tooltip__bubble {
      background: var(--color-neutral-700, #3a4555);
      color: var(--color-warning-50, #fef6e7);
    }
    body[data-theme='dark'][data-comp-tooltip-style='cloud'] .app-tooltip__bubble::after {
      background: var(--color-neutral-700, #3a4555);
      box-shadow: -10px 8px 0 -2px var(--color-neutral-700, #3a4555);
    }

    /* ── comp.tooltip.style = leaf：叶形缺口 + 虚线描边 ── */
    body[data-comp-tooltip-style='leaf'] .app-tooltip__bubble {
      background: var(--color-success-50, #ecfdf3);
      color: var(--color-success-800, #05603a);
      border: 2px dashed var(--color-success-700, #027a48);
      border-radius: 4px 28px 4px 28px;
      padding: 8px 16px;
      box-shadow: 0 3px 0 var(--color-success-200, #a6f4c5);
      font-weight: 500;
    }
    body[data-comp-tooltip-style='leaf'] .app-tooltip__bubble::after {
      /* 叶脉点缀 */
      content: '🍃';
      position: absolute;
      left: auto;
      right: -8px;
      top: -10px;
      transform: rotate(20deg);
      border: none;
      font-size: 16px;
    }
  `;
    document.head.appendChild(s);
  }
  function createTooltip(options) {
    injectStyles9();
    const { text, triggerLabel } = options;
    const wrap = document.createElement("span");
    wrap.className = "app-tooltip";
    wrap.tabIndex = 0;
    wrap.setAttribute("data-rule-id", "components.tooltip");
    const label = document.createElement("span");
    label.textContent = triggerLabel;
    wrap.appendChild(label);
    const bubble = document.createElement("span");
    bubble.className = "app-tooltip__bubble";
    bubble.setAttribute("role", "tooltip");
    bubble.textContent = text;
    wrap.appendChild(bubble);
    return wrap;
  }

  // src/components/icon.ts
  var ICON_PATHS = {
    check: {
      outline: "M5 12.5 L10 17.5 L19 7",
      handDrawn: "M4.7 12.7 C6 13.6 8.4 16.2 10.1 17.5 C12 16 15.2 10.8 19.3 6.8",
      filled: "M9.9 18.6 L4.1 13 L6.2 10.8 L9.9 14.4 L17.8 6.3 L19.9 8.4 Z"
    },
    close: {
      outline: "M6 6 L18 18 M18 6 L6 18",
      handDrawn: "M5.8 6.2 C9.8 10 13.7 14 18.2 17.8 M17.8 6.2 C13.5 10.4 9.2 14.3 5.9 18",
      filled: "M6.4 4.9 L12 10.5 L17.6 4.9 L19.1 6.4 L13.5 12 L19.1 17.6 L17.6 19.1 L12 13.5 L6.4 19.1 L4.9 17.6 L10.5 12 L4.9 6.4 Z"
    },
    plus: {
      outline: "M12 5 L12 19 M5 12 L19 12",
      handDrawn: "M12.1 4.9 C11.8 9.2 12.3 14.5 11.9 19.1 M4.8 12 C9.3 11.8 14.6 12.3 19.2 11.9",
      filled: "M10.5 4 L13.5 4 L13.5 10.5 L20 10.5 L20 13.5 L13.5 13.5 L13.5 20 L10.5 20 L10.5 13.5 L4 13.5 L4 10.5 L10.5 10.5 Z"
    },
    minus: {
      outline: "M5 12 L19 12",
      handDrawn: "M4.8 12 C9.3 11.7 14.6 12.4 19.2 12",
      filled: "M4 10.5 L20 10.5 L20 13.5 L4 13.5 Z"
    },
    "arrow-right": {
      outline: "M5 12 L19 12 M13 6 L19 12 L13 18",
      handDrawn: "M4.8 12 C9.3 11.8 14.5 12.3 19.1 12.1 M12.8 5.9 C14.8 8 17 10.2 19.2 12.1 C17.3 14.2 14.9 16.1 12.9 18.1",
      filled: "M4 10.5 L13 10.5 L13 6 L20 12 L13 18 L13 13.5 L4 13.5 Z"
    },
    "chevron-down": {
      outline: "M6 9 L12 15 L18 9",
      handDrawn: "M5.9 8.8 C8 10.5 10.1 13.3 12 15.3 C14.2 13.5 16 10.8 18.1 8.8",
      filled: "M6 9 L12 15 L18 9 L20 11 L12 19 L4 11 Z"
    },
    search: {
      outline: "M10.5 4 A6.5 6.5 0 1 1 10.5 17 A6.5 6.5 0 1 1 10.5 4 M15.5 15.5 L20 20",
      handDrawn: "M10.4 3.9 C14.5 4 17.2 6.9 17 10.5 C17.1 14.5 14 17.2 10.5 17 C6.6 17.1 4 14.1 4 10.5 C3.9 6.7 6.9 3.9 10.5 3.9 M15.6 15.4 C17 16.8 18.5 18.6 20.1 20.2",
      filled: "M10.5 3 A7.5 7.5 0 1 0 15.1 16.5 L19.3 20.7 L20.7 19.3 L16.5 15.1 A7.5 7.5 0 0 0 10.5 3 M10.5 5.5 A5 5 0 1 1 10.5 15.5 A5 5 0 1 1 10.5 5.5"
    },
    bell: {
      outline: "M12 4 C8.5 4 6 6.5 6 10 L6 14 L4.5 16.5 L19.5 16.5 L18 14 L18 10 C18 6.5 15.5 4 12 4 M10 19 C10 20.5 11 21 12 21 C13 21 14 20.5 14 19",
      handDrawn: "M12.1 3.9 C8.4 4.1 5.9 6.8 6 10.2 C5.9 11.7 6.1 13 5.9 14.1 C5.2 14.9 4.7 15.7 4.4 16.6 C9.4 16.5 14.5 16.4 19.6 16.5 C19.2 15.4 18.6 14.8 18.1 14 C17.9 12.5 18.1 11.3 18 10 C18.1 6.8 15.6 3.9 12 3.9 M9.9 19 C10 20.4 10.9 21.2 12 21.1 C13.2 21.1 14 20.4 14.1 19",
      filled: "M12 2.5 C8.4 2.5 5.5 5.4 5.5 9 L5.5 13.5 L3.5 16.5 C3.2 17 3.5 17.5 4 17.5 L20 17.5 C20.5 17.5 20.8 17 20.5 16.5 L18.5 13.5 L18.5 9 C18.5 5.4 15.6 2.5 12 2.5 Z M9 19 C9 20.7 10.3 22 12 22 C13.7 22 15 20.7 15 19 Z"
    },
    heart: {
      outline: "M12 20 C7 16 3 12.5 3 8.5 C3 6 5 4 7.5 4 C9.5 4 11 5 12 6.5 C13 5 14.5 4 16.5 4 C19 4 21 6 21 8.5 C21 12.5 17 16 12 20 Z",
      handDrawn: "M11.9 20.1 C7.3 16.2 3.1 13 2.9 8.7 C3 6.1 5 3.9 7.6 3.9 C9.6 4 11.1 5.1 11.9 6.6 C13 5.1 14.5 3.9 16.5 4 C19.2 3.9 21.1 6.2 21 8.5 C21.1 12.7 16.9 16.4 12 20.2 Z",
      filled: "M12 21 C6.5 16.5 2 12.5 2 8 C2 5 4.5 2.5 7.5 2.5 C9.5 2.5 11.2 3.5 12 5 C12.8 3.5 14.5 2.5 16.5 2.5 C19.5 2.5 22 5 22 8 C22 12.5 17.5 16.5 12 21 Z"
    },
    star: {
      outline: "M12 3 L14.5 9 L21 9.5 L16 14 L17.5 20.5 L12 17 L6.5 20.5 L8 14 L3 9.5 L9.5 9 Z",
      handDrawn: "M12.1 2.8 C13 4.9 13.8 7.3 14.7 9 C16.7 9.1 18.9 9.2 21.1 9.5 C19.3 11.2 17.5 12.6 15.9 14 C16.5 16.2 17 18.5 17.5 20.6 C15.7 19.3 13.8 18.1 12 17 C10.2 18.1 8.4 19.4 6.5 20.4 C7.1 18.2 7.6 16.3 8.1 14 C6.3 12.5 4.4 11 3 9.5 C5 9.2 7.3 9.1 9.4 8.9 C10.2 7 11.2 4.8 12 2.9 Z",
      filled: "M12 2 L14.9 8.6 L22 9.3 L16.5 14.2 L18.2 21.2 L12 17.5 L5.8 21.2 L7.5 14.2 L2 9.3 L9.1 8.6 Z"
    },
    info: {
      outline: "M12 3 A9 9 0 1 1 12 21 A9 9 0 1 1 12 3 M12 11 L12 16 M12 7.5 L12 8",
      handDrawn: "M12.1 2.9 C17.1 2.9 21.2 7.2 21 12 C21.1 17.2 16.8 21 12 21.1 C7.2 21.1 2.9 16.8 3 12 C2.9 7.3 7 3 12 3 M12 11 C11.9 13 12.1 14.5 12 16 M12 7.4 C12.2 7.7 11.8 8 12 8.2",
      filled: "M12 2 A10 10 0 1 0 12 22 A10 10 0 1 0 12 2 M11 10 L13 10 L13 17 L11 17 Z M12 6 A1.25 1.25 0 1 1 12 8.5 A1.25 1.25 0 1 1 12 6"
    },
    warning: {
      outline: "M12 3.5 L21 19 L3 19 Z M12 10 L12 14.5 M12 16.5 L12 17",
      handDrawn: "M12.1 3.4 C15.2 8.5 18.2 13.8 21.2 19.1 C15 19 9 19.1 2.8 19.1 C6 13.9 9 8.6 12 3.4 Z M12 10 C11.9 11.6 12.1 13 12 14.5 M12 16.4 C12.2 16.6 11.8 16.9 12 17.1",
      filled: "M12 2 L22 20 L2 20 Z M11 9 L13 9 L13 14.5 L11 14.5 Z M12 16 A1.25 1.25 0 1 1 12 18.5 A1.25 1.25 0 1 1 12 16"
    }
  };
  var SIZE_PX = {
    sm: 16,
    md: 20,
    lg: 28
  };
  var VARIANT_COLOR = {
    neutral: "currentColor",
    brand: "var(--color-brand-700, #2b45c2)",
    success: "var(--color-success-700, #027a48)",
    warning: "var(--color-warning-700, #b54708)",
    danger: "var(--color-danger-700, #9a3628)"
  };
  var _stylesInjected10 = false;
  function injectStyles10() {
    if (_stylesInjected10) return;
    _stylesInjected10 = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-icon {
      display: inline-block;
      vertical-align: middle;
      flex-shrink: 0;
      color: currentColor;
      /* hand-drawn 变体会覆写 transform，为稳定过渡预留 */
      transition: transform 120ms ease;
    }
    .app-icon__layer { display: none; }

    /* baseline: outline 图层 + 细描边 */
    body[data-comp-icon-style='outline'] .app-icon__layer--outline,
    .app-icon__layer--outline { display: inline; }
    .app-icon__layer--outline path {
      fill: none;
      stroke: currentColor;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    /* hand-drawn：切到 handDrawn 图层 + 粗笔触 + 微歪斜 */
    body[data-comp-icon-style='hand-drawn'] .app-icon__layer--outline { display: none; }
    body[data-comp-icon-style='hand-drawn'] .app-icon__layer--hand-drawn { display: inline; }
    body[data-comp-icon-style='hand-drawn'] .app-icon { transform: rotate(-2deg); }
    body[data-comp-icon-style='hand-drawn'] .app-icon--rot-plus { transform: rotate(2.5deg); }
    .app-icon__layer--hand-drawn path {
      fill: none;
      stroke: currentColor;
      stroke-width: 2.2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    /* filled：切到 filled 图层 + 去描边 */
    body[data-comp-icon-style='filled'] .app-icon__layer--outline { display: none; }
    body[data-comp-icon-style='filled'] .app-icon__layer--filled { display: inline; }
    .app-icon__layer--filled path {
      fill: currentColor;
      stroke: none;
    }
  `;
    document.head.appendChild(s);
  }
  function createIcon(options) {
    injectStyles10();
    const { name, size = "md", variant = "neutral", className, label } = options;
    const px = SIZE_PX[size];
    const paths = ICON_PATHS[name];
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(px));
    svg.setAttribute("height", String(px));
    svg.setAttribute("role", label ? "img" : "presentation");
    if (label) svg.setAttribute("aria-label", label);
    else svg.setAttribute("aria-hidden", "true");
    svg.classList.add("app-icon", `app-icon--${name}`, `app-icon--${size}`);
    if (className) svg.classList.add(className);
    if (name.length % 2 === 0) svg.classList.add("app-icon--rot-plus");
    svg.style.color = VARIANT_COLOR[variant];
    svg.setAttribute("data-icon-name", name);
    svg.setAttribute("data-rule-id", `components.icon.${name}`);
    appendLayer(svg, "outline", paths.outline);
    appendLayer(svg, "hand-drawn", paths.handDrawn);
    appendLayer(svg, "filled", paths.filled);
    return svg;
  }
  function appendLayer(svg, variant, d) {
    const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    g.setAttribute("class", `app-icon__layer app-icon__layer--${variant}`);
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    g.appendChild(path);
    svg.appendChild(g);
  }
  var ALL_ICON_NAMES = [
    "check",
    "close",
    "plus",
    "minus",
    "arrow-right",
    "chevron-down",
    "search",
    "bell",
    "heart",
    "star",
    "info",
    "warning"
  ];

  // src/pages/components.ts
  var _stylesInjected11 = false;
  function injectStyles11() {
    if (_stylesInjected11) return;
    _stylesInjected11 = true;
    const s = document.createElement("style");
    s.textContent = `
    .cx-page {
      padding: 32px 28px; display: flex; flex-direction: column; gap: 28px;
      /* 无 pattern.bg.page 时退化为 neutral-50；有 pattern 时穿透到 body 背景 */
      background: transparent;
      min-height: 100vh;
      color: var(--color-neutral-900, #141b27);
      position: relative;
    }
    /* pattern.decoration.cornerOrnament：右上角装饰资产（值为 none 时不渲染） */
    .cx-page::before {
      content: '';
      position: absolute; top: 16px; right: 16px;
      width: 72px; height: 72px;
      background-image: var(--pattern-decoration-corner, none);
      background-size: contain; background-repeat: no-repeat; background-position: right top;
      pointer-events: none;
      opacity: 0.85;
    }
    .cx-page__title {
      margin: 0; font-size: 1.5rem; font-weight: 700; letter-spacing: -0.01em;
    }
    .cx-page__subtitle {
      margin: 4px 0 0; font-size: var(--font-size-label, 0.875rem);
      color: var(--color-neutral-600, #516072);
    }
    .cx-section {
      display: flex; flex-direction: column; gap: 12px;
    }
    .cx-section__heading {
      display: flex; align-items: baseline; gap: 12px;
      padding-bottom: 8px;
      /* 优先用 pattern.divider.default；为 none 时回退到 neutral-200 实线 */
      border-bottom: var(--pattern-divider-default, 1px solid var(--color-neutral-200, #e7edf6));
    }
    .cx-section__title {
      margin: 0; font-size: 0.9375rem; font-weight: 600;
    }
    .cx-section__hint {
      margin: 0; font-size: var(--font-size-caption, 0.75rem);
      color: var(--color-neutral-500, #7b8799);
    }
    .cx-row {
      display: flex; flex-wrap: wrap; gap: 12px; align-items: center;
    }
    .cx-row--cards { align-items: stretch; }
    .cx-row--cards > * { flex: 1 1 220px; min-width: 200px; }
    .cx-stack {
      display: flex; flex-direction: column; gap: 12px;
    }
    .cx-grid-2 {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 16px; align-items: start;
    }
    .cx-swatch {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 6px 10px; border-radius: var(--radius-md, 12px);
      background: var(--color-neutral-100, #eff3f9);
      font-size: var(--font-size-caption, 0.75rem);
      color: var(--color-neutral-700, #3a4555);
      border: 1px solid var(--color-neutral-200, #e7edf6);
    }
    .cx-swatch__dot {
      width: 14px; height: 14px; border-radius: 4px; flex-shrink: 0;
      border: 1px solid rgba(0,0,0,0.08);
    }
    .cx-radius-demo {
      display: inline-flex; flex-direction: column; align-items: center; gap: 4px;
      font-size: var(--font-size-caption, 0.75rem);
      color: var(--color-neutral-600, #516072);
    }
    .cx-radius-box {
      width: 64px; height: 64px;
      background: var(--color-brand-500, #4f6df5);
    }
    .cx-space-demo {
      display: flex; align-items: flex-end; gap: 8px;
    }
    .cx-space-col {
      display: flex; flex-direction: column; align-items: center; gap: 6px;
      font-size: var(--font-size-caption, 0.75rem);
      color: var(--color-neutral-600, #516072);
    }
    .cx-space-bar {
      width: 28px; background: var(--color-brand-400, #738df5);
      border-radius: 4px;
    }
    /* Icon demo 专用网格 */
    .cx-icon-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      gap: 14px 16px;
    }
    .cx-icon-cell {
      display: flex; flex-direction: column; align-items: center; gap: 6px;
      padding: 14px 10px 10px;
      border-radius: var(--radius-md, 12px);
      background: var(--color-neutral-100, #eff3f9);
      border: 1px solid var(--color-neutral-200, #e7edf6);
      color: var(--color-neutral-700, #3a4555);
    }
    .cx-icon-cell__sizes {
      display: inline-flex; align-items: center; gap: 10px;
      color: var(--color-neutral-800, #2e3847);
    }
    .cx-icon-cell__name {
      font-size: var(--font-size-caption, 0.75rem);
      color: var(--color-neutral-600, #516072);
      font-family: var(--font-family-mono, ui-monospace);
    }
    .cx-icon-variants {
      display: flex; gap: 18px; flex-wrap: wrap; align-items: center;
      padding: 14px 16px;
      border-radius: var(--radius-md, 12px);
      background: var(--color-neutral-50, #f6f8fc);
      border: 1px dashed var(--color-neutral-300, #d4deed);
    }
    .cx-icon-variant {
      display: inline-flex; align-items: center; gap: 6px;
      font-size: var(--font-size-caption, 0.75rem);
      color: var(--color-neutral-700, #3a4555);
    }
    .cx-icon-section-inner {
      display: flex; flex-direction: column; gap: 14px;
    }
  `;
    document.head.appendChild(s);
  }
  function section(title, hint, body) {
    const wrap = document.createElement("section");
    wrap.className = "cx-section";
    const head = document.createElement("div");
    head.className = "cx-section__heading";
    const h = document.createElement("h2");
    h.className = "cx-section__title";
    h.textContent = title;
    const hintEl = document.createElement("p");
    hintEl.className = "cx-section__hint";
    hintEl.textContent = hint;
    head.appendChild(h);
    head.appendChild(hintEl);
    wrap.appendChild(head);
    wrap.appendChild(body);
    return wrap;
  }
  function row(...children) {
    const r = document.createElement("div");
    r.className = "cx-row";
    children.forEach((c) => {
      if (typeof c === "string") {
        const span = document.createElement("span");
        span.innerHTML = c;
        r.appendChild(span);
      } else {
        r.appendChild(c);
      }
    });
    return r;
  }
  function colorSwatch(label, varName, fallback) {
    const el = document.createElement("span");
    el.className = "cx-swatch";
    const dot = document.createElement("span");
    dot.className = "cx-swatch__dot";
    dot.style.background = `var(${varName}, ${fallback})`;
    el.appendChild(dot);
    const text = document.createElement("span");
    text.textContent = label;
    el.appendChild(text);
    return el;
  }
  function radiusDemo(label, radius) {
    const wrap = document.createElement("div");
    wrap.className = "cx-radius-demo";
    const box = document.createElement("div");
    box.className = "cx-radius-box";
    box.style.borderRadius = radius;
    const caption = document.createElement("span");
    caption.textContent = label;
    wrap.appendChild(box);
    wrap.appendChild(caption);
    return wrap;
  }
  function spaceDemo(label, heightPx) {
    const col = document.createElement("div");
    col.className = "cx-space-col";
    const bar = document.createElement("div");
    bar.className = "cx-space-bar";
    bar.style.height = `${heightPx}px`;
    col.appendChild(bar);
    const cap = document.createElement("span");
    cap.textContent = label;
    col.appendChild(cap);
    return col;
  }
  function buildIconDemo() {
    const wrap = document.createElement("div");
    wrap.className = "cx-icon-section-inner";
    const grid = document.createElement("div");
    grid.className = "cx-icon-grid";
    for (const name of ALL_ICON_NAMES) {
      const cell = document.createElement("div");
      cell.className = "cx-icon-cell";
      const sizes = document.createElement("div");
      sizes.className = "cx-icon-cell__sizes";
      sizes.appendChild(createIcon({ name, size: "sm" }));
      sizes.appendChild(createIcon({ name, size: "md" }));
      sizes.appendChild(createIcon({ name, size: "lg" }));
      cell.appendChild(sizes);
      const label = document.createElement("span");
      label.className = "cx-icon-cell__name";
      label.textContent = name;
      cell.appendChild(label);
      grid.appendChild(cell);
    }
    wrap.appendChild(grid);
    const variants = document.createElement("div");
    variants.className = "cx-icon-variants";
    const semanticVariants = [
      { v: "brand", name: "bell" },
      { v: "success", name: "check" },
      { v: "warning", name: "warning" },
      { v: "danger", name: "close" }
    ];
    for (const { v, name } of semanticVariants) {
      const item = document.createElement("span");
      item.className = "cx-icon-variant";
      item.appendChild(createIcon({ name, size: "lg", variant: v }));
      const txt = document.createElement("span");
      txt.textContent = `${v} · ${name}`;
      item.appendChild(txt);
      variants.appendChild(item);
    }
    wrap.appendChild(variants);
    return wrap;
  }
  function renderComponents(container) {
    injectStyles11();
    const page = document.createElement("div");
    page.className = "cx-page";
    const btnBody = document.createElement("div");
    btnBody.className = "cx-stack";
    btnBody.appendChild(row(
      createButton({ variant: "primary", label: "Primary" }),
      createButton({ variant: "secondary", label: "Secondary" }),
      createButton({ variant: "ghost", label: "Ghost" }),
      createButton({ variant: "destructive", label: "Delete" }),
      createButton({ variant: "primary", label: "Loading", loading: true }),
      createButton({ variant: "primary", label: "Disabled", disabled: true })
    ));
    btnBody.appendChild(row(
      createButton({ variant: "primary", size: "xs", label: "xs" }),
      createButton({ variant: "primary", size: "sm", label: "sm" }),
      createButton({ variant: "primary", size: "md", label: "md" })
    ));
    btnBody.appendChild(row(
      createButton({
        variant: "primary",
        label: "确认",
        leadingIcon: createIcon({ name: "check", size: "sm" })
      }),
      createButton({
        variant: "secondary",
        label: "下一步",
        trailingIcon: createIcon({ name: "arrow-right", size: "sm" })
      })
    ));
    page.appendChild(section("按钮 Button", "variant × size；Loading / Disabled 状态", btnBody));
    const tagBody = document.createElement("div");
    tagBody.className = "cx-stack";
    tagBody.appendChild(row(
      createTag({ label: "neutral", variant: "neutral" }),
      createTag({ label: "brand", variant: "brand" }),
      createTag({ label: "success", variant: "success" }),
      createTag({ label: "warning", variant: "warning" }),
      createTag({ label: "danger", variant: "danger" }),
      createTag({ label: "info", variant: "info" })
    ));
    tagBody.appendChild(row(
      createTag({ label: "运行中", variant: "success", dot: true }),
      createTag({ label: "等待审批", variant: "warning", dot: true }),
      createTag({ label: "失败", variant: "danger", dot: true }),
      createTag({ label: "草稿", variant: "neutral", dot: true })
    ));
    page.appendChild(section("标签 Tag / Status", "语义色 × dot 状态", tagBody));
    const loadBody = row(
      createSpinner({ size: "sm", label: "小加载" }),
      createSpinner({ size: "md", label: "加载中", showLabel: true }),
      createSpinner({ size: "lg", label: "大加载" }),
      createButton({ variant: "primary", label: "提交中", loading: true })
    );
    page.appendChild(section("加载 Loading", "Spinner 三档 + 按钮内联 loading", loadBody));
    const bannerBody = document.createElement("div");
    bannerBody.className = "cx-stack";
    bannerBody.appendChild(createBanner({
      variant: "info",
      title: "这是一条提示",
      description: "tip / info 用于中性信息，没有紧迫感但也不能忽略。"
    }));
    bannerBody.appendChild(createBanner({
      variant: "success",
      title: "保存成功",
      description: "你的更改已经自动写回草稿。"
    }));
    bannerBody.appendChild(createBanner({
      variant: "warning",
      title: "API 凭证即将过期",
      description: "请在 3 天内更新，否则同步会中断。",
      dismissible: true
    }));
    bannerBody.appendChild(createBanner({
      variant: "danger",
      title: "同步失败",
      description: "上次尝试连接服务器被拒绝，请检查网络或重新登录。"
    }));
    page.appendChild(section("反馈 Banner / Tip", "info / success / warning / danger 四档语义", bannerBody));
    const tooltipBody = row(
      createTooltip({ triggerLabel: "什么是能力证据", text: "由模型在对话中捕获的主动行为标记" }),
      createTooltip({ triggerLabel: "Draft vs Release", text: "草稿仅作者可见；发布后全域生效" }),
      createTooltip({ triggerLabel: "点我看说明", text: "形态由 comp.tooltip.style 决定（plain / cloud / leaf）" })
    );
    page.appendChild(section("气泡 Tooltip", "hover / focus 出现，comp.tooltip.style 决定形态", tooltipBody));
    page.appendChild(section(
      "图标 Icon",
      "12 基础图标 × 3 尺寸 × 5 语义色；comp.icon.style 决定形态（outline / hand-drawn / filled）",
      buildIconDemo()
    ));
    const formBody = document.createElement("div");
    formBody.className = "cx-grid-2";
    formBody.appendChild(createInput({
      id: "cx-email",
      label: "邮箱",
      type: "email",
      placeholder: "you@example.com",
      helper: "用于找回密码"
    }));
    formBody.appendChild(createInput({
      id: "cx-pass",
      label: "密码",
      type: "password",
      placeholder: "••••••••",
      helper: "至少 8 位，含大小写",
      required: true
    }));
    formBody.appendChild(createInput({
      id: "cx-phone",
      label: "手机号",
      type: "tel",
      placeholder: "1380000...",
      invalid: true,
      error: "请输入 11 位手机号"
    }));
    formBody.appendChild(createInput({
      id: "cx-company",
      label: "公司（已禁用）",
      disabled: true,
      value: "Xiaoqing Studio"
    }));
    page.appendChild(section("表单 Form", "Label + Helper + Error 三态；Input 正常 / invalid / disabled", formBody));
    const cardsRow = document.createElement("div");
    cardsRow.className = "cx-row cx-row--cards";
    cardsRow.appendChild(createCard({
      variant: "surface",
      header: { title: "Surface" },
      body: '<p style="margin:0;font-size:0.8125rem;color:var(--color-neutral-600,#516072);">常规内容卡片，默认质感。</p>'
    }));
    cardsRow.appendChild(createCard({
      variant: "subtle",
      header: { title: "Subtle" },
      body: '<p style="margin:0;font-size:0.8125rem;color:var(--color-neutral-600,#516072);">次要信息区，背景更轻。</p>'
    }));
    cardsRow.appendChild(createCard({
      variant: "soft",
      header: { title: "Soft" },
      body: '<p style="margin:0;font-size:0.8125rem;color:var(--color-neutral-600,#516072);">带品牌色 tint 的柔软卡片。</p>'
    }));
    page.appendChild(section("卡片 Card", "surface / subtle / soft 三种质感", cardsRow));
    const listBody = document.createElement("div");
    ["设计规范已更新", "新成员加入团队", "高优任务已分配"].forEach((t, i) => {
      listBody.appendChild(createListItem({
        title: t,
        description: ["Rulebook v2 正式发布", "designer@example.com", "移动端适配 · 截止本周"][i],
        meta: ["2 分钟前", "1 小时前", "昨天"][i],
        interactive: true
      }));
    });
    page.appendChild(section("列表 List", "可点击列表项，Title + Description + Meta", listBody));
    const modalBody = createModal(
      {
        title: "确认删除草稿？",
        description: "删除后无法恢复，但你可以重新从模板开始生成一份新的。",
        body: '<p style="margin:0;">草稿名称：<strong>生活整理 · warm</strong></p>'
      },
      [
        createButton({ variant: "ghost", size: "sm", label: "取消" }),
        createButton({ variant: "destructive", size: "sm", label: "删除" })
      ]
    );
    page.appendChild(section("对话框 Modal", 'role="dialog" + backdrop；真实打开态示例', modalBody));
    const tokensBody = document.createElement("div");
    tokensBody.className = "cx-grid-2";
    const colorBlock = document.createElement("div");
    colorBlock.className = "cx-stack";
    const colorTitle = document.createElement("p");
    colorTitle.className = "cx-section__hint";
    colorTitle.textContent = "品牌色阶（hover 卡片观察 ref.color.brand.*）";
    colorBlock.appendChild(colorTitle);
    const colorRow = document.createElement("div");
    colorRow.className = "cx-row";
    ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900"].forEach((k) => {
      colorRow.appendChild(colorSwatch(`brand.${k}`, `--color-brand-${k}`, "#4f6df5"));
    });
    colorBlock.appendChild(colorRow);
    tokensBody.appendChild(colorBlock);
    const radiusBlock = document.createElement("div");
    radiusBlock.className = "cx-stack";
    const radiusTitle = document.createElement("p");
    radiusTitle.className = "cx-section__hint";
    radiusTitle.textContent = "Radius 档位";
    radiusBlock.appendChild(radiusTitle);
    const radiusRow = document.createElement("div");
    radiusRow.className = "cx-row";
    radiusRow.appendChild(radiusDemo("sm", "var(--radius-sm, 8px)"));
    radiusRow.appendChild(radiusDemo("md", "var(--radius-md, 12px)"));
    radiusRow.appendChild(radiusDemo("lg", "var(--radius-lg, 16px)"));
    radiusRow.appendChild(radiusDemo("pill", "999px"));
    radiusBlock.appendChild(radiusRow);
    tokensBody.appendChild(radiusBlock);
    const spaceBlock = document.createElement("div");
    spaceBlock.className = "cx-stack";
    const spaceTitle = document.createElement("p");
    spaceTitle.className = "cx-section__hint";
    spaceTitle.textContent = "Spacing 档位（ref.spacing.1/2/3/4/6/8）";
    spaceBlock.appendChild(spaceTitle);
    const spaceRow = document.createElement("div");
    spaceRow.className = "cx-space-demo";
    [["1", 4], ["2", 8], ["3", 12], ["4", 16], ["6", 24], ["8", 32]].forEach(([label, h]) => {
      spaceRow.appendChild(spaceDemo(String(label), h));
    });
    spaceBlock.appendChild(spaceRow);
    tokensBody.appendChild(spaceBlock);
    page.appendChild(section("设计令牌 Tokens", "通过色阶 / 圆角 / 间距直观对比不同模板", tokensBody));
    container.appendChild(page);
  }

  // src/gallery.ts
  var pages = { components: renderComponents };
  var app = document.getElementById("app");
  var styles = document.createElement("style");
  document.head.append(styles);
  document.addEventListener("submit", (e) => e.preventDefault());
  var currentPage = "components";
  var ro = null;
  function notifyHeight() {
    if (currentPage !== "components") return;
    const h = Math.max(480, Math.ceil(app.scrollHeight + 24));
    try {
      window.parent.postMessage({ type: "xq-studio-height", height: h }, "*");
    } catch {
    }
  }
  function filter(query, categoryIndex) {
    if (currentPage !== "components") return;
    const q = query.trim().toLowerCase();
    const sections = [...document.querySelectorAll(".cx-section")];
    let visible = 0;
    sections.forEach((sec, idx) => {
      const matchCat = categoryIndex === "all" || String(idx) === categoryIndex;
      const text = (sec.textContent || "").toLowerCase();
      const matchQuery = !q || text.includes(q);
      const show = matchCat && matchQuery;
      sec.hidden = !show;
      if (show) visible++;
    });
    let empty = document.querySelector(".cx-empty");
    if (!visible) {
      if (!empty) {
        empty = document.createElement("div");
        empty.className = "cx-empty";
        empty.textContent = "没有找到匹配的组件，试试清空筛选或切换分类";
        app.querySelector(".cx-page")?.append(empty);
      }
      empty.hidden = false;
    } else if (empty) {
      empty.hidden = true;
    }
    requestAnimationFrame(notifyHeight);
  }
  function update(page, css, theme, density, scene = "blue") {
    currentPage = page;
    for (const el of [document.documentElement, document.body]) {
      el.dataset.theme = theme;
      el.dataset.density = density;
      el.dataset.page = page;
      el.dataset.scene = scene;
    }
    styles.textContent = base_default + "\n" + css;
    hydrateCompTokens();
    if (!app.hasChildNodes()) {
      pages[page](app);
      if (page === "components") {
        const dialog = document.createElement("dialog");
        const modal = document.querySelector(".app-modal-stage");
        const open = document.createElement("button");
        open.className = "app-button app-button--primary app-button--md";
        open.textContent = "打开交互对话框";
        open.onclick = () => dialog.showModal();
        modal.before(open);
        dialog.append(modal);
        modal.querySelectorAll("button").forEach((button) => button.onclick = () => dialog.close());
        document.body.append(dialog);
        const wideIndices = /* @__PURE__ */ new Set([2, 3, 4, 5, 6, 7, 10]);
        document.querySelectorAll(".cx-section").forEach((section2, index) => {
          section2.id = "group-" + index;
          section2.dataset.index = String(index + 1).padStart(2, "0");
          if (wideIndices.has(index)) section2.classList.add("cx-section--wide");
          const heading = section2.querySelector(".cx-section__heading");
          if (heading && !heading.querySelector(".cx-section__num")) {
            const badge = document.createElement("span");
            badge.className = "cx-section__num";
            badge.textContent = section2.dataset.index;
            heading.prepend(badge);
          }
          const children = [...section2.children].filter((el) => el !== heading && el.tagName !== "DETAILS");
          if (children.length && !section2.querySelector(".cx-stage")) {
            const stage = document.createElement("div");
            stage.className = "cx-stage";
            children.forEach((c) => stage.append(c));
            section2.append(stage);
          }
        });
        if (!ro && typeof ResizeObserver !== "undefined") {
          ro = new ResizeObserver(() => notifyHeight());
          ro.observe(app);
        }
        document.addEventListener("toggle", () => requestAnimationFrame(notifyHeight), true);
      }
    }
    requestAnimationFrame(notifyHeight);
  }
  return __toCommonJS(gallery_exports);
})();
