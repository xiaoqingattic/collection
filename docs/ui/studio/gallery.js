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
    update: () => update
  });

  // src/styles/base.css
  var base_default = "/* Preview Sandbox base reset — 真实 tokens.css 由 Phase 7 E 脚手架生成时注入 */\n\n*, *::before, *::after { box-sizing: border-box; }\nhtml, body { margin: 0; padding: 0; height: 100%; }\nbody {\n  font-family: var(--font-family-sans, system-ui, -apple-system, 'Segoe UI', 'PingFang SC', sans-serif);\n  background: #ffffff;\n  color: #1a1a1a;\n  -webkit-font-smoothing: antialiased;\n}\nbody[data-theme='dark'] {\n  background: #121318;\n  color: #f4f4f6;\n}\n#app { min-height: 100%; }\n/* density 乘数占位，P7-B / P7-C 组件 & demo 页会覆写具体实现 */\nbody[data-density='compact']     { --density-scale: 0.875; }\nbody[data-density='cozy']        { --density-scale: 1;     }\nbody[data-density='comfortable'] { --density-scale: 1.125; }\n\n/*\n * v1 → v2 token 名称兼容层\n *\n * sandbox 组件是用 v1 变量名（--color-*, --radius-*, --font-size-*）实现的；\n * 主应用注入的 tokens.css 则是 renderV2 输出的 v2 名（--ref-color-*,\n * --ref-radius-*, --ref-font-*-size）。没有这个 alias 块时，所有 var(--color-*)\n * 都会走硬编码 fallback，导致不同模板看上去一模一样。\n *\n * 规则：v1 名 fallback 到 v2 名，再 fallback 到默认色 —— 这样即使 tokens.css\n * 没加载成功，sandbox 仍能显示基线样式。\n */\n:root {\n  /* brand */\n  --color-brand-50: var(--sys-color-brand-primary-soft);\n  --color-brand-100: var(--ref-color-brand-100, #e2e8ff);\n  --color-brand-200: var(--ref-color-brand-200, #c5d0ff);\n  --color-brand-300: var(--ref-color-brand-300, #9aadff);\n  --color-brand-400: var(--ref-color-brand-400, #738df5);\n  --color-brand-500: var(--comp-button-primary-bg);\n  --color-brand-600: var(--sys-text-link);\n  --color-brand-700: var(--sys-text-link);\n  --color-brand-800: var(--ref-color-brand-800, #2f47a8);\n  --color-brand-900: var(--ref-color-brand-900, #1f2e70);\n  /* neutral */\n  --color-neutral-50: var(--sys-surface-page);\n  --color-neutral-100: var(--sys-surface-sunken);\n  --color-neutral-200: var(--sys-border-subtle);\n  --color-neutral-300: var(--sys-border-subtle);\n  --color-neutral-400: var(--sys-border-strong);\n  --color-neutral-500: var(--sys-text-muted);\n  --color-neutral-600: var(--sys-text-muted);\n  --color-neutral-700: var(--sys-text-default);\n  --color-neutral-800: var(--sys-text-default);\n  --color-neutral-900: var(--sys-text-default);\n  /* success / warning / danger / info */\n  --color-success-50:  var(--ref-color-success-50,  #ecfdf3);\n  --color-success-200: var(--ref-color-success-200, #a6f4c5);\n  --color-success-700: var(--ref-color-success-700, #027a48);\n  --color-success-800: var(--ref-color-success-800, #05603a);\n  --color-warning-50:  var(--ref-color-warning-50,  #fef6e7);\n  --color-warning-200: var(--ref-color-warning-200, #fcd9a2);\n  --color-warning-700: var(--ref-color-warning-700, #b54708);\n  --color-warning-800: var(--ref-color-warning-800, #93370d);\n  --color-danger-50:  var(--ref-color-danger-50,  #fdecea);\n  --color-danger-100: var(--ref-color-danger-100, #fad5d0);\n  --color-danger-200: var(--ref-color-danger-200, #f5b0a6);\n  --color-danger-500: var(--ref-color-danger-500, #c95a49);\n  --color-danger-600: var(--ref-color-danger-600, #b64734);\n  --color-danger-700: var(--ref-color-danger-700, #9f3524);\n  --color-danger-800: var(--ref-color-danger-800, #7b2618);\n  --color-info-50:  var(--ref-color-info-50,  #eff8ff);\n  --color-info-200: var(--ref-color-info-200, #b2ddff);\n  --color-info-800: var(--ref-color-info-800, #0a5394);\n  /* radius */\n  --radius-sm: var(--ref-radius-sm, 8px);\n  --radius-md: var(--ref-radius-md, 12px);\n  --radius-lg: var(--ref-radius-lg, 16px);\n  /* font-size */\n  --font-size-caption: var(--ref-font-caption-size, 0.75rem);\n  --font-size-label:   var(--ref-font-label-size,   0.875rem);\n  --font-size-body:    var(--ref-font-body-size,    0.9375rem);\n  --font-size-title:   var(--ref-font-title-size,   1.25rem);\n}\n\n/* ── comp.focus.ringStyle：全局聚焦圈分支 ── */\nbody[data-comp-focus-ring-style='dashed'] *:focus-visible {\n  outline-style: dashed !important;\n}\nbody[data-comp-focus-ring-style='glow'] *:focus-visible {\n  outline: none !important;\n  box-shadow: 0 0 0 3px var(--color-warning-200, #fcd9a2),\n              0 0 12px 2px var(--color-warning-200, #fcd9a2);\n}\n\n/* ── pattern 层：页面背景 / 分割线 / 角落装饰 ── */\nbody {\n  background: var(--pattern-bg-page, #ffffff);\n}\nbody[data-theme='dark'] {\n  background: var(--pattern-bg-page, #121318);\n}\n/* 分割线默认优先采用 pattern.divider.default，未声明时走 none（组件自己维持原 border） */\n:root { --sandbox-divider: var(--pattern-divider-default, none); }\n:root { --sandbox-divider-strong: var(--pattern-divider-strong, none); }\n\nbody,body[data-theme='dark'] {\n  background:var(--sys-surface-page);\n  color:var(--sys-text-default);\n}\nhtml { font-size:calc(100% * var(--density-font-scale,1)); }\nbody .cx-page { min-height:auto; padding:var(--ref-space-5); gap:var(--ref-space-6); }\n.cx-section__heading { flex-wrap:wrap; }\n.cx-section__title { white-space:nowrap; }\n.cx-grid-2 > * { min-width:0; }\nbody .cx-section { gap:var(--ref-space-4); }\nbody .cx-section__title { font-size:1.05rem; }\nbody .cx-section__hint { font-size:.84rem; }\nbody .cx-row, body .cx-stack { gap:var(--ref-space-3); }\nbody .app-button--primary { color:var(--comp-button-primary-text); }\nbody .app-modal, body .app-card--surface, body .login-card,\nbody .app-input, body .dash-sidebar { background:var(--sys-surface-raised); color:var(--sys-text-default); }\ndialog { padding:0; border:0; border-radius:var(--radius-lg); background:transparent; width:min(440px,95%); }\ndialog .app-modal-stage { padding:0; background:transparent; border:0; min-height:0; }\ndialog .app-modal-stage__backdrop { display:none; }\nbody .cx-section > .app-button { align-self:flex-start; }\ndialog::backdrop { background:var(--sys-surface-overlay); }\n@media(max-width:600px) {\n  body .cx-grid-2 { grid-template-columns:1fr; }\n  body .cx-page { padding:16px; }\n  body .cx-section__heading { gap:5px; }\n  body .cx-icon-grid { grid-template-columns:repeat(auto-fit,minmax(128px,1fr)); }\n  body .cx-space-demo { overflow:auto; }\n}\n\nbody .app-button--md { padding:var(--comp-button-padding-y) var(--comp-button-padding-x); }\nbody { font-size:var(--ref-font-body-size); }\nbody .cx-section { scroll-margin-top:16px; }\nbody .cx-section summary { font-size:.8rem; cursor:pointer; color:var(--sys-text-link); }\nbody .cx-section pre { white-space:pre-wrap; overflow-wrap:anywhere; background:var(--sys-surface-raised); padding:16px; border-radius:var(--radius-sm); }\nbody .app-tooltip { margin-inline-start:min(26vw,130px); }\n";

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
      background: var(--color-brand-500, #4f6df5); color: var(--comp-button-primary-text);
      border-color: var(--color-brand-500, #4f6df5);
    }
    .app-button--primary:hover:not(:disabled) { background: var(--comp-button-primary-bg-hover); border-color: var(--comp-button-primary-bg-hover); }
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
      background: var(--color-neutral-50, #f8faff);
      box-shadow: 0 1px 2px rgba(20,27,39,0.05), 0 2px 6px rgba(20,27,39,0.06);
    }
    .app-card--subtle { background: var(--color-neutral-100, #eff3f9); box-shadow: none; }
    .app-card--soft { background: rgba(79,109,245,0.04); border-color: rgba(79,109,245,0.15); }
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

  // src/pages/login.ts
  var _stylesInjected12 = false;
  function injectStyles12() {
    if (_stylesInjected12) return;
    _stylesInjected12 = true;
    const s = document.createElement("style");
    s.textContent = `
    .login-page {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      background: var(--color-neutral-50, #f8faff); padding: 24px;
    }
    .login-card {
      width: 100%; max-width: 420px;
      background: var(--sys-surface-raised); border: 1px solid var(--color-neutral-200, #e7edf6);
      border-radius: var(--radius-lg, 16px); padding: 40px;
      box-shadow: 0 4px 24px rgba(20,27,39,0.08);
    }
    body[data-theme='dark'] .login-card { background: var(--sys-surface-raised); border-color: rgba(255,255,255,0.08); }
    .login-brand { display: flex; align-items: center; gap: 10px; margin-bottom: 32px; }
    .login-brand__logo {
      width: 36px; height: 36px; border-radius: 10px; flex-shrink: 0;
      background: var(--color-brand-500, #4f6df5); display: flex; align-items: center; justify-content: center;
      color: #fff; font-size: 1rem; font-weight: 700;
    }
    .login-brand__name { font-size: 1.0625rem; font-weight: 700; color: var(--color-neutral-900, #141b27); }
    .login-heading { font-size: 1.375rem; font-weight: 700; color: var(--color-neutral-900, #141b27); margin: 0 0 6px; }
    .login-subheading { font-size: 0.875rem; color: var(--color-neutral-500, #7b8799); margin: 0 0 28px; }
    .login-form { display: flex; flex-direction: column; gap: 16px; }
    .login-form-meta {
      display: flex; justify-content: space-between; align-items: center; margin-top: -4px;
    }
    .login-remember {
      display: flex; align-items: center; gap: 6px;
      font-size: 0.875rem; color: var(--color-neutral-700, #516072); cursor: pointer;
    }
    .login-remember input[type=checkbox] {
      width: 16px; height: 16px; border-radius: 4px;
      accent-color: var(--color-brand-500, #4f6df5); cursor: pointer;
    }
    .login-forgot {
      font-size: 0.875rem; color: var(--color-brand-600, #4562ea);
      background: none; border: none; cursor: pointer; padding: 0; font-family: inherit;
      text-decoration: none;
    }
    .login-forgot:hover { text-decoration: underline; }
    .login-forgot:focus-visible {
      outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; border-radius: 4px;
    }
    .login-cta { margin-top: 4px; }
    .login-cta .app-button { width: 100%; justify-content: center; padding: 11px 16px; font-size: 0.9375rem; }
    .login-divider {
      display: flex; align-items: center; gap: 12px; margin: 20px 0;
      font-size: 0.75rem; color: var(--color-neutral-400, #a7b3c4);
    }
    .login-divider::before, .login-divider::after {
      content: ''; flex: 1; height: 1px; background: var(--color-neutral-200, #e7edf6);
    }
    .login-sso .app-button { width: 100%; justify-content: center; }
    .login-footer {
      margin-top: 20px; text-align: center;
      font-size: 0.8125rem; color: var(--color-neutral-500, #7b8799);
    }
    .login-footer-link {
      color: var(--color-brand-600, #4562ea); background: none; border: none;
      cursor: pointer; font-family: inherit; font-size: inherit; padding: 0; text-decoration: none;
    }
    .login-footer-link:hover { text-decoration: underline; }
    .login-footer-link:focus-visible { outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; border-radius: 4px; }
  `;
    document.head.appendChild(s);
  }
  function renderLogin(container) {
    injectStyles12();
    const page = document.createElement("div");
    page.className = "login-page";
    page.setAttribute("data-rule-id", "patterns.page.login");
    const card = document.createElement("div");
    card.className = "login-card";
    const brand = document.createElement("div");
    brand.className = "login-brand";
    const logo = document.createElement("div");
    logo.className = "login-brand__logo";
    logo.setAttribute("aria-hidden", "true");
    logo.textContent = "小";
    const brandName = document.createElement("span");
    brandName.className = "login-brand__name";
    brandName.textContent = "小晴设计工作台";
    brand.appendChild(logo);
    brand.appendChild(brandName);
    card.appendChild(brand);
    const h1 = document.createElement("h1");
    h1.className = "login-heading";
    h1.textContent = "欢迎回来";
    card.appendChild(h1);
    const sub = document.createElement("p");
    sub.className = "login-subheading";
    sub.textContent = "使用企业账号登录您的工作台";
    card.appendChild(sub);
    const form = document.createElement("form");
    form.className = "login-form";
    form.setAttribute("novalidate", "");
    form.setAttribute("aria-label", "账号登录表单");
    form.setAttribute("data-rule-id", "patterns.form.04a");
    form.appendChild(createInput({
      id: "login-email",
      label: "邮箱地址",
      type: "email",
      placeholder: "name@company.com",
      required: true,
      helper: "使用企业邮箱地址"
    }));
    form.appendChild(createInput({
      id: "login-password",
      label: "密码",
      type: "password",
      placeholder: "请输入密码",
      required: true
    }));
    const meta = document.createElement("div");
    meta.className = "login-form-meta";
    const rememberLabel = document.createElement("label");
    rememberLabel.className = "login-remember";
    rememberLabel.setAttribute("for", "login-remember");
    const rememberCb = document.createElement("input");
    rememberCb.type = "checkbox";
    rememberCb.id = "login-remember";
    const rememberText = document.createElement("span");
    rememberText.textContent = "记住我";
    rememberLabel.appendChild(rememberCb);
    rememberLabel.appendChild(rememberText);
    const forgotBtn = document.createElement("button");
    forgotBtn.type = "button";
    forgotBtn.className = "login-forgot";
    forgotBtn.textContent = "忘记密码？";
    meta.appendChild(rememberLabel);
    meta.appendChild(forgotBtn);
    form.appendChild(meta);
    const ctaWrap = document.createElement("div");
    ctaWrap.className = "login-cta";
    ctaWrap.appendChild(createButton({ variant: "primary", type: "submit", label: "登录" }));
    form.appendChild(ctaWrap);
    card.appendChild(form);
    const divider = document.createElement("div");
    divider.className = "login-divider";
    divider.setAttribute("aria-hidden", "true");
    divider.textContent = "或";
    card.appendChild(divider);
    const ssoWrap = document.createElement("div");
    ssoWrap.className = "login-sso";
    const ssoBtn = createButton({ variant: "secondary", type: "button", label: "使用 SSO 单点登录" });
    ssoWrap.appendChild(ssoBtn);
    card.appendChild(ssoWrap);
    const footer = document.createElement("p");
    footer.className = "login-footer";
    const footerText = document.createTextNode("还没有账号？");
    const trialBtn = document.createElement("button");
    trialBtn.type = "button";
    trialBtn.className = "login-footer-link";
    trialBtn.textContent = "申请免费试用";
    footer.appendChild(footerText);
    footer.appendChild(trialBtn);
    card.appendChild(footer);
    page.appendChild(card);
    container.appendChild(page);
  }

  // src/components/nav.ts
  var _stylesInjected13 = false;
  function injectStyles13() {
    if (_stylesInjected13) return;
    _stylesInjected13 = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-nav--rail ul { list-style: none; margin: 0; padding: 4px; display: flex; flex-direction: column; gap: 2px; }
    .app-nav--rail .app-nav__item {
      display: flex; align-items: center; gap: 10px; padding: 10px 12px;
      border-radius: var(--radius-md, 12px); text-decoration: none;
      color: var(--color-neutral-700, #516072); font-size: var(--font-size-label, 0.875rem);
      font-weight: 500; cursor: pointer; transition: background 0.15s; background: none; border: none; width: 100%; text-align: left; font-family: inherit;
    }
    .app-nav--rail .app-nav__item:hover:not([aria-disabled='true']) { background: var(--color-neutral-100, #eff3f9); }
    .app-nav--rail .app-nav__item[aria-current='page'] {
      background: var(--color-brand-50, #eef2ff); color: var(--color-brand-600, #4562ea);
      box-shadow: inset 2px 0 0 var(--color-brand-500, #4f6df5);
    }
    .app-nav--tabs { border-bottom: 1px solid var(--color-neutral-200, #e7edf6); }
    .app-nav--tabs ul { list-style: none; margin: 0; padding: 0; display: flex; gap: 0; }
    .app-nav--tabs .app-nav__item {
      padding: 8px 16px; text-decoration: none; color: var(--color-neutral-600, #626d7e);
      font-size: var(--font-size-label, 0.875rem); font-weight: 500; cursor: pointer;
      border-bottom: 2px solid transparent; transition: color 0.15s; background: none; border-left: none; border-right: none; border-top: none; font-family: inherit;
    }
    .app-nav--tabs .app-nav__item:hover:not([aria-disabled='true']) { color: var(--color-neutral-800, #2e3847); }
    .app-nav--tabs .app-nav__item[aria-current='page'] { color: var(--color-brand-600, #4562ea); border-bottom-color: var(--color-brand-500, #4f6df5); }
    .app-nav--breadcrumb ol { list-style: none; margin: 0; padding: 0; display: flex; align-items: center; flex-wrap: wrap; gap: 4px; }
    .app-nav--breadcrumb li { display: flex; align-items: center; gap: 4px; }
    .app-nav--breadcrumb .app-nav__item { text-decoration: none; color: var(--color-neutral-600, #626d7e); font-size: var(--font-size-label, 0.875rem); background: none; border: none; cursor: pointer; font-family: inherit; padding: 0; }
    .app-nav--breadcrumb .app-nav__item:hover { color: var(--color-neutral-800, #2e3847); text-decoration: underline; }
    .app-nav--breadcrumb .app-nav__item[aria-current='location'] { color: var(--color-neutral-900, #141b27); font-weight: 500; cursor: default; }
    .app-nav--breadcrumb .app-nav__sep { color: var(--color-neutral-400, #a7b3c4); font-size: 0.75rem; }
    .app-nav__item:focus-visible { outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; border-radius: var(--radius-sm, 8px); }
    .app-nav__item[aria-disabled='true'] { opacity: 0.4; pointer-events: none; }
    .app-nav__icon { width: 18px; height: 18px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; }

    /* ── comp.nav.itemStyle ── */
    body[data-comp-nav-item-style='lifted'] .app-nav--rail .app-nav__item[aria-current='page'] {
      background: var(--color-brand-50, #eef2ff);
      box-shadow: 0 3px 0 rgba(0,0,0,0.12), inset 0 0 0 1px var(--color-brand-200, #c5d0ff);
      transform: translateY(-1px);
    }
    body[data-comp-nav-item-style='lifted'] .app-nav--tabs .app-nav__item[aria-current='page'] {
      background: var(--color-brand-50, #eef2ff);
      border-radius: var(--radius-md, 12px) var(--radius-md, 12px) 0 0;
      box-shadow: 0 -2px 0 var(--color-brand-500, #4f6df5) inset;
      border-bottom-color: transparent;
    }
    body[data-comp-nav-item-style='underline'] .app-nav--rail .app-nav__item[aria-current='page'] {
      background: transparent;
      box-shadow: inset 0 -2px 0 var(--color-brand-500, #4f6df5);
      border-radius: 0;
    }
  `;
    document.head.appendChild(s);
  }
  function makeNavEl(item, isCurrent, isBreadcrumb, onNavigate) {
    const tag = item.href ? "a" : "button";
    const el = document.createElement(tag);
    el.className = "app-nav__item";
    if (item.href && el instanceof HTMLAnchorElement) el.href = item.href;
    if (el instanceof HTMLButtonElement) el.type = "button";
    if (isCurrent) el.setAttribute("aria-current", isBreadcrumb ? "location" : "page");
    if (item.disabled) el.setAttribute("aria-disabled", "true");
    if (item.icon) {
      const iconSpan = document.createElement("span");
      iconSpan.setAttribute("aria-hidden", "true");
      iconSpan.className = "app-nav__icon";
      iconSpan.innerHTML = item.icon;
      el.appendChild(iconSpan);
    }
    const labelSpan = document.createElement("span");
    labelSpan.textContent = item.label;
    el.appendChild(labelSpan);
    if (onNavigate) {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        onNavigate(item.id);
      });
    }
    return el;
  }
  function createNav(options) {
    injectStyles13();
    const { variant, items, currentId, ariaLabel, onNavigate } = options;
    const isBreadcrumb = variant === "breadcrumb";
    const nav = document.createElement("nav");
    nav.setAttribute("aria-label", ariaLabel);
    nav.className = `app-nav app-nav--${variant}`;
    nav.setAttribute("data-rule-id", `components.nav.${variant}`);
    const list = document.createElement(isBreadcrumb ? "ol" : "ul");
    items.forEach((item, idx) => {
      const li = document.createElement("li");
      if (isBreadcrumb && idx > 0) {
        const sep = document.createElement("span");
        sep.className = "app-nav__sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = "/";
        li.appendChild(sep);
      }
      li.appendChild(makeNavEl(item, item.id === currentId, isBreadcrumb, onNavigate));
      list.appendChild(li);
    });
    nav.appendChild(list);
    return nav;
  }

  // src/pages/dashboard.ts
  var _stylesInjected14 = false;
  function injectStyles14() {
    if (_stylesInjected14) return;
    _stylesInjected14 = true;
    const s = document.createElement("style");
    s.textContent = `
    .dash-shell { display: flex; min-height: 100vh; background: var(--color-neutral-50, #f8faff); }
    .dash-sidebar {
      width: 220px; flex-shrink: 0; background: var(--sys-surface-raised);
      border-right: 1px solid var(--color-neutral-200, #e7edf6);
      display: flex; flex-direction: column; padding: 16px 0;
    }
    body[data-theme='dark'] .dash-sidebar { background: var(--sys-surface-raised); border-right-color: rgba(255,255,255,0.06); }
    .dash-sidebar-brand {
      display: flex; align-items: center; gap: 10px; padding: 8px 16px 16px;
      border-bottom: 1px solid var(--color-neutral-200, #e7edf6); margin-bottom: 8px;
    }
    .dash-brand-logo {
      width: 32px; height: 32px; border-radius: 8px; flex-shrink: 0;
      background: var(--color-brand-500, #4f6df5); display: flex; align-items: center; justify-content: center;
      color: #fff; font-size: 0.875rem; font-weight: 700;
    }
    .dash-brand-name { font-size: 0.9375rem; font-weight: 700; color: var(--color-neutral-900, #141b27); }
    .dash-main { flex: 1; display: flex; flex-direction: column; padding: 32px; gap: 24px; min-width: 0; overflow: auto; }
    .dash-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
    .dash-header__text { flex: 1; }
    .dash-title { font-size: 1.375rem; font-weight: 700; color: var(--color-neutral-900, #141b27); margin: 0 0 4px; }
    .dash-subtitle { font-size: 0.8125rem; color: var(--color-neutral-500, #7b8799); margin: 0; }
    .dash-header__actions { display: flex; gap: 8px; flex-shrink: 0; padding-top: 4px; }
    .dash-stats-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 16px;
    }
    .dash-stat-value {
      font-size: 1.875rem; font-weight: 700; color: var(--color-neutral-900, #141b27); margin: 0 0 4px;
      line-height: 1;
    }
    .dash-stat-change { font-size: 0.75rem; margin: 0; }
    .dash-stat-change--up   { color: var(--color-success-700, #2d7d56); }
    .dash-stat-change--down { color: var(--color-danger-600, #b64734); }
    .dash-stat-change--neutral { color: var(--color-neutral-500, #7b8799); }
    .dash-content-row { display: flex; gap: 16px; align-items: flex-start; flex-wrap: wrap; }
    .dash-chart-card { flex: 1; min-width: 280px; }
    .dash-activity-card { width: 280px; flex-shrink: 0; }
    @media (max-width: 900px) {
      .dash-activity-card { width: 100%; }
    }
  `;
    document.head.appendChild(s);
  }
  function createBarChart() {
    const wrap = document.createElement("div");
    wrap.setAttribute("data-rule-id", "components.dataviz.bar");
    wrap.setAttribute("role", "img");
    wrap.setAttribute("aria-label", "近 7 天项目完成趋势柱状图：周一 5，周二 8，周三 3，周四 12，周五 9，周六 14，周日 7");
    const data = [5, 8, 3, 12, 9, 14, 7];
    const labels = ["周一", "周二", "周三", "周四", "周五", "周六", "周日"];
    const maxVal = Math.max(...data);
    const W = 400, H = 160;
    const BAR_W = 36, GAP = 12;
    const CHART_TOP = 20, LABEL_AREA = 28;
    const CHART_H = H - CHART_TOP - LABEL_AREA;
    const TOTAL_W = data.length * (BAR_W + GAP) - GAP;
    const X0 = (W - TOTAL_W) / 2;
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.setAttribute("width", "100%");
    svg.setAttribute("height", String(H));
    svg.style.display = "block";
    data.forEach((val, i) => {
      const barH = Math.max(val / maxVal * CHART_H, 4);
      const x = X0 + i * (BAR_W + GAP);
      const y = CHART_TOP + CHART_H - barH;
      const isCurrent = i === data.length - 1;
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", String(x));
      rect.setAttribute("y", String(y));
      rect.setAttribute("width", String(BAR_W));
      rect.setAttribute("height", String(barH));
      rect.setAttribute("rx", "6");
      rect.setAttribute("fill", isCurrent ? "var(--color-brand-300, #9aadff)" : "var(--color-brand-500, #4f6df5)");
      svg.appendChild(rect);
      const valText = document.createElementNS("http://www.w3.org/2000/svg", "text");
      valText.setAttribute("x", String(x + BAR_W / 2));
      valText.setAttribute("y", String(y - 5));
      valText.setAttribute("text-anchor", "middle");
      valText.setAttribute("font-size", "10");
      valText.setAttribute("font-weight", "600");
      valText.setAttribute("fill", "var(--color-neutral-600, #626d7e)");
      valText.textContent = String(val);
      svg.appendChild(valText);
      const dayText = document.createElementNS("http://www.w3.org/2000/svg", "text");
      dayText.setAttribute("x", String(x + BAR_W / 2));
      dayText.setAttribute("y", String(H - 6));
      dayText.setAttribute("text-anchor", "middle");
      dayText.setAttribute("font-size", "11");
      dayText.setAttribute("fill", "var(--color-neutral-500, #7b8799)");
      dayText.textContent = labels[i];
      svg.appendChild(dayText);
    });
    wrap.appendChild(svg);
    return wrap;
  }
  function renderDashboard(container) {
    injectStyles14();
    const shell = document.createElement("div");
    shell.className = "dash-shell";
    shell.setAttribute("data-rule-id", "patterns.page.app-shell");
    const sidebar = document.createElement("aside");
    sidebar.className = "dash-sidebar";
    sidebar.setAttribute("aria-label", "主导航侧边栏");
    const brandRow = document.createElement("div");
    brandRow.className = "dash-sidebar-brand";
    const logoEl = document.createElement("div");
    logoEl.className = "dash-brand-logo";
    logoEl.setAttribute("aria-hidden", "true");
    logoEl.textContent = "小";
    const nameEl = document.createElement("span");
    nameEl.className = "dash-brand-name";
    nameEl.textContent = "小晴";
    brandRow.appendChild(logoEl);
    brandRow.appendChild(nameEl);
    sidebar.appendChild(brandRow);
    sidebar.appendChild(createNav({
      variant: "rail",
      ariaLabel: "主菜单",
      currentId: "overview",
      items: [
        { id: "overview", label: "概览", icon: "▦" },
        { id: "projects", label: "项目", icon: "◻" },
        { id: "members", label: "成员", icon: "○" },
        { id: "reports", label: "报表", icon: "≡" },
        { id: "settings", label: "设置", icon: "⚙", disabled: true }
      ]
    }));
    const main = document.createElement("main");
    main.className = "dash-main";
    main.setAttribute("aria-label", "主内容区");
    main.id = "main-content";
    const header = document.createElement("div");
    header.className = "dash-header";
    const textGroup = document.createElement("div");
    textGroup.className = "dash-header__text";
    const h1 = document.createElement("h1");
    h1.className = "dash-title";
    h1.textContent = "概览";
    const subtitle = document.createElement("p");
    subtitle.className = "dash-subtitle";
    subtitle.textContent = "上次更新：今天 09:32";
    textGroup.appendChild(h1);
    textGroup.appendChild(subtitle);
    const actions = document.createElement("div");
    actions.className = "dash-header__actions";
    actions.appendChild(createButton({ variant: "secondary", size: "sm", label: "导出报告" }));
    actions.appendChild(createButton({ variant: "primary", size: "sm", label: "新建项目" }));
    header.appendChild(textGroup);
    header.appendChild(actions);
    main.appendChild(header);
    const statsGrid = document.createElement("div");
    statsGrid.className = "dash-stats-grid";
    const stats = [
      { title: "活跃项目", value: "24", change: "↑ +3 本周", trend: "up" },
      { title: "团队成员", value: "12", change: "本月无变化", trend: "neutral" },
      { title: "任务完成率", value: "87%", change: "↑ +5% 较上周", trend: "up" },
      { title: "待处理事项", value: "7", change: "↓ -2 较昨天", trend: "down" }
    ];
    stats.forEach((stat) => {
      statsGrid.appendChild(createCard({
        variant: "surface",
        header: { title: stat.title },
        body: `<p class="dash-stat-value">${stat.value}</p><p class="dash-stat-change dash-stat-change--${stat.trend}">${stat.change}</p>`
      }));
    });
    main.appendChild(statsGrid);
    const contentRow = document.createElement("div");
    contentRow.className = "dash-content-row";
    const chartCard = createCard({
      variant: "surface",
      header: { title: "项目完成趋势", meta: "近 7 天" },
      body: createBarChart()
    });
    chartCard.className += " dash-chart-card";
    contentRow.appendChild(chartCard);
    const activityList = document.createElement("div");
    activityList.setAttribute("aria-label", "最近动态列表");
    const activities = [
      { title: "设计规范已更新", description: "Rulebook v2 正式发布", meta: "2 分钟前" },
      { title: "新成员加入团队", description: "designer@example.com", meta: "1 小时前" },
      { title: "项目已完成", description: "产品路线图 2026", meta: "今天" },
      { title: "高优任务已分配", description: "移动端适配 · 截止本周", meta: "昨天" }
    ];
    activities.forEach((a) => activityList.appendChild(createListItem({ ...a, interactive: true })));
    const activityCard = createCard({
      variant: "surface",
      header: { title: "最近动态" },
      body: activityList
    });
    activityCard.className += " dash-activity-card";
    contentRow.appendChild(activityCard);
    main.appendChild(contentRow);
    main.appendChild(createBanner({
      variant: "warning",
      title: "API 凭证即将过期",
      description: "请在 3 天内更新 API 密钥，否则项目同步将中断。",
      dismissible: true
    }));
    shell.appendChild(sidebar);
    shell.appendChild(main);
    container.appendChild(shell);
  }

  // src/pages/list.ts
  var _stylesInjected15 = false;
  function injectStyles15() {
    if (_stylesInjected15) return;
    _stylesInjected15 = true;
    const s = document.createElement("style");
    s.textContent = `
    .list-page {
      min-height: 100vh; background: var(--color-neutral-50, #f8faff);
      padding: 32px; box-sizing: border-box;
    }
    .list-page-inner { max-width: 960px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px; }
    .list-header { display: flex; align-items: center; justify-content: space-between; gap: 16px; }
    .list-title { font-size: 1.375rem; font-weight: 700; color: var(--color-neutral-900, #141b27); margin: 0; }
    .list-subtitle { font-size: 0.8125rem; color: var(--color-neutral-500, #7b8799); margin: 4px 0 0; }
    .list-toolbar {
      display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
    }
    .list-toolbar .app-field { min-width: 220px; flex: 1; max-width: 360px; }
    .list-filter-btn {
      display: inline-flex; align-items: center; gap: 6px;
      padding: 8px 14px; background: var(--sys-surface-raised); border: 1px solid var(--color-neutral-300, #d4deed);
      border-radius: var(--radius-md, 12px); font-size: 0.875rem; font-weight: 500;
      color: var(--color-neutral-700, #516072); cursor: pointer; font-family: inherit;
      transition: background 0.12s; white-space: nowrap;
    }
    .list-filter-btn:hover { background: var(--color-neutral-100, #eff3f9); }
    .list-filter-btn:focus-visible { outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; }
    .list-filter-btn--active { background: var(--color-brand-50, #eef2ff); border-color: var(--color-brand-300, #9aadff); color: var(--color-brand-700, #3f5ddd); }
    .list-bulk-bar {
      display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
      background: var(--color-brand-50, #eef2ff); border: 1px solid var(--color-brand-200, #c5d0ff);
      border-radius: var(--radius-md, 12px); padding: 10px 16px;
    }
    .list-bulk-count {
      font-size: 0.875rem; font-weight: 600; color: var(--color-brand-700, #3f5ddd); margin-right: auto;
    }
    .list-table-card {
      background: var(--sys-surface-raised); border: 1px solid var(--color-neutral-200, #e7edf6);
      border-radius: var(--radius-lg, 16px); overflow: hidden;
    }
    body[data-theme='dark'] .list-table-card { background: var(--sys-surface-raised); border-color: rgba(255,255,255,0.08); }
    .list-table { width: 100%; border-collapse: collapse; font-size: var(--font-size-body, 0.9375rem); }
    .list-table thead { background: var(--color-neutral-50, #f8faff); }
    .list-table th {
      padding: 10px 14px; font-size: var(--font-size-label, 0.875rem); font-weight: 600;
      color: var(--color-neutral-600, #626d7e); text-align: left;
      border-bottom: 1px solid var(--color-neutral-200, #e7edf6); white-space: nowrap;
    }
    .list-table td {
      padding: 10px 14px; color: var(--color-neutral-800, #2e3847);
      border-bottom: 1px solid var(--color-neutral-100, #eff3f9); vertical-align: middle;
    }
    .list-table tbody tr:last-child td { border-bottom: none; }
    .list-table tbody tr:hover td { background: rgba(79,109,245,0.025); }
    .list-table tbody tr.list-row--selected td { background: var(--color-brand-50, #eef2ff); }
    .list-table th:first-child, .list-table td:first-child { width: 40px; padding-right: 0; }
    .list-cb { width: 16px; height: 16px; accent-color: var(--color-brand-500, #4f6df5); cursor: pointer; }
    .list-sort-btn {
      background: none; border: none; cursor: pointer; display: inline-flex; align-items: center;
      gap: 4px; font: inherit; font-size: 0.875rem; font-weight: 600; color: inherit; padding: 0;
    }
    .list-sort-btn:focus-visible { outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; border-radius: 4px; }
    .list-sort-icon { opacity: 0.35; font-size: 0.7em; }
    .list-sort-icon--active { opacity: 1; color: var(--color-brand-500, #4f6df5); }
    .list-status-badge {
      display: inline-flex; align-items: center; gap: 5px;
      padding: 3px 10px; border-radius: 999px; font-size: 0.75rem; font-weight: 500;
    }
    .list-status-badge--active   { background: var(--color-success-50, #eefaf2);  color: var(--color-success-700, #2d7d56); }
    .list-status-badge--pending  { background: var(--color-warning-50, #fff4de);  color: var(--color-warning-700, #7a4408); }
    .list-status-badge--inactive { background: var(--color-neutral-100, #eff3f9); color: var(--color-neutral-600, #626d7e); }
    .list-table-footer {
      display: flex; align-items: center; justify-content: space-between;
      padding: 12px 16px; border-top: 1px solid var(--color-neutral-100, #eff3f9);
      font-size: 0.8125rem; color: var(--color-neutral-500, #7b8799);
    }
    .list-page-nav { display: flex; gap: 6px; }
    .list-page-btn {
      width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;
      border-radius: var(--radius-sm, 8px); border: 1px solid var(--color-neutral-300, #d4deed);
      background: var(--sys-surface-raised); cursor: pointer; font-size: 0.8125rem; font-family: inherit;
      color: var(--color-neutral-700, #516072); transition: background 0.1s;
    }
    .list-page-btn:hover { background: var(--color-neutral-100, #eff3f9); }
    .list-page-btn--active { background: var(--color-brand-500, #4f6df5); border-color: var(--color-brand-500, #4f6df5); color: #fff; }
    .list-page-btn:focus-visible { outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; }
  `;
    document.head.appendChild(s);
  }
  var STATUS_LABELS = { active: "进行中", pending: "待开始", inactive: "已归档" };
  function renderList(container) {
    injectStyles15();
    const page = document.createElement("div");
    page.className = "list-page";
    page.setAttribute("data-rule-id", "patterns.page.list");
    const inner = document.createElement("div");
    inner.className = "list-page-inner";
    const header = document.createElement("div");
    header.className = "list-header";
    const titleGroup = document.createElement("div");
    const h1 = document.createElement("h1");
    h1.className = "list-title";
    h1.textContent = "项目列表";
    const subtitle = document.createElement("p");
    subtitle.className = "list-subtitle";
    subtitle.textContent = "共 12 个项目 · 3 个进行中";
    titleGroup.appendChild(h1);
    titleGroup.appendChild(subtitle);
    header.appendChild(titleGroup);
    header.appendChild(createButton({ variant: "primary", size: "sm", label: "+ 新建项目" }));
    inner.appendChild(header);
    const toolbar = document.createElement("div");
    toolbar.className = "list-toolbar";
    toolbar.setAttribute("data-rule-id", "patterns.search-filter");
    const searchWrap = document.createElement("div");
    searchWrap.style.cssText = "flex: 1; min-width: 200px; max-width: 340px;";
    searchWrap.appendChild(createInput({
      id: "list-search",
      label: "搜索项目",
      placeholder: "输入项目名称或负责人",
      prefix: "⌕"
    }));
    const searchLabel = searchWrap.querySelector("label");
    if (searchLabel) searchLabel.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;";
    toolbar.appendChild(searchWrap);
    const filterBtn = document.createElement("button");
    filterBtn.type = "button";
    filterBtn.className = "list-filter-btn list-filter-btn--active";
    filterBtn.textContent = "⊞ 进行中";
    filterBtn.setAttribute("aria-pressed", "true");
    toolbar.appendChild(filterBtn);
    const clearBtn = document.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "list-filter-btn";
    clearBtn.textContent = "全部";
    clearBtn.setAttribute("aria-pressed", "false");
    toolbar.appendChild(clearBtn);
    inner.appendChild(toolbar);
    const bulkBar = document.createElement("div");
    bulkBar.className = "list-bulk-bar";
    bulkBar.hidden = true;
    bulkBar.setAttribute("role", "toolbar");
    bulkBar.setAttribute("aria-label", "批量操作");
    bulkBar.setAttribute("data-rule-id", "patterns.bulk-action");
    const bulkCount = document.createElement("span");
    bulkCount.className = "list-bulk-count";
    bulkCount.setAttribute("aria-live", "polite");
    bulkCount.textContent = "已选 0 项";
    bulkBar.appendChild(bulkCount);
    bulkBar.appendChild(createButton({ variant: "secondary", size: "sm", label: "导出所选" }));
    bulkBar.appendChild(createButton({ variant: "destructive", size: "sm", label: "删除所选" }));
    inner.appendChild(bulkBar);
    const tableCard = document.createElement("div");
    tableCard.className = "list-table-card";
    tableCard.setAttribute("data-rule-id", "components.table.plain");
    const table = document.createElement("table");
    table.className = "list-table";
    table.setAttribute("aria-label", "项目列表");
    const thead = document.createElement("thead");
    const headerRow = document.createElement("tr");
    const rows = [
      { id: "r1", name: "产品路线图 2026", type: "规划", status: "active", owner: "小晴", updated: "刚刚" },
      { id: "r2", name: "移动端适配", type: "开发", status: "active", owner: "张三", updated: "1 小时前" },
      { id: "r3", name: "设计规范 v2", type: "设计", status: "active", owner: "李四", updated: "今天" },
      { id: "r4", name: "后端 API 文档", type: "文档", status: "pending", owner: "王五", updated: "昨天" },
      { id: "r5", name: "用户调研报告", type: "调研", status: "inactive", owner: "赵六", updated: "上周" }
    ];
    const selectedRows = /* @__PURE__ */ new Set();
    function updateBulkBar() {
      const n = selectedRows.size;
      bulkBar.hidden = n === 0;
      bulkCount.textContent = `已选 ${n} 项`;
    }
    const thCb = document.createElement("th");
    thCb.scope = "col";
    const selectAllCb = document.createElement("input");
    selectAllCb.type = "checkbox";
    selectAllCb.className = "list-cb";
    selectAllCb.setAttribute("aria-label", "全选");
    selectAllCb.addEventListener("change", () => {
      const checked = selectAllCb.checked;
      rows.forEach((r) => {
        if (checked) selectedRows.add(r.id);
        else selectedRows.delete(r.id);
      });
      table.querySelectorAll("tbody .list-cb").forEach((cb) => {
        cb.checked = checked;
      });
      table.querySelectorAll("tbody tr").forEach((tr) => {
        tr.classList.toggle("list-row--selected", checked);
      });
      updateBulkBar();
    });
    thCb.appendChild(selectAllCb);
    headerRow.appendChild(thCb);
    [
      { key: "name", title: "项目名称", sortable: true },
      { key: "type", title: "类型", sortable: false },
      { key: "status", title: "状态", sortable: false },
      { key: "owner", title: "负责人", sortable: false },
      { key: "updated", title: "更新时间", sortable: true }
    ].forEach((col) => {
      const th = document.createElement("th");
      th.scope = "col";
      if (col.sortable) {
        const sortBtn = document.createElement("button");
        sortBtn.type = "button";
        sortBtn.className = "list-sort-btn";
        sortBtn.textContent = col.title;
        const sortIcon = document.createElement("span");
        sortIcon.className = `list-sort-icon${col.key === "name" ? " list-sort-icon--active" : ""}`;
        sortIcon.setAttribute("aria-hidden", "true");
        sortIcon.textContent = col.key === "name" ? "↑" : "↕";
        sortBtn.appendChild(sortIcon);
        th.appendChild(sortBtn);
        th.setAttribute("aria-sort", col.key === "name" ? "ascending" : "none");
      } else {
        th.textContent = col.title;
      }
      headerRow.appendChild(th);
    });
    thead.appendChild(headerRow);
    table.appendChild(thead);
    const tbody = document.createElement("tbody");
    rows.forEach((row2) => {
      const tr = document.createElement("tr");
      tr.setAttribute("data-id", row2.id);
      const tdCb = document.createElement("td");
      const rowCb = document.createElement("input");
      rowCb.type = "checkbox";
      rowCb.className = "list-cb";
      rowCb.setAttribute("aria-label", `选择 ${row2.name}`);
      rowCb.addEventListener("change", () => {
        if (rowCb.checked) selectedRows.add(row2.id);
        else selectedRows.delete(row2.id);
        tr.classList.toggle("list-row--selected", rowCb.checked);
        selectAllCb.checked = selectedRows.size === rows.length;
        selectAllCb.indeterminate = selectedRows.size > 0 && selectedRows.size < rows.length;
        updateBulkBar();
      });
      tdCb.appendChild(rowCb);
      tr.appendChild(tdCb);
      const tdName = document.createElement("td");
      const nameLink = document.createElement("button");
      nameLink.type = "button";
      nameLink.style.cssText = "background:none;border:none;cursor:pointer;font:inherit;color:var(--color-brand-600,#4562ea);padding:0;font-weight:500;text-align:left;";
      nameLink.textContent = row2.name;
      nameLink.addEventListener("focus", () => {
      });
      nameLink.style.cssText += "outline:none;";
      nameLink.setAttribute("class", "");
      nameLink.addEventListener("focus", () => {
        nameLink.style.outline = "3px solid var(--color-brand-300,#9aadff)";
        nameLink.style.outlineOffset = "2px";
        nameLink.style.borderRadius = "4px";
      });
      nameLink.addEventListener("blur", () => {
        nameLink.style.outline = "";
      });
      tdName.appendChild(nameLink);
      tr.appendChild(tdName);
      const tdType = document.createElement("td");
      tdType.style.cssText = "color: var(--color-neutral-600, #626d7e); font-size: 0.875rem;";
      tdType.textContent = row2.type;
      tr.appendChild(tdType);
      const tdStatus = document.createElement("td");
      const badge = document.createElement("span");
      badge.className = `list-status-badge list-status-badge--${row2.status}`;
      badge.textContent = STATUS_LABELS[row2.status] ?? row2.status;
      tdStatus.appendChild(badge);
      tr.appendChild(tdStatus);
      const tdOwner = document.createElement("td");
      tdOwner.textContent = row2.owner;
      tr.appendChild(tdOwner);
      const tdUpdated = document.createElement("td");
      tdUpdated.style.cssText = "color: var(--color-neutral-500, #7b8799); font-size: 0.875rem;";
      tdUpdated.textContent = row2.updated;
      tr.appendChild(tdUpdated);
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    tableCard.appendChild(table);
    const tableFooter = document.createElement("div");
    tableFooter.className = "list-table-footer";
    tableFooter.setAttribute("aria-label", "分页");
    const pageInfo = document.createElement("span");
    pageInfo.textContent = "显示 1–5 条，共 12 条";
    tableFooter.appendChild(pageInfo);
    const pageNav = document.createElement("nav");
    pageNav.className = "list-page-nav";
    pageNav.setAttribute("aria-label", "分页导航");
    [
      { label: "‹", ariaLabel: "上一页", active: false },
      { label: "1", ariaLabel: "第 1 页", active: true },
      { label: "2", ariaLabel: "第 2 页", active: false },
      { label: "3", ariaLabel: "第 3 页", active: false },
      { label: "›", ariaLabel: "下一页", active: false }
    ].forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `list-page-btn${p.active ? " list-page-btn--active" : ""}`;
      btn.setAttribute("aria-label", p.ariaLabel);
      if (p.active) btn.setAttribute("aria-current", "page");
      btn.textContent = p.label;
      pageNav.appendChild(btn);
    });
    tableFooter.appendChild(pageNav);
    tableCard.appendChild(tableFooter);
    inner.appendChild(tableCard);
    page.appendChild(inner);
    container.appendChild(page);
  }

  // src/components/form-field.ts
  var _stylesInjected16 = false;
  function injectStyles16() {
    if (_stylesInjected16) return;
    _stylesInjected16 = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-form-field { display: flex; flex-direction: column; gap: 4px; }
    .app-form-field__label {
      font-size: var(--font-size-label, 0.875rem); font-weight: 500;
      color: var(--color-neutral-800, #2e3847);
    }
    .app-form-field__required { color: var(--color-danger-500, #c95a49); margin-left: 2px; }
    .app-form-field__helper {
      font-size: var(--font-size-caption, 0.75rem); color: var(--color-neutral-500, #7b8799); margin: 0;
    }
    .app-form-field__error {
      font-size: var(--font-size-caption, 0.75rem); color: var(--color-danger-600, #b64734); margin: 0;
    }
    .app-form-field--invalid .app-form-field__label { color: var(--color-danger-700, #8f3526); }
  `;
    document.head.appendChild(s);
  }
  function createFormField(options) {
    injectStyles16();
    const { id, label, required = false, helper, error, invalid = false, children } = options;
    const field = document.createElement("div");
    field.className = `app-form-field${invalid ? " app-form-field--invalid" : ""}`;
    field.setAttribute("data-rule-id", "components.form-field.default");
    const lbl = document.createElement("label");
    lbl.setAttribute("for", id);
    lbl.className = "app-form-field__label";
    lbl.textContent = label;
    if (required) {
      const req = document.createElement("span");
      req.className = "app-form-field__required";
      req.setAttribute("aria-hidden", "true");
      req.textContent = "*";
      lbl.appendChild(req);
    }
    field.appendChild(lbl);
    field.appendChild(children);
    if (helper && !error) {
      const helperEl = document.createElement("p");
      helperEl.id = `${id}-helper`;
      helperEl.className = "app-form-field__helper";
      helperEl.textContent = helper;
      field.appendChild(helperEl);
    }
    if (error) {
      const errorEl = document.createElement("p");
      errorEl.id = `${id}-error`;
      errorEl.className = "app-form-field__error";
      errorEl.setAttribute("role", "alert");
      errorEl.textContent = error;
      field.appendChild(errorEl);
    }
    return field;
  }

  // src/pages/detail.ts
  var _stylesInjected17 = false;
  function injectStyles17() {
    if (_stylesInjected17) return;
    _stylesInjected17 = true;
    const s = document.createElement("style");
    s.textContent = `
    .detail-page {
      min-height: 100vh; display: flex; background: var(--color-neutral-50, #f8faff);
    }
    /* Left list panel */
    .detail-left {
      width: 280px; flex-shrink: 0;
      border-right: 1px solid var(--color-neutral-200, #e7edf6);
      background: var(--sys-surface-raised); display: flex; flex-direction: column;
    }
    body[data-theme='dark'] .detail-left { background: var(--sys-surface-raised); border-right-color: rgba(255,255,255,0.08); }
    .detail-left-header {
      padding: 20px 16px 12px; border-bottom: 1px solid var(--color-neutral-100, #eff3f9);
    }
    .detail-left-title { font-size: 1rem; font-weight: 700; color: var(--color-neutral-900, #141b27); margin: 0 0 12px; }
    .detail-left-search .app-field { margin: 0; }
    .detail-list { flex: 1; overflow-y: auto; padding: 8px; }
    /* Right detail panel */
    .detail-right { flex: 1; display: flex; flex-direction: column; min-width: 0; overflow: auto; }
    .detail-right-header {
      display: flex; align-items: flex-start; justify-content: space-between; gap: 16px;
      padding: 28px 32px 20px; border-bottom: 1px solid var(--color-neutral-200, #e7edf6);
      background: var(--sys-surface-raised);
    }
    .detail-right-header__text { flex: 1; }
    .detail-item-title { font-size: 1.25rem; font-weight: 700; color: var(--color-neutral-900, #141b27); margin: 0 0 4px; }
    .detail-item-meta { font-size: 0.8125rem; color: var(--color-neutral-500, #7b8799); margin: 0; }
    .detail-right-header__actions { display: flex; gap: 8px; padding-top: 2px; }
    .detail-right-body { padding: 28px 32px; display: flex; flex-direction: column; gap: 24px; flex: 1; }
    .detail-meta-grid {
      display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 0;
      border: 1px solid var(--color-neutral-200, #e7edf6); border-radius: var(--radius-md, 12px); overflow: hidden;
      background: var(--sys-surface-raised);
    }
    .detail-meta-item {
      padding: 14px 18px; border-right: 1px solid var(--color-neutral-100, #eff3f9);
      border-bottom: 1px solid var(--color-neutral-100, #eff3f9);
    }
    .detail-meta-item:last-child { border-right: none; }
    .detail-meta-label { font-size: 0.75rem; color: var(--color-neutral-500, #7b8799); margin: 0 0 4px; }
    .detail-meta-value { font-size: 0.9375rem; font-weight: 500; color: var(--color-neutral-900, #141b27); margin: 0; }
    /* Drawer */
    .detail-drawer-overlay {
      position: fixed; inset: 0; background: rgba(20,27,39,0.35);
      opacity: 0; pointer-events: none; transition: opacity 0.25s; z-index: 200;
    }
    .detail-drawer-overlay--open { opacity: 1; pointer-events: auto; }
    .detail-drawer-panel {
      position: fixed; top: 0; right: 0; bottom: 0; width: 420px; max-width: 100vw;
      background: var(--sys-surface-raised); border-left: 1px solid var(--color-neutral-200, #e7edf6);
      box-shadow: -4px 0 24px rgba(20,27,39,0.10);
      transform: translateX(100%); transition: transform 0.28s cubic-bezier(0.4,0,0.2,1);
      z-index: 201; display: flex; flex-direction: column; overflow: hidden;
    }
    body[data-theme='dark'] .detail-drawer-panel { background: var(--sys-surface-raised); border-left-color: rgba(255,255,255,0.08); }
    .detail-drawer-panel--open { transform: translateX(0); }
    .detail-drawer-header {
      display: flex; align-items: center; justify-content: space-between;
      padding: 20px 24px; border-bottom: 1px solid var(--color-neutral-200, #e7edf6); flex-shrink: 0;
    }
    .detail-drawer-title { font-size: 1.0625rem; font-weight: 700; color: var(--color-neutral-900, #141b27); margin: 0; }
    .detail-drawer-close {
      width: 32px; height: 32px; display: flex; align-items: center; justify-content: center;
      background: none; border: none; cursor: pointer; font-size: 1.25rem; line-height: 1;
      color: var(--color-neutral-500, #7b8799); border-radius: var(--radius-sm, 8px);
      font-family: inherit; transition: background 0.1s;
    }
    .detail-drawer-close:hover { background: var(--color-neutral-100, #eff3f9); color: var(--color-neutral-800, #2e3847); }
    .detail-drawer-close:focus-visible { outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; }
    .detail-drawer-body { flex: 1; padding: 24px; overflow-y: auto; display: flex; flex-direction: column; gap: 18px; }
    .detail-drawer-footer {
      padding: 16px 24px; border-top: 1px solid var(--color-neutral-200, #e7edf6);
      display: flex; justify-content: flex-end; gap: 10px; flex-shrink: 0;
    }
    .app-select {
      width: 100%; padding: 8px 12px;
      font-size: var(--font-size-body, 0.9375rem); font-family: inherit;
      background: var(--color-neutral-50, #f8faff); color: var(--color-neutral-900, #141b27);
      border: 1px solid var(--color-neutral-300, #d4deed);
      border-radius: var(--radius-md, 12px); outline: none;
      transition: border-color 0.15s, box-shadow 0.15s; cursor: pointer;
    }
    .app-select:focus-visible {
      border-color: var(--color-brand-500, #4f6df5);
      box-shadow: 0 0 0 3px var(--color-brand-100, #e2e8ff);
    }
  `;
    document.head.appendChild(s);
  }
  var PROJECTS = [
    { id: "p1", title: "产品路线图 2026", description: "年度规划", owner: "小晴", status: "进行中", priority: "高", deadline: "2026-12-31", progress: "42%" },
    { id: "p2", title: "移动端适配", description: "响应式改造", owner: "张三", status: "进行中", priority: "高", deadline: "2026-05-15", progress: "67%" },
    { id: "p3", title: "设计规范 v2", description: "Rulebook 升级", owner: "李四", status: "审核中", priority: "中", deadline: "2026-04-30", progress: "88%" },
    { id: "p4", title: "后端 API 文档", description: "OpenAPI 3.0", owner: "王五", status: "待开始", priority: "低", deadline: "2026-06-01", progress: "0%" }
  ];
  function renderDetail(container) {
    injectStyles17();
    const page = document.createElement("div");
    page.className = "detail-page";
    page.setAttribute("data-rule-id", "patterns.page.list-detail");
    let selectedId = PROJECTS[0].id;
    const leftPanel = document.createElement("aside");
    leftPanel.className = "detail-left";
    leftPanel.setAttribute("aria-label", "项目列表");
    const leftHeader = document.createElement("div");
    leftHeader.className = "detail-left-header";
    const leftTitle = document.createElement("h1");
    leftTitle.className = "detail-left-title";
    leftTitle.textContent = "项目";
    leftHeader.appendChild(leftTitle);
    const searchWrap = document.createElement("div");
    searchWrap.className = "detail-left-search";
    searchWrap.appendChild(createInput({ id: "detail-search", label: "搜索项目", placeholder: "搜索…", prefix: "⌕" }));
    const sLabel = searchWrap.querySelector("label");
    if (sLabel) sLabel.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;";
    leftHeader.appendChild(searchWrap);
    leftPanel.appendChild(leftHeader);
    const listEl = document.createElement("nav");
    listEl.className = "detail-list";
    listEl.setAttribute("aria-label", "项目导航");
    const rightPanel = document.createElement("main");
    rightPanel.className = "detail-right";
    rightPanel.id = "detail-main";
    const overlay = document.createElement("div");
    overlay.className = "detail-drawer-overlay";
    overlay.setAttribute("aria-hidden", "true");
    const drawerPanel = document.createElement("div");
    drawerPanel.className = "detail-drawer-panel";
    drawerPanel.setAttribute("role", "dialog");
    drawerPanel.setAttribute("aria-modal", "true");
    drawerPanel.setAttribute("aria-labelledby", "drawer-title");
    drawerPanel.setAttribute("data-rule-id", "patterns.drawer.edit");
    function openDrawer() {
      overlay.classList.add("detail-drawer-overlay--open");
      drawerPanel.classList.add("detail-drawer-panel--open");
      overlay.removeAttribute("aria-hidden");
      const firstInput = drawerPanel.querySelector("input, select, button");
      if (firstInput) firstInput.focus();
    }
    function closeDrawer() {
      overlay.classList.remove("detail-drawer-overlay--open");
      drawerPanel.classList.remove("detail-drawer-panel--open");
      overlay.setAttribute("aria-hidden", "true");
    }
    overlay.addEventListener("click", closeDrawer);
    const drawerHeader = document.createElement("div");
    drawerHeader.className = "detail-drawer-header";
    const drawerTitleEl = document.createElement("h2");
    drawerTitleEl.id = "drawer-title";
    drawerTitleEl.className = "detail-drawer-title";
    drawerTitleEl.textContent = "编辑项目";
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "detail-drawer-close";
    closeBtn.setAttribute("aria-label", "关闭编辑面板");
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", closeDrawer);
    drawerHeader.appendChild(drawerTitleEl);
    drawerHeader.appendChild(closeBtn);
    drawerPanel.appendChild(drawerHeader);
    const drawerBody = document.createElement("div");
    drawerBody.className = "detail-drawer-body";
    drawerBody.appendChild(createInput({ id: "draw-name", label: "项目名称", required: true, value: "" }));
    drawerBody.appendChild(createInput({ id: "draw-owner", label: "负责人", required: true, value: "" }));
    drawerBody.appendChild(createInput({ id: "draw-deadline", label: "截止日期", type: "date", required: true }));
    const prioritySelect = document.createElement("select");
    prioritySelect.id = "draw-priority";
    prioritySelect.className = "app-select";
    ["高", "中", "低"].forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p;
      opt.textContent = p;
      prioritySelect.appendChild(opt);
    });
    drawerBody.appendChild(createFormField({ id: "draw-priority", label: "优先级", required: true, children: prioritySelect }));
    drawerPanel.appendChild(drawerBody);
    const drawerFooter = document.createElement("div");
    drawerFooter.className = "detail-drawer-footer";
    drawerFooter.appendChild(createButton({ variant: "ghost", type: "button", label: "取消", onClick: closeDrawer }));
    drawerFooter.appendChild(createButton({ variant: "primary", type: "button", label: "保存更改" }));
    drawerPanel.appendChild(drawerFooter);
    function renderRightPanel(project) {
      rightPanel.innerHTML = "";
      const rHeader = document.createElement("div");
      rHeader.className = "detail-right-header";
      const breadcrumbWrap = document.createElement("div");
      breadcrumbWrap.style.cssText = "display: flex; flex-direction: column; gap: 8px; flex: 1;";
      breadcrumbWrap.appendChild(createNav({
        variant: "breadcrumb",
        ariaLabel: "当前位置",
        currentId: "detail",
        items: [
          { id: "projects", label: "项目" },
          { id: "detail", label: project.title }
        ]
      }));
      const rHeaderText = document.createElement("div");
      rHeaderText.className = "detail-right-header__text";
      const rTitle = document.createElement("h2");
      rTitle.className = "detail-item-title";
      rTitle.textContent = project.title;
      const rMeta = document.createElement("p");
      rMeta.className = "detail-item-meta";
      rMeta.textContent = `负责人：${project.owner} · 截止：${project.deadline}`;
      rHeaderText.appendChild(rTitle);
      rHeaderText.appendChild(rMeta);
      breadcrumbWrap.appendChild(rHeaderText);
      const rActions = document.createElement("div");
      rActions.className = "detail-right-header__actions";
      rActions.appendChild(createButton({ variant: "secondary", size: "sm", label: "分享" }));
      rActions.appendChild(createButton({
        variant: "primary",
        size: "sm",
        label: "编辑",
        onClick: () => {
          const nameInput = drawerBody.querySelector("#draw-name");
          const ownerInput = drawerBody.querySelector("#draw-owner");
          if (nameInput) nameInput.value = project.title;
          if (ownerInput) ownerInput.value = project.owner;
          const pSelect = drawerBody.querySelector("#draw-priority");
          if (pSelect) pSelect.value = project.priority;
          openDrawer();
        }
      }));
      rHeader.appendChild(breadcrumbWrap);
      rHeader.appendChild(rActions);
      rightPanel.appendChild(rHeader);
      const rBody = document.createElement("div");
      rBody.className = "detail-right-body";
      const metaGrid = document.createElement("div");
      metaGrid.className = "detail-meta-grid";
      metaGrid.setAttribute("data-rule-id", "patterns.detail.meta-grid");
      [
        { label: "状态", value: project.status },
        { label: "优先级", value: project.priority },
        { label: "进度", value: project.progress },
        { label: "截止日期", value: project.deadline }
      ].forEach((item) => {
        const cell = document.createElement("div");
        cell.className = "detail-meta-item";
        const labelEl = document.createElement("p");
        labelEl.className = "detail-meta-label";
        labelEl.textContent = item.label;
        const valueEl = document.createElement("p");
        valueEl.className = "detail-meta-value";
        valueEl.textContent = item.value;
        cell.appendChild(labelEl);
        cell.appendChild(valueEl);
        metaGrid.appendChild(cell);
      });
      rBody.appendChild(metaGrid);
      const tabs = createNav({
        variant: "tabs",
        ariaLabel: "详情页标签",
        currentId: "overview",
        items: [
          { id: "overview", label: "概览" },
          { id: "history", label: "动态历史" },
          { id: "members", label: "成员（3）" }
        ]
      });
      rBody.appendChild(tabs);
      rBody.appendChild(createCard({
        variant: "subtle",
        header: { title: "项目描述" },
        body: `<p style="font-size:0.9375rem;color:var(--color-neutral-700,#516072);margin:0;line-height:1.6;">${project.description}。本项目旨在提升团队协作效率，建立统一的工作流规范，覆盖设计、开发与测试全链路。</p>`
      }));
      rightPanel.appendChild(rBody);
    }
    function buildList() {
      listEl.innerHTML = "";
      PROJECTS.forEach((project) => {
        const item = createListItem({
          title: project.title,
          description: project.description,
          meta: project.status,
          selected: project.id === selectedId,
          interactive: true,
          onClick: () => {
            selectedId = project.id;
            buildList();
            renderRightPanel(project);
          }
        });
        listEl.appendChild(item);
      });
    }
    buildList();
    leftPanel.appendChild(listEl);
    const initialProject = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];
    renderRightPanel(initialProject);
    page.appendChild(leftPanel);
    page.appendChild(rightPanel);
    document.body.appendChild(overlay);
    document.body.appendChild(drawerPanel);
    const observer = new MutationObserver(() => {
      if (!document.body.contains(page)) {
        overlay.remove();
        drawerPanel.remove();
        observer.disconnect();
      }
    });
    observer.observe(container, { childList: true });
    container.appendChild(page);
  }

  // src/pages/form.ts
  var _stylesInjected18 = false;
  function injectStyles18() {
    if (_stylesInjected18) return;
    _stylesInjected18 = true;
    const s = document.createElement("style");
    s.textContent = `
    .form-page {
      min-height: 100vh; background: var(--color-neutral-50, #f8faff);
      padding: 32px; box-sizing: border-box;
    }
    .form-page-inner { max-width: 720px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px; }
    .form-page-header { display: flex; flex-direction: column; gap: 4px; }
    .form-page-title { font-size: 1.375rem; font-weight: 700; color: var(--color-neutral-900, #141b27); margin: 0; }
    .form-page-desc { font-size: 0.875rem; color: var(--color-neutral-500, #7b8799); margin: 0; }
    .form-section {
      background: var(--sys-surface-raised); border: 1px solid var(--color-neutral-200, #e7edf6);
      border-radius: var(--radius-lg, 16px); padding: 24px;
      display: flex; flex-direction: column; gap: 20px;
    }
    body[data-theme='dark'] .form-section { background: var(--sys-surface-raised); border-color: rgba(255,255,255,0.08); }
    .form-section-heading {
      font-size: 1rem; font-weight: 600; color: var(--color-neutral-900, #141b27); margin: 0 0 4px;
      padding-bottom: 12px; border-bottom: 1px solid var(--color-neutral-100, #eff3f9);
    }
    .form-row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    @media (max-width: 540px) { .form-row-2 { grid-template-columns: 1fr; } }
    .app-select {
      width: 100%; padding: 8px 12px;
      font-size: var(--font-size-body, 0.9375rem); font-family: inherit;
      background: var(--color-neutral-50, #f8faff); color: var(--color-neutral-900, #141b27);
      border: 1px solid var(--color-neutral-300, #d4deed);
      border-radius: var(--radius-md, 12px); outline: none;
      transition: border-color 0.15s, box-shadow 0.15s; cursor: pointer;
    }
    .app-select:hover { border-color: var(--color-neutral-400, #a7b3c4); }
    .app-select:focus-visible {
      border-color: var(--color-brand-500, #4f6df5);
      box-shadow: 0 0 0 3px var(--color-brand-100, #e2e8ff);
    }
    .app-textarea {
      width: 100%; padding: 8px 12px; box-sizing: border-box;
      font-size: var(--font-size-body, 0.9375rem); font-family: inherit;
      background: var(--color-neutral-50, #f8faff); color: var(--color-neutral-900, #141b27);
      border: 1px solid var(--color-neutral-300, #d4deed);
      border-radius: var(--radius-md, 12px); outline: none; resize: vertical;
      transition: border-color 0.15s, box-shadow 0.15s;
    }
    .app-textarea:hover { border-color: var(--color-neutral-400, #a7b3c4); }
    .app-textarea:focus-visible {
      border-color: var(--color-brand-500, #4f6df5);
      box-shadow: 0 0 0 3px var(--color-brand-100, #e2e8ff);
    }
    .form-fieldset {
      border: 1px solid var(--color-neutral-200, #e7edf6);
      border-radius: var(--radius-md, 12px); padding: 16px 20px;
      margin: 0; display: flex; flex-direction: column; gap: 10px;
      background: var(--color-neutral-50, #f8faff);
    }
    .form-fieldset__legend {
      font-size: 0.875rem; font-weight: 600; color: var(--color-neutral-800, #2e3847); padding: 0 4px;
    }
    .form-checkbox-label {
      display: flex; align-items: center; gap: 10px; cursor: pointer;
      font-size: 0.875rem; color: var(--color-neutral-700, #516072);
      border-radius: var(--radius-sm, 8px); padding: 4px 2px;
    }
    .form-checkbox-label input[type=checkbox] {
      width: 16px; height: 16px; border-radius: 4px; flex-shrink: 0;
      accent-color: var(--color-brand-500, #4f6df5); cursor: pointer;
    }
    .form-checkbox-label:focus-within { outline: 3px solid var(--color-brand-300, #9aadff); outline-offset: 2px; }
    .form-actions {
      display: flex; justify-content: flex-end; gap: 10px; flex-wrap: wrap;
      padding: 16px 0 0; border-top: 1px solid var(--color-neutral-200, #e7edf6);
    }
    .form-error-count {
      font-size: 0.8125rem; color: var(--color-danger-700, #8f3526);
      background: var(--color-danger-50, #fdf1ef);
      border-radius: var(--radius-sm, 8px); padding: 2px 8px; font-weight: 500;
      align-self: center; margin-right: auto;
    }
  `;
    document.head.appendChild(s);
  }
  function renderForm(container) {
    injectStyles18();
    const page = document.createElement("div");
    page.className = "form-page";
    page.setAttribute("data-rule-id", "patterns.page.form");
    const inner = document.createElement("div");
    inner.className = "form-page-inner";
    inner.appendChild(createNav({
      variant: "breadcrumb",
      ariaLabel: "当前位置",
      currentId: "new-member",
      items: [
        { id: "home", label: "首页" },
        { id: "members", label: "成员管理" },
        { id: "new-member", label: "新增成员" }
      ]
    }));
    const pageHeader = document.createElement("div");
    pageHeader.className = "form-page-header";
    const h1 = document.createElement("h1");
    h1.className = "form-page-title";
    h1.textContent = "新增成员";
    const desc = document.createElement("p");
    desc.className = "form-page-desc";
    desc.textContent = "填写成员信息后发送邀请，成员接受后自动加入工作台。";
    pageHeader.appendChild(h1);
    pageHeader.appendChild(desc);
    inner.appendChild(pageHeader);
    inner.appendChild(createBanner({
      variant: "danger",
      title: "提交失败，请修正以下错误",
      description: "手机号格式不正确。请检查并重新填写。",
      dismissible: false
    }));
    const sec1 = document.createElement("section");
    sec1.className = "form-section";
    sec1.setAttribute("aria-labelledby", "sec1-heading");
    sec1.setAttribute("data-rule-id", "patterns.form.04a-section");
    const sec1Heading = document.createElement("h2");
    sec1Heading.id = "sec1-heading";
    sec1Heading.className = "form-section-heading";
    sec1Heading.textContent = "基本信息";
    sec1.appendChild(sec1Heading);
    sec1.appendChild(createInput({
      id: "f-name",
      label: "姓名",
      placeholder: "请输入真实姓名",
      required: true,
      value: "张晓明"
    }));
    const row1 = document.createElement("div");
    row1.className = "form-row-2";
    row1.appendChild(createInput({
      id: "f-email",
      label: "邮箱地址",
      type: "email",
      placeholder: "name@company.com",
      required: true,
      value: "zhang@company.com",
      helper: "邀请链接将发送至此邮箱"
    }));
    row1.appendChild(createInput({
      id: "f-phone",
      label: "手机号",
      type: "tel",
      placeholder: "138 0000 0000",
      required: true,
      value: "1380000",
      invalid: true,
      error: "手机号格式不正确，请输入 11 位有效手机号"
    }));
    sec1.appendChild(row1);
    inner.appendChild(sec1);
    const sec2 = document.createElement("section");
    sec2.className = "form-section";
    sec2.setAttribute("aria-labelledby", "sec2-heading");
    const sec2Heading = document.createElement("h2");
    sec2Heading.id = "sec2-heading";
    sec2Heading.className = "form-section-heading";
    sec2Heading.textContent = "组织信息";
    sec2.appendChild(sec2Heading);
    const row2 = document.createElement("div");
    row2.className = "form-row-2";
    const deptSelect = document.createElement("select");
    deptSelect.id = "f-dept";
    deptSelect.className = "app-select";
    deptSelect.setAttribute("aria-required", "true");
    ["设计部门", "工程部门", "产品部门", "市场部门", "运营部门"].forEach((d, i) => {
      const opt = document.createElement("option");
      opt.value = String(i + 1);
      opt.textContent = d;
      if (i === 0) opt.selected = true;
      deptSelect.appendChild(opt);
    });
    row2.appendChild(createFormField({
      id: "f-dept",
      label: "所属部门",
      required: true,
      children: deptSelect
    }));
    const roleSelect = document.createElement("select");
    roleSelect.id = "f-role";
    roleSelect.className = "app-select";
    ["普通成员", "项目负责人", "部门管理员", "超级管理员"].forEach((r, i) => {
      const opt = document.createElement("option");
      opt.value = String(i + 1);
      opt.textContent = r;
      if (i === 0) opt.selected = true;
      roleSelect.appendChild(opt);
    });
    row2.appendChild(createFormField({
      id: "f-role",
      label: "角色权限",
      required: true,
      helper: "管理员可修改工作台设置",
      children: roleSelect
    }));
    sec2.appendChild(row2);
    const bio = document.createElement("textarea");
    bio.id = "f-bio";
    bio.className = "app-textarea";
    bio.rows = 3;
    bio.placeholder = "请简要介绍该成员的职责范围（可选）";
    sec2.appendChild(createFormField({
      id: "f-bio",
      label: "职责描述",
      children: bio,
      helper: "最多 200 字"
    }));
    inner.appendChild(sec2);
    const sec3 = document.createElement("section");
    sec3.className = "form-section";
    sec3.setAttribute("aria-labelledby", "sec3-heading");
    const sec3Heading = document.createElement("h2");
    sec3Heading.id = "sec3-heading";
    sec3Heading.className = "form-section-heading";
    sec3Heading.textContent = "通知设置";
    sec3.appendChild(sec3Heading);
    const fieldset = document.createElement("fieldset");
    fieldset.className = "form-fieldset";
    fieldset.setAttribute("data-rule-id", "components.form-field.group");
    const legend = document.createElement("legend");
    legend.className = "form-fieldset__legend";
    legend.textContent = "接收通知方式";
    fieldset.appendChild(legend);
    [
      { id: "f-notify-email", label: "邮件通知（推荐）", checked: true },
      { id: "f-notify-system", label: "系统内消息", checked: true },
      { id: "f-notify-sms", label: "短信提醒（仅重要事项）", checked: false }
    ].forEach((opt) => {
      const label = document.createElement("label");
      label.className = "form-checkbox-label";
      label.setAttribute("for", opt.id);
      const cb = document.createElement("input");
      cb.type = "checkbox";
      cb.id = opt.id;
      cb.checked = opt.checked;
      const text = document.createTextNode(opt.label);
      label.appendChild(cb);
      label.appendChild(text);
      fieldset.appendChild(label);
    });
    sec3.appendChild(fieldset);
    inner.appendChild(sec3);
    const actionsBar = document.createElement("div");
    actionsBar.className = "form-actions";
    const errorCount = document.createElement("span");
    errorCount.className = "form-error-count";
    errorCount.setAttribute("role", "status");
    errorCount.textContent = "1 处错误";
    actionsBar.appendChild(errorCount);
    actionsBar.appendChild(createButton({ variant: "ghost", type: "button", label: "取消" }));
    actionsBar.appendChild(createButton({ variant: "secondary", type: "button", label: "存为草稿" }));
    actionsBar.appendChild(createButton({ variant: "primary", type: "submit", label: "发送邀请" }));
    inner.appendChild(actionsBar);
    page.appendChild(inner);
    container.appendChild(page);
  }

  // src/gallery.ts
  var pages = {
    components: renderComponents,
    login: renderLogin,
    dashboard: renderDashboard,
    list: renderList,
    detail: renderDetail,
    form: renderForm
  };
  var app = document.getElementById("app");
  var styles = document.createElement("style");
  document.head.append(styles);
  document.addEventListener("submit", (e) => e.preventDefault());
  function update(page, css, theme, density) {
    for (const el of [document.documentElement, document.body]) {
      el.dataset.theme = theme;
      el.dataset.density = density;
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
        open.textContent = "打开对话框";
        open.onclick = () => dialog.showModal();
        modal.before(open);
        dialog.append(modal);
        modal.querySelectorAll("button").forEach((button) => button.onclick = () => dialog.close());
        document.body.append(dialog);
        document.querySelectorAll(".cx-section").forEach((section2, index) => {
          section2.id = "group-" + index;
        });
      }
    }
  }
  return __toCommonJS(gallery_exports);
})();
