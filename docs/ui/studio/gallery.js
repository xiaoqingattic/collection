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
    mount: () => mount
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
  --color-brand-100: var(--sys-color-brand-primary-soft);
  --color-brand-200: var(--sys-border-subtle);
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
  --color-success-50:  var(--comp-feedback-success-soft);
  --color-success-100: var(--comp-feedback-success-soft);
  --color-success-200: var(--comp-feedback-success-soft);
  --color-success-500: var(--comp-feedback-success);
  --color-success-600: var(--comp-feedback-success);
  --color-success-700: var(--comp-feedback-success);
  --color-success-800: var(--comp-feedback-success);
  --color-warning-50:  var(--comp-feedback-warning-soft);
  --color-warning-100: var(--comp-feedback-warning-soft);
  --color-warning-200: var(--comp-feedback-warning-soft);
  --color-warning-500: var(--comp-feedback-warning);
  --color-warning-600: var(--comp-feedback-warning);
  --color-warning-700: var(--comp-feedback-warning);
  --color-warning-800: var(--comp-feedback-warning);
  --color-danger-50:  var(--comp-feedback-danger-soft);
  --color-danger-100: var(--comp-feedback-danger-soft);
  --color-danger-200: var(--comp-feedback-danger-soft);
  --color-danger-500: var(--comp-feedback-danger);
  --color-danger-600: var(--comp-feedback-danger);
  --color-danger-700: var(--comp-feedback-danger);
  --color-danger-800: var(--comp-feedback-danger);
  --color-info-50:  var(--comp-feedback-info-soft);
  --color-info-100: var(--comp-feedback-info-soft);
  --color-info-200: var(--comp-feedback-info-soft);
  --color-info-500: var(--comp-feedback-info);
  --color-info-600: var(--comp-feedback-info);
  --color-info-700: var(--comp-feedback-info);
  --color-info-800: var(--comp-feedback-info);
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

/* Bridge older component classes to the exported semantic pairs. */
body .app-button{min-height:2.5rem;padding:var(--ref-space-2) var(--ref-space-4);border-radius:var(--comp-button-radius)}
body .app-button--sm,body .app-button--xs{min-height:max(36px,2.25rem);padding:var(--ref-space-1) var(--ref-space-3)}
body .app-button--xs{padding-inline:var(--ref-space-2)}
body .app-button--primary:active:enabled{background:var(--comp-button-primary-bg-pressed);transform:none}
body .app-button--secondary{background:var(--comp-button-secondary-bg);border-color:var(--sys-border-subtle);color:var(--comp-button-secondary-text)}
body .app-button--ghost{color:var(--sys-text-link)}
body :is(.app-button--secondary,.app-button--ghost):hover:enabled{background:var(--state-hover-surface);color:var(--sys-text-default)}
body :is(.app-button--secondary,.app-button--ghost):active:enabled{background:var(--state-pressed-surface);color:var(--sys-text-default)}
body .app-button--destructive{background:var(--comp-button-destructive-bg);color:var(--comp-button-destructive-text)}
body .app-button--destructive:hover:enabled{background:var(--comp-button-destructive-hover)}
body .app-button--destructive:active:enabled{background:var(--comp-button-destructive-pressed)}
body .app-button[aria-pressed]{border-color:var(--sys-border-subtle);color:var(--sys-text-default)}
body .app-button[aria-pressed=true]:enabled{background:var(--state-selected-bg);color:var(--state-selected-text);border-color:var(--comp-collection-indicator)}
body .app-button[aria-pressed=true]::before{content:'✓'}
body .app-button .app-spinner{color:inherit}
body .app-button:disabled,body .app-input:disabled{opacity:1;background:var(--state-disabled-surface);color:var(--state-disabled-text);border-color:transparent}
body .app-input{padding:var(--ref-space-2) var(--ref-space-3);min-height:2.5rem;border-color:var(--comp-input-border);background:var(--comp-input-bg)}
body .app-input::placeholder{color:var(--comp-input-placeholder)}
body[data-comp-input-shell-style=embossed] .app-input:enabled{border-color:var(--comp-input-border);background:var(--comp-input-bg)}
body .app-input:enabled:hover,body .app-input:enabled:focus{border-color:var(--comp-input-border-focus);box-shadow:none}
body .app-input.app-input--invalid:enabled,body .app-input.app-input--invalid:enabled:hover{border-color:var(--comp-input-invalid);box-shadow:none}
body .app-tag{padding:var(--ref-space-1) var(--ref-space-2);border-color:color-mix(in srgb,currentColor 38%,transparent)}
body[data-comp-tag-style=outlined] .app-tag{background:var(--sys-surface-raised)}
body[data-comp-tag-style=sticker] .app-tag::after{display:none}
body[data-comp-tag-style=sticker] .app-tag{border-width:var(--ref-border-hairline);box-shadow:var(--sys-shadow-item)}
body .app-banner{width:100%;align-items:center}
body[data-comp-banner-style=line] .app-banner{border-color:currentColor}
body .app-banner__dismiss{min-width:max(36px,2.25rem);min-height:max(36px,2.25rem);opacity:1}
body .app-banner__desc{opacity:1}
body .app-card{background:var(--comp-card-bg);border-color:var(--comp-card-border);box-shadow:var(--sys-shadow-item)}
body .app-card--subtle{background:var(--sys-surface-sunken)}
body .app-card--soft{background:var(--state-selected-bg)}
body .app-tooltip{min-height:max(36px,2.25rem)}
body[data-comp-tooltip-style] .app-tooltip__bubble{background:var(--comp-popover-bg);color:var(--comp-popover-text);box-shadow:var(--comp-popover-shadow);left:0;transform:none;white-space:normal;width:min(12rem,68vw)}
body[data-comp-tooltip-style] .app-tooltip__bubble::after{display:none}
body .app-tooltip[data-dismissed] .app-tooltip__bubble{visibility:hidden}
`;

  // src/components/button.ts
  var _stylesInjected = false;
  function injectStyles() {
    if (_stylesInjected) return;
    _stylesInjected = true;
    const s = document.createElement("style");
    s.textContent = `
    .app-button {
      display: inline-flex; align-items: center; justify-content: center; gap: 6px;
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
    if (loading) btn.setAttribute("aria-busy", "true");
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

  // src/components/tag.ts
  var _stylesInjected3 = false;
  function injectStyles3() {
    if (_stylesInjected3) return;
    _stylesInjected3 = true;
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
    injectStyles3();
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

  // src/components/spinner.ts
  var _stylesInjected4 = false;
  function injectStyles4() {
    if (_stylesInjected4) return;
    _stylesInjected4 = true;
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
    injectStyles4();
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
  var _stylesInjected5 = false;
  function injectStyles5() {
    if (_stylesInjected5) return;
    _stylesInjected5 = true;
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
    injectStyles5();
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

  // src/components/card.ts
  var _stylesInjected6 = false;
  function injectStyles6() {
    if (_stylesInjected6) return;
    _stylesInjected6 = true;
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
    injectStyles6();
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
  var _stylesInjected7 = false;
  function injectStyles7() {
    if (_stylesInjected7) return;
    _stylesInjected7 = true;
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
    injectStyles7();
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

  // src/components/tooltip.ts
  var _stylesInjected8 = false;
  function injectStyles8() {
    if (_stylesInjected8) return;
    _stylesInjected8 = true;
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
  var tooltipId = 0;
  function createTooltip(options) {
    injectStyles8();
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
    bubble.id = "xq-tip-" + ++tooltipId;
    wrap.setAttribute("aria-describedby", bubble.id);
    wrap.onkeydown = (e) => {
      if (e.key === "Escape") wrap.dataset.dismissed = "true";
    };
    wrap.onpointerenter = wrap.onfocus = () => {
      delete wrap.dataset.dismissed;
    };
    bubble.textContent = text;
    wrap.appendChild(bubble);
    return wrap;
  }

  // src/components/interactions.ts
  function bindTabs(root) {
    const tabs = [...root.querySelectorAll("[role=tab]")];
    const select = (tab) => {
      for (const item of tabs) {
        const active = item === tab;
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
        document.getElementById(item.getAttribute("aria-controls")).hidden = !active;
      }
    };
    tabs.forEach((item, i) => {
      item.onclick = () => select(item);
      item.onkeydown = (e) => {
        const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (next === void 0) return;
        e.preventDefault();
        const target = tabs[(next + tabs.length) % tabs.length];
        select(target);
        target.focus();
      };
    });
    select(tabs.find((t) => t.getAttribute("aria-selected") === "true") || tabs[0]);
  }
  function bindMenu(trigger, menu) {
    const items = [...menu.querySelectorAll("[role=menuitem]:enabled")];
    function toggle(open, index = 0) {
      trigger.setAttribute("aria-expanded", String(open));
      menu.hidden = !open;
      if (open) items[index].focus();
    }
    trigger.onclick = () => toggle(menu.hidden);
    trigger.onkeydown = (e) => {
      if (["ArrowUp", "ArrowDown"].includes(e.key)) {
        e.preventDefault();
        toggle(true, e.key === "ArrowUp" ? items.length - 1 : 0);
      }
    };
    menu.onkeydown = (e) => {
      if (e.key === "Escape") {
        toggle(false);
        trigger.focus();
        return;
      }
      const i = items.indexOf(document.activeElement);
      const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: items.length - 1 }[e.key];
      if (next === void 0) return;
      e.preventDefault();
      items[(next + items.length) % items.length].focus();
    };
    menu.addEventListener("mousedown", (e) => {
      if (e.target.closest("[role=menuitem]")) e.preventDefault();
    });
    menu.addEventListener("click", (e) => {
      if (e.target.closest("[role=menuitem]")) {
        toggle(false);
        trigger.focus();
      }
    }, true);
    const wrap = trigger.parentElement;
    wrap.addEventListener("focusout", (e) => {
      if (!wrap.contains(e.relatedTarget)) toggle(false);
    });
    document.addEventListener("pointerdown", (e) => {
      if (!menu.hidden && !wrap.contains(e.target)) toggle(false);
    });
  }
  function bindChoices(master, children) {
    const sync = () => {
      const n = children.filter((el) => el.checked).length;
      master.checked = n === children.length;
      master.indeterminate = n > 0 && !master.checked;
    };
    master.onchange = () => {
      for (const item of children) item.checked = master.checked;
      sync();
    };
    for (const child of children) child.onchange = sync;
    sync();
  }
  function bindDialog(trigger, dialog) {
    let opener = trigger;
    trigger.onclick = () => {
      opener = document.activeElement instanceof HTMLButtonElement ? document.activeElement : trigger;
      dialog.returnValue = "";
      dialog.showModal();
    };
    dialog.addEventListener("close", () => opener.focus({ preventScroll: true }));
  }
  var iso = (d) => d.toISOString().slice(0, 10);
  function parse(value) {
    const d = /* @__PURE__ */ new Date(value + "T00:00:00Z");
    return /^\d{4}-\d\d-\d\d$/.test(value) && !isNaN(+d) && iso(d) === value ? d : null;
  }
  function bindCalendar(input, trigger, dialog) {
    const grid = dialog.querySelector("[role=grid]");
    const month = dialog.querySelector("[aria-live]");
    const error = document.getElementById(input.getAttribute("aria-describedby"));
    const days = "日一二三四五六";
    let cursor = /* @__PURE__ */ new Date();
    function validate() {
      const invalid = !!input.value && !parse(input.value);
      input.setAttribute("aria-invalid", String(invalid));
      error.textContent = invalid ? "请输入有效日期，例如 2026-06-01" : "格式为 YYYY-MM-DD";
    }
    function pick(d) {
      input.value = iso(d);
      input.dispatchEvent(new Event("change", { bubbles: true }));
      dialog.close();
    }
    function render(focus = true) {
      const y = cursor.getUTCFullYear(), m = cursor.getUTCMonth();
      month.textContent = y + " 年 " + (m + 1) + " 月";
      const first = new Date(Date.UTC(y, m, 1)).getUTCDay();
      grid.replaceChildren();
      let row = grid.insertAdjacentElement("beforeend", document.createElement("div"));
      row.setAttribute("role", "row");
      for (const day of days) {
        const label = document.createElement("span");
        label.setAttribute("role", "columnheader");
        label.textContent = day;
        row.append(label);
      }
      for (let n = 1; n <= new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); n++) {
        const date = new Date(Date.UTC(y, m, n));
        if (n === 1 || !date.getUTCDay()) {
          row = document.createElement("div");
          row.setAttribute("role", "row");
          grid.append(row);
        }
        const cell = document.createElement("button");
        cell.type = "button";
        cell.setAttribute("role", "gridcell");
        cell.setAttribute("aria-label", iso(date) + " 星期" + days[date.getUTCDay()]);
        cell.setAttribute("aria-selected", String(input.value === iso(date)));
        cell.tabIndex = cursor.getUTCDate() === n ? 0 : -1;
        if (n === 1) cell.style.gridColumnStart = String(first + 1);
        cell.textContent = String(n);
        cell.onclick = () => pick(date);
        row.append(cell);
        if (!cell.tabIndex && focus) cell.focus();
      }
    }
    function moveMonth(delta, focus) {
      const day = cursor.getUTCDate();
      cursor.setUTCMonth(cursor.getUTCMonth() + delta, 1);
      cursor.setUTCDate(Math.min(day, new Date(Date.UTC(cursor.getUTCFullYear(), cursor.getUTCMonth() + 1, 0)).getUTCDate()));
      render(focus);
    }
    grid.onkeydown = (e) => {
      const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (delta) {
        cursor.setUTCDate(cursor.getUTCDate() + delta);
        render();
      } else if (e.key === "PageUp" || e.key === "PageDown") moveMonth((e.key === "PageUp" ? -1 : 1) * (e.shiftKey ? 12 : 1), true);
      else return;
      e.preventDefault();
    };
    dialog.querySelectorAll("[data-month]").forEach((b) => b.onclick = () => moveMonth(Number(b.dataset.month), false));
    trigger.onclick = () => {
      const now = /* @__PURE__ */ new Date();
      cursor = parse(input.value) || new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
      input.setAttribute("aria-expanded", "true");
      dialog.showModal();
      render();
    };
    dialog.onclose = () => {
      input.setAttribute("aria-expanded", "false");
      input.focus({ preventScroll: true });
    };
    input.onkeydown = (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        trigger.click();
      }
    };
    input.onchange = validate;
    input.oninput = () => {
      if (input.getAttribute("aria-invalid") === "true") validate();
    };
    validate();
  }

  // src/pages/components.ts
  function renderComponents(page, illustration) {
    const toast = document.createElement("output");
    toast.className = "xq-toast";
    toast.hidden = true;
    document.body.append(toast);
    let timeout;
    function tell(text, role = "success") {
      clearTimeout(timeout);
      toast.dataset.tone = role;
      toast.hidden = false;
      toast.textContent = text;
      timeout = window.setTimeout(() => toast.hidden = true, 2600);
    }
    function group(category, title2, mark, keys, example, html = "", wide = false) {
      const section = document.createElement("section");
      section.className = "cx-section" + (wide ? " wide" : "");
      section.dataset.category = category;
      section.dataset.keys = keys;
      section.innerHTML = '<div class="cx-heading">' + illustration(mark) + '<h2></h2><span></span><button class="cx-code" aria-expanded="false">&lt;/&gt;</button></div><pre hidden></pre><div class="cx-stage">' + html + "</div>";
      section.querySelector("h2").textContent = title2;
      const code = section.querySelector("pre");
      const button = section.querySelector("button");
      code.textContent = example;
      button.setAttribute("aria-label", title2 + "使用示例");
      button.title = "查看用法、交互与配色";
      button.onclick = () => {
        code.hidden = !code.hidden;
        button.setAttribute("aria-expanded", String(!code.hidden));
      };
      page.append(section);
      return section.querySelector(".cx-stage");
    }
    function row(...items) {
      const r = document.createElement("div");
      r.className = "cx-row";
      r.append(...items);
      return r;
    }
    const actions = group("基础", "按钮", "cursor", "button 主次 幽灵 危险 禁用 加载", 'createButton({variant: "primary", label: "保存草稿", onClick: save})');
    const save = createButton({ label: "保存草稿", leadingIcon: createIcon({ name: "check", size: "sm" }) });
    save.onclick = () => {
      const restoreFocus = document.activeElement === save;
      save.disabled = true;
      save.setAttribute("aria-busy", "true");
      const spinner = createSpinner({ size: "sm", label: "保存中" });
      const leading = save.firstElementChild;
      leading.replaceWith(spinner);
      window.setTimeout(() => {
        spinner.replaceWith(leading);
        save.disabled = false;
        save.removeAttribute("aria-busy");
        if (restoreFocus && document.activeElement === document.body) save.focus({ preventScroll: true });
        tell("示例草稿已保存");
      }, 1e3);
    };
    const remove = createButton({ variant: "destructive", label: "删除" });
    actions.append(
      row(
        save,
        createButton({ variant: "secondary", label: "预览", onClick: () => preview.click() }),
        createButton({ variant: "ghost", label: "取消", onClick: () => tell("已取消操作", "info") }),
        remove
      ),
      row(
        createButton({ label: "添加", size: "xs", leadingIcon: createIcon({ name: "plus", size: "sm" }), onClick: () => tell("已添加一条示例") }),
        createButton({ label: "下一步", size: "sm", variant: "secondary", trailingIcon: createIcon({ name: "arrow-right", size: "sm" }), onClick: () => tell("示例已进入下一步", "info") }),
        createButton({ label: "保存中", loading: true }),
        createButton({ label: "不可用", disabled: true })
      )
    );
    const tags = group("基础", "标签与筛选", "layers", "badge tag chip 状态 徽标", 'createTag({variant: "success", label: "已完成", dot: true})');
    tags.append(row(...["neutral", "brand", "success", "warning", "danger", "info"].map((variant, i) => createTag({ variant, label: ["草稿", "精选", "已完成", "待确认", "失败", "提示"][i], dot: true }))));
    const filters = row();
    const count = document.createElement("output");
    ["插画", "手帐", "故事"].forEach((label, i) => {
      const chip = createButton({ label, variant: "ghost", size: "sm" });
      chip.setAttribute("aria-pressed", String(!i));
      chip.onclick = () => {
        chip.setAttribute("aria-pressed", String(chip.getAttribute("aria-pressed") !== "true"));
        count.textContent = "已选 " + filters.querySelectorAll("[aria-pressed=true]").length + " 类";
      };
      filters.append(chip);
    });
    count.textContent = "已选 1 类";
    filters.append(count);
    tags.append(filters);
    const fields = group("输入", "文本输入", "journal", "input form 表单 校验 错误 只读 禁用", 'createInput({id: "title", label: "标题", required: true})');
    const title = createInput({ id: "cx-title", label: "手帐标题", placeholder: "给这一页起个名字", required: true, helper: "最多 24 个字" });
    title.querySelector("input").maxLength = 24;
    const email = createInput({ id: "cx-email", type: "email", label: "回信邮箱", value: "hello@", invalid: true, error: "请补全邮箱地址，例如 hi@example.com" });
    const emailInput = email.querySelector("input");
    emailInput.oninput = () => {
      const invalid = !emailInput.validity.valid;
      emailInput.setAttribute("aria-invalid", String(invalid));
      emailInput.classList.toggle("app-input--invalid", invalid);
      email.querySelector(".app-field__error").hidden = !invalid;
    };
    const serial = createInput({ id: "cx-id", label: "手帐编号（只读）", value: "J-0621" });
    serial.querySelector("input").readOnly = true;
    fields.append(title, email, row(serial, createInput({ id: "cx-draft", label: "所在草稿箱", value: "个人手帐", disabled: true })));
    const choices = group("输入", "选择与开关", "blocks", "checkbox radio switch 复选 单选 半选 全选 开关", '<label><input class="xq-check" type="checkbox" role="switch"> 显示日期</label>', `
    <fieldset><legend>导出内容</legend><div class="cx-row">
    <label><input type="checkbox" class="xq-check">全选</label>
    <label><input type="checkbox" class="xq-check" checked>文字</label>
    <label><input type="checkbox" class="xq-check">插图</label>
    <label><input type="checkbox" class="xq-check" disabled>批注</label></div></fieldset>
    <fieldset><legend>页面方向</legend><div class="cx-row">
    <label><input type="radio" class="xq-check" name="dir" checked>竖版</label>
    <label><input type="radio" class="xq-check" name="dir">横版</label></div></fieldset>
    <label><input type="checkbox" role="switch" class="xq-check" checked>显示日期 <output>已开启</output></label>`);
    const [master, ...children] = choices.querySelectorAll("fieldset:first-child input:enabled");
    bindChoices(master, children);
    const toggle = choices.querySelector("[role=switch]");
    toggle.onchange = () => choices.querySelector("output").textContent = toggle.checked ? "已开启" : "已关闭";
    const editor = group("输入", "下拉选择与多行文本", "book", "select textarea 表单", '<select class="xq-select" aria-label="栏目"><option>手帐</option></select>', `
    <label class="cx-field">栏目<select class="xq-select"><option>手帐</option><option>故事</option><option>明信片</option></select></label>
    <label class="cx-field">摘要<textarea class="xq-input" rows="4" maxlength="80" placeholder="写两句今天的见闻…"></textarea></label>
    <output>0 / 80</output>`);
    const area = editor.querySelector("textarea");
    area.oninput = () => editor.querySelector("output").textContent = area.value.length + " / 80";
    const date = group("输入", "日期选择", "window", "datepicker 日历 时间", "bindCalendar(input, trigger, dialog)", `
    <label for="cx-date">落款日期</label><div class="cx-inline">
    <input id="cx-date" role="combobox" aria-haspopup="dialog" aria-expanded="false" aria-controls="calendar" class="xq-input" aria-describedby="date-help" placeholder="YYYY-MM-DD">
    <button class="xq-button" aria-label="打开日历">日历</button></div><small id="date-help"></small>
    <dialog class="xq-dialog" id="calendar" aria-label="选择日期"><form method="dialog">
    <div class="cx-row"><button class="xq-button" type="button" data-month="-1" aria-label="上个月">‹</button><strong aria-live="polite"></strong><button class="xq-button" type="button" data-month="1" aria-label="下个月">›</button></div>
    <div role="grid" aria-label="日期"></div><button class="xq-button ghost">取消</button></form></dialog>`);
    bindCalendar(date.querySelector("input"), date.querySelector("button"), date.querySelector("dialog"));
    const tabs = group("导航", "分段切换", "window", "nav tabs segmentedControl 页签 选项卡", "bindTabs(container)", `
    <div class="xq-tabs" role="tablist" aria-label="作品类型">
    <button role="tab" id="cx-tab-a" aria-controls="cx-a">手帐</button><button role="tab" id="cx-tab-b" aria-controls="cx-b">书房</button><button role="tab" id="cx-tab-c" aria-controls="cx-c">邮局</button></div>
    <div role="tabpanel" tabindex="0" id="cx-a" aria-labelledby="cx-tab-a">六月手帐 · 窗台上的薄荷</div>
    <div role="tabpanel" tabindex="0" id="cx-b" aria-labelledby="cx-tab-b">短篇故事 · 海风送来的信</div>
    <div role="tabpanel" tabindex="0" id="cx-c" aria-labelledby="cx-tab-c">明信片 · 寄往春天</div>`);
    bindTabs(tabs);
    const menu = group("导航", "操作菜单", "cabinet", "menu dropdown 下拉菜单", "bindMenu(trigger, menu)", `
    <div class="cx-anchor"><button class="xq-button" aria-expanded="false" aria-controls="cx-menu" aria-haspopup="menu">更多操作 ▾</button>
    <div id="cx-menu" class="xq-menu" role="menu" aria-label="手帐操作" hidden><button role="menuitem" tabindex="-1">预览手帐</button><button role="menuitem" tabindex="-1">收藏手帐</button><hr role="separator"><button role="menuitem" tabindex="-1" data-tone="danger">删除草稿</button></div></div>
    <small>用 ↑ ↓ 选择操作，按 Esc 收起。</small>`);
    bindMenu(menu.querySelector("button"), menu.querySelector("[role=menu]"));
    const options = menu.querySelectorAll("[role=menuitem]");
    options[0].onclick = () => preview.click();
    options[1].onclick = () => {
      options[1].textContent = options[1].textContent === "收藏手帐" ? "取消收藏" : "收藏手帐";
      tell(options[1].textContent === "收藏手帐" ? "已取消收藏" : "示例手帐已收藏");
    };
    options[2].onclick = () => remove.click();
    const cards = group("展示", "内容卡片", "portfolio", "card surface subtle soft 卡片", 'createCard({variant:"surface", header:{title:"远山"}, body:"水彩练习"})', "", true);
    const collection = row();
    collection.classList.add("cx-cards");
    ["surface", "subtle", "soft"].forEach((variant, i) => {
      const body = document.createElement("div");
      body.innerHTML = illustration(["boat", "sun", "bloom"][i]) + ["一张水彩明信片", "翻开今天的手帐", "一份春天的色样"][i];
      collection.append(createCard({ variant, header: { title: ["湖上的纸船", "窗边日光", "三叶小花"][i] }, body }));
    });
    cards.append(collection);
    const list = group("展示", "头像与列表", "postcard", "avatar list 列表项", '<button class="xq-item" aria-pressed="true">六月手帐</button>');
    ["青禾", "夏木", "阿蓝"].forEach((name, i) => {
      const item = document.createElement("button");
      item.className = "xq-item";
      item.setAttribute("aria-pressed", String(!i));
      item.innerHTML = '<span class="xq-avatar" aria-hidden="true">' + name[0] + "</span>" + name + " · " + ["片刻晴空", "夏日图鉴", "远方来信"][i] + "<small>" + ["今天", "昨天", "周一"][i] + "</small>";
      item.onclick = () => list.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === item)));
      list.append(item);
    });
    group("展示", "面板与折叠", "site-book", "panel accordion 手风琴", '<details class="xq-panel"><summary>装订</summary>左侧装订</details>', `
    <details class="xq-panel" open><summary>纸张与装订</summary>米白色内页，左侧锁线装订。</details>
    <details class="xq-panel"><summary>插画尺寸</summary>横版明信片，宽高比为 3 ∶ 2。</details>`);
    const table = group("展示", "表格与分页", "atlas", "table pagination 数据 排序 翻页", '<th aria-sort="ascending"><button>页数 ↑</button></th>', `
    <table class="xq-table"><thead><tr><th scope="col">作品</th><th scope="col" aria-sort="ascending"><button>页数 ↑</button></th><th scope="col">状态</th></tr></thead><tbody></tbody></table>
    <nav class="cx-row" aria-label="作品分页"><button class="xq-button">上一页</button><button class="xq-button">1</button><button class="xq-button">2</button><button class="xq-button">下一页</button></nav>`, true);
    const names = ["樱花信笺", "窗台绘本", "小满日记", "海边来信", "午后散步", "蓝色山谷"];
    const pager = table.querySelectorAll("nav button");
    const sort = table.querySelector("th button");
    let current = 1, asc = true;
    function drawTable() {
      const body = table.querySelector("tbody");
      body.replaceChildren();
      const order = names.map((_, i) => i);
      if (!asc) order.reverse();
      for (const i of order.slice(current * 3 - 3, current * 3)) {
        const tr = body.insertRow();
        tr.insertCell().textContent = names[i];
        tr.insertCell().textContent = String(i * 4 + 4);
        tr.insertCell().append(createTag({ variant: i % 2 ? "success" : "neutral", label: i % 2 ? "完成" : "草稿" }));
      }
      pager.forEach((b, i) => {
        b.disabled = i === 0 && current === 1 || i === 3 && current === 2;
        if (i === current) b.setAttribute("aria-current", "page");
        else b.removeAttribute("aria-current");
      });
    }
    pager.forEach((b, i) => b.onclick = () => {
      current = i === 0 ? current - 1 : i === 3 ? current + 1 : i;
      drawTable();
      if (b.disabled) pager[current].focus();
    });
    sort.onclick = () => {
      asc = !asc;
      sort.parentElement.setAttribute("aria-sort", asc ? "ascending" : "descending");
      sort.textContent = "页数 " + (asc ? "↑" : "↓");
      drawTable();
    };
    drawTable();
    const notices = group("反馈", "提示条", "sun", "banner 反馈 成功 警告 危险 信息", 'createBanner({variant:"warning", title:"还剩一页", dismissible:true})');
    ["info", "success", "warning", "danger"].forEach((variant, i) => {
      notices.append(createBanner({ variant, title: ["仅自己可见", "草稿已保存", "还剩一页可写", "预览失败，请重新加载"][i], dismissible: i === 2 }));
    });
    const loading = group("反馈", "加载与进度", "loop", "loadingState spinner slider progress 骨架 滑块", '<progress value="60" max="100" aria-label="导出进度"></progress>', `
    <label class="cx-field">模拟导出进度<input type="range" min="0" max="100" value="60" class="xq-range"></label>
    <div class="cx-inline"><progress value="60" max="100" aria-label="导出进度"></progress><output>60%</output></div>
    <div class="cx-inline" aria-busy="true"><span class="xq-skeleton"></span></div>`);
    loading.lastElementChild.prepend(createSpinner({ showLabel: true }));
    const slider = loading.querySelector("input");
    slider.oninput = () => {
      loading.querySelector("progress").value = Number(slider.value);
      loading.querySelector("output").textContent = slider.value + "%";
    };
    const bubbles = group("反馈", "气泡与轻提示", "site-star", "tooltip toast 消息", 'createTooltip({triggerLabel:"草稿",text:"只有自己能看到"})');
    bubbles.append(row(
      createTooltip({ triggerLabel: "什么是草稿？", text: "只有自己能看到的手帐" }),
      createButton({ label: "显示成功提示", variant: "secondary", onClick: () => tell("手帐已加入示例收藏") }),
      createButton({ label: "显示错误提示", variant: "ghost", onClick: () => tell("预览失败，请稍后重试", "danger") })
    ));
    const overlays = group("反馈", "对话框与抽屉", "cube", "dialog modal drawer 确认 弹窗", 'bindDialog(trigger, dialog)\n// dialog 内使用 <form method="dialog">', `
    <div class="cx-row"><button class="xq-button primary">打开对话框</button><button class="xq-button">预览抽屉</button></div>
    <dialog class="xq-dialog" aria-labelledby="cx-confirm-title"><form method="dialog">
    <h3 id="cx-confirm-title">删除示例草稿？</h3><p>这次演示只会清空示例列表。</p>
    <div class="cx-row"><button class="xq-button" autofocus>取消</button><button class="xq-button destructive" value="remove">确认删除</button></div></form></dialog>
    <dialog class="xq-dialog xq-drawer" aria-labelledby="cx-preview-title"><form method="dialog">
    <div class="cx-row"><h3 id="cx-preview-title">手帐预览</h3><button class="xq-button">关闭</button></div>
    <img src="studio/lakes.jpg" alt="湖上漂着一只纸船"><h3></h3><p></p></form></dialog>`);
    const [confirm, drawer] = overlays.querySelectorAll("dialog");
    const [launch, preview] = overlays.querySelectorAll(":scope > .cx-row > button");
    document.body.append(confirm, drawer);
    bindDialog(launch, confirm);
    bindDialog(preview, drawer);
    preview.addEventListener("click", () => {
      drawer.querySelectorAll("h3")[1].textContent = title.querySelector("input").value || "湖上的纸船";
      drawer.querySelector("p").textContent = area.value || "风吹过湖面，纸船慢慢驶向远山。";
    });
    remove.onclick = () => launch.click();
    const states = group("反馈", "空状态与错误恢复", "boat", "emptyState errorState 空态 重试", '<output role="status">还没有草稿，请新建一页。</output>', `
    <div class="cx-inline"><button class="xq-button">模拟失败</button><button class="xq-button">清空列表</button></div>
    <output aria-live="polite"></output><button class="xq-button primary">重新加载</button>`);
    const [fail, clear, restore] = states.querySelectorAll("button");
    const status = states.querySelector("output");
    function showState(state) {
      status.dataset.tone = state === "error" ? "danger" : "neutral";
      status.textContent = state === "empty" ? "列表已清空，恢复示例可重新查看草稿。" : state === "error" ? "草稿列表加载失败，暂时无法查看。请重新加载。" : "草稿列表 · 湖上的纸船";
      restore.hidden = state === "ready";
      restore.textContent = state === "empty" ? "恢复示例" : "重新加载";
    }
    fail.onclick = () => showState("error");
    clear.onclick = () => showState("empty");
    restore.onclick = () => {
      showState("ready");
      fail.focus();
    };
    showState("empty");
    confirm.addEventListener("close", () => {
      if (confirm.returnValue === "remove") {
        showState("empty");
        tell("示例列表已清空", "info");
      }
    });
    const icons = group("基础", "图标", "prism", "icon 图形", 'createIcon({name:"heart", size:"lg", variant:"brand"})');
    icons.append(row(...ALL_ICON_NAMES.map((name) => createIcon({ name, size: "lg" }))), row(...["brand", "success", "warning", "danger"].map((variant) => createIcon({ name: "heart", variant }))));
    const tokens = group("配色", "交互色与语义色", "swatches", "设计令牌 tokens 色阶 颜色 圆角 间距", "color: var(--comp-feedback-success);\nbackground: var(--comp-feedback-success-soft);", "", true);
    const pairs = [
      ["主操作", "comp-button-primary-bg", "comp-button-primary-text"],
      ["悬停", "comp-button-primary-bg-hover", "comp-button-primary-text"],
      ["按下", "comp-button-primary-bg-pressed", "comp-button-primary-text"],
      ["次操作", "comp-button-secondary-bg", "comp-button-secondary-text"],
      ["次操作悬停", "state-hover-surface", "sys-text-default"],
      ["次操作按下", "state-pressed-surface", "sys-text-default"],
      ["删除", "comp-button-destructive-bg", "comp-button-destructive-text"],
      ["删除悬停", "comp-button-destructive-hover", "comp-button-destructive-text"],
      ["删除按下", "comp-button-destructive-pressed", "comp-button-destructive-text"],
      ["禁用", "state-disabled-surface", "state-disabled-text"],
      ["已选", "state-selected-bg", "state-selected-text"],
      ["占位文字", "comp-input-bg", "comp-input-placeholder"],
      ...["success", "warning", "danger", "info"].map((v, i) => [["成功", "警示", "危险", "信息"][i], "comp-feedback-" + v + "-soft", "comp-feedback-" + v])
    ];
    const samples = document.createElement("div");
    samples.className = "cx-samples";
    const values = pairs.map(([name, bg, fg]) => {
      const swatch = document.createElement("div");
      swatch.style.background = "var(--" + bg + ")";
      swatch.style.color = "var(--" + fg + ")";
      swatch.innerHTML = "<strong>" + name + "</strong><code></code>";
      swatch.title = "--" + fg + " / --" + bg;
      samples.append(swatch);
      return { node: swatch.querySelector("code"), fg, bg };
    });
    tokens.append("文字色 / 背景色", samples);
    const scale = row();
    scale.classList.add("cx-scale");
    for (const k of [50, 100, 200, 300, 400, 500, 600, 700, 800, 900]) {
      const item = document.createElement("span");
      item.innerHTML = '<i style="background:var(--ref-color-brand-' + k + ')"></i>' + k;
      scale.append(item);
    }
    tokens.append("品牌色阶", scale);
    const radius = row();
    for (const k of ["sm", "md", "lg", "pill"]) {
      const item = document.createElement("span");
      item.className = "cx-radius";
      item.style.borderRadius = "var(--ref-radius-" + k + ")";
      item.textContent = k;
      radius.append(item);
    }
    const spacing = row();
    spacing.classList.add("cx-spacing");
    for (const k of [1, 2, 3, 4, 5, 6]) {
      const bar = document.createElement("i");
      bar.style.width = "var(--ref-space-" + k + ")";
      spacing.append(bar);
    }
    tokens.append("圆角", radius, "间距", spacing);
    return () => {
      const style = getComputedStyle(document.documentElement);
      const read = (key) => style.getPropertyValue("--" + key).trim().toUpperCase();
      values.forEach(({ node, fg, bg }) => node.textContent = read(fg) + " / " + read(bg));
      [...spacing.children].forEach((bar, i) => bar.textContent = read("ref-space-" + (i + 1)).toLowerCase());
    };
  }

  // src/gallery.ts
  function mount(container, illustration) {
    const styles = document.createElement("style");
    styles.textContent = base_default;
    const refresh = renderComponents(container, illustration);
    document.head.append(styles);
    return refresh;
  }
  return __toCommonJS(gallery_exports);
})();
