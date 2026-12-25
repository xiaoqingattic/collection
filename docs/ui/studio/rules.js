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

  // src/rules.ts
  var rules_exports = {};
  __export(rules_exports, {
    Rules: () => Rules
  });
  var Rules = class {
    constructor(sections, dataviz) {
      this.sections = sections;
      this.dataviz = dataviz;
    }
    renderStructured(id) {
      const fm = this.sections[id].frontmatter;
      if (!fm) return "";
      switch (id) {
        case "01-principles":
          return this.renderPrinciples(fm);
        case "02-tokens":
          return this.renderTokens(fm);
        case "03-states":
          return this.renderStates(fm);
        case "04-components":
          return this.renderComponents(fm);
        case "04a-form":
          return this.renderForm(fm);
        case "05-patterns":
          return this.renderPatterns(fm);
        case "06-templates":
          return this.renderTemplates(fm);
        case "07-responsive":
          return this.renderResponsive(fm);
        case "08-accessibility":
          return this.renderAccessibility(fm);
        case "11-frontend-engineering":
          return this.renderFrontendEngineering(fm);
        case "09-motion":
        case "10-content":
          return this.renderGroups(fm["groups"]);
        default:
          return "";
      }
    }
    renderDataviz() {
      const dv = this.dataviz;
      if (!dv) return "";
      const parts = [];
      const cat = dv["categorical"];
      if (cat?.scale?.length) {
        parts.push(`<div class="v2-subhead">Categorical（分类色）</div>`);
        parts.push(`<div class="v2-swatch-row">${cat.scale.map((c) => `<div class="v2-swatch" style="background:${this.esc(c)};" title="${this.esc(c)}"></div>`).join("")}</div>`);
        if (cat.note) parts.push(`<div style="font-size:var(--sys-text-size-xxs);color:var(--sys-text-muted);">${this.esc(cat.note)}</div>`);
      }
      const seq = dv["sequential"];
      if (seq?.scale?.length) {
        parts.push(`<div class="v2-subhead">Sequential（顺序色）</div>`);
        parts.push(`<div class="v2-swatch-row">${seq.scale.map((c) => `<div class="v2-swatch" style="background:${this.esc(c)};"></div>`).join("")}</div>`);
      }
      const div = dv["diverging"];
      if (div?.scale?.length) {
        parts.push(`<div class="v2-subhead">Diverging（发散色）</div>`);
        parts.push(`<div class="v2-swatch-row">${div.scale.map((c) => `<div class="v2-swatch" style="background:${this.esc(c)};"></div>`).join("")}</div>`);
      }
      ["legend", "tooltip", "axis", "emptyState"].forEach((k) => {
        if (dv[k]) parts.push(`<div class="v2-subhead">${this.esc(k)}</div><div style="font-size:var(--sys-text-size-sm);color:var(--sys-text-secondary);">${this.esc(String(dv[k]))}</div>`);
      });
      return parts.join("");
    }
    renderPrinciples(fm) {
      const cards = fm["cards"];
      const doList = fm["do"];
      const dontList = fm["dont"];
      const parts = [];
      if (cards?.length) {
        parts.push(`<div class="v2-subhead">核心理念</div>`);
        for (const c of cards) parts.push(`<div class="v2-card"><strong>${this.esc(c.title)}</strong><div>${this.esc(c.description)}</div></div>`);
      }
      if (doList?.length) {
        parts.push(`<div class="v2-subhead">✅ Do · MUST</div>`);
        parts.push(`<ul class="v2-list">${doList.map((c) => `<li class="v2-must"><strong>${this.esc(c.title)}</strong>：${this.esc(c.description)}</li>`).join("")}</ul>`);
      }
      if (dontList?.length) {
        parts.push(`<div class="v2-subhead">❌ Don't · NEVER</div>`);
        parts.push(`<ul class="v2-list">${dontList.map((c) => `<li class="v2-never"><strong>${this.esc(c.title)}</strong>：${this.esc(c.description)}</li>`).join("")}</ul>`);
      }
      return parts.join("");
    }
    renderTokens(fm) {
      const ref = fm.ref;
      const parts = Object.entries(ref.color).map(([role, scale]) => '<div class="v2-swatch-row"><span>' + this.esc(role) + "</span>" + Object.entries(scale).map(([key, value]) => '<span><i class="v2-swatch" style="background:' + this.esc(value) + '"></i>' + this.esc(key) + "<br>" + this.esc(value) + "</span>").join("") + "</div>");
      for (const [group, values] of Object.entries(fm)) {
        const rows = Object.entries(values).map(([key, value]) => "<tr><th>" + this.esc(key) + "</th><td><code>" + this.esc(JSON.stringify(value, null, 2)) + "</code></td></tr>");
        parts.push("<details><summary>" + this.esc(group) + "</summary><table>" + rows.join("") + "</table></details>");
      }
      return parts.join("");
    }
    renderStates(fm) {
      const matrix = fm["matrix"];
      const rules = fm["rules"];
      const parts = [];
      if (matrix?.length) {
        parts.push(`<table><thead><tr><th>状态</th><th>触发</th><th>视觉</th><th>适用</th></tr></thead><tbody>${matrix.map((s) => `<tr><td><code>${this.esc(s.name)}</code></td><td>${this.esc(s.trigger)}</td><td>${this.esc(s.visual)}</td><td>${this.esc(s.usage)}</td></tr>`).join("")}</tbody></table>`);
      }
      if (rules?.length) {
        parts.push(`<div class="v2-subhead">硬规则</div>`);
        parts.push(`<ul class="v2-list">${rules.map((r) => `<li class="v2-must"><strong>MUST</strong> ${this.esc(r)}</li>`).join("")}</ul>`);
      }
      return parts.join("");
    }
    renderComponents(fm) {
      const parts = [];
      for (const [name, spec] of Object.entries(fm)) {
        const s = spec;
        parts.push(`<div class="v2-card"><strong>${this.esc(name)}</strong>`);
        if (s.description) parts.push(`<div style="color:var(--sys-text-secondary);font-size:var(--sys-text-size-xs);margin:4px 0;">${this.esc(s.description)}</div>`);
        if (s.variants?.length) parts.push(`<div>variants: ${s.variants.map((v) => `<code>${this.esc(v)}</code>`).join(" · ")}</div>`);
        if (s.sizes?.length) parts.push(`<div>sizes: ${s.sizes.map((v) => `<code>${this.esc(v)}</code>`).join(" · ")}</div>`);
        if (s.states?.length) parts.push(`<div>states: ${s.states.map((v) => `<code>${this.esc(v)}</code>`).join(" · ")}</div>`);
        if (s.slots?.length) parts.push(`<div>slots: ${s.slots.map((slot) => `<code>${this.esc(slot.name)}${slot.required ? "*" : ""}</code>`).join(" · ")}</div>`);
        if (s.props?.length) parts.push(`<table><thead><tr><th>prop</th><th>type</th><th>required</th><th>description</th></tr></thead><tbody>${s.props.map((prop) => `<tr><td><code>${this.esc(prop.name)}</code></td><td><code>${this.esc(prop.type)}</code></td><td>${prop.required ? "yes" : "no"}</td><td>${this.esc(prop.description ?? "")}</td></tr>`).join("")}</tbody></table>`);
        if (s.must?.length) parts.push(`<ul class="v2-list">${s.must.map((r) => `<li class="v2-must"><strong>MUST</strong> ${this.esc(r)}</li>`).join("")}</ul>`);
        if (s.never?.length) parts.push(`<ul class="v2-list">${s.never.map((r) => `<li class="v2-never"><strong>NEVER</strong> ${this.esc(r)}</li>`).join("")}</ul>`);
        if (s.doNotCompose?.length) parts.push(`<ul class="v2-list">${s.doNotCompose.map((r) => `<li><strong>Do Not Compose</strong> ${this.esc(r)}</li>`).join("")}</ul>`);
        if (s.a11y?.length) parts.push(`<div style="font-size:var(--sys-text-size-xs);color:var(--sys-text-muted);">A11y: ${s.a11y.map((a) => this.esc(a)).join(" · ")}</div>`);
        if (s.codeTemplate?.trim()) parts.push(`<pre class="v2-code"><code>${this.esc(s.codeTemplate.trim())}</code></pre>`);
        parts.push(`</div>`);
      }
      return parts.join("");
    }
    renderForm(fm) {
      const parts = [];
      const lp = fm["labelPlacement"];
      if (lp) {
        parts.push(`<div class="v2-subhead">Label 位置</div>`);
        parts.push(`<div class="v2-card"><strong>默认：${this.esc(lp.default ?? "")}</strong>${lp.rationale ? `<div style="color:var(--sys-text-secondary);font-size:var(--sys-text-size-xs);">${this.esc(lp.rationale)}</div>` : ""}</div>`);
      }
      const val = fm["validation"];
      if (val) {
        parts.push(`<div class="v2-subhead">校验策略</div>`);
        if (val.timing?.length) parts.push(`<div>校验时机：${val.timing.map((t) => `<code>${this.esc(t)}</code>`).join(" · ")}</div>`);
        if (val.async) parts.push(`<div>异步防抖：${val.async.debounceMs}ms · ${this.esc(val.async.loadingPattern ?? "")}</div>`);
      }
      const err = fm["errorSeverity"];
      if (err?.length) {
        parts.push(`<div class="v2-subhead">错误分级</div>`);
        parts.push(`<table><thead><tr><th>级别</th><th>触发条件</th><th>视觉表现</th></tr></thead><tbody>${err.map((e) => `<tr><td><code>${this.esc(e.level)}</code></td><td>${this.esc(e.when)}</td><td>${this.esc(e.visual)}</td></tr>`).join("")}</tbody></table>`);
      }
      const must = fm["must"];
      const never = fm["never"];
      if (must?.length) parts.push(`<div class="v2-subhead">MUST</div><ul class="v2-list">${must.map((r) => `<li class="v2-must"><strong>MUST</strong> ${this.esc(r)}</li>`).join("")}</ul>`);
      if (never?.length) parts.push(`<div class="v2-subhead">NEVER</div><ul class="v2-list">${never.map((r) => `<li class="v2-never"><strong>NEVER</strong> ${this.esc(r)}</li>`).join("")}</ul>`);
      const submitState = fm["submitState"];
      if (submitState) {
        parts.push(`<div class="v2-subhead">Submit 状态</div>`);
        parts.push(`<ul class="v2-list">${Object.entries(submitState).map(([k, v]) => `<li><code>${this.esc(k)}</code>：${this.esc(v)}</li>`).join("")}</ul>`);
      }
      return parts.join("");
    }
    renderFrontendEngineering(fm) {
      const parts = [];
      if (fm["cssMethod"]) parts.push(`<div class="v2-subhead">CSS 方法论</div><div class="v2-card"><code>${this.esc(String(fm["cssMethod"]))}</code></div>`);
      const naming = fm["naming"];
      if (naming) {
        parts.push(`<div class="v2-subhead">命名规范</div>`);
        parts.push(`<ul class="v2-list">${Object.entries(naming).map(([k, v]) => `<li><code>${this.esc(k)}</code>：${this.esc(v)}</li>`).join("")}</ul>`);
      }
      const budget = fm["bundleBudget"];
      if (budget) {
        parts.push(`<div class="v2-subhead">Bundle 预算</div>`);
        parts.push(`<ul class="v2-list"><li>初始 chunk：≤ ${budget.initialGzipKB}KB gzip</li><li>异步 chunk：≤ ${budget.chunkGzipKB}KB gzip</li></ul>`);
      }
      const vitals = fm["webVitals"];
      if (vitals) {
        parts.push(`<div class="v2-subhead">Web Vitals 目标</div>`);
        parts.push(`<ul class="v2-list">${vitals.lcp ? `<li>LCP ≤ ${vitals.lcp}s</li>` : ""}${vitals.cls ? `<li>CLS ≤ ${vitals.cls}</li>` : ""}${vitals.inp ? `<li>INP ≤ ${vitals.inp}ms</li>` : ""}</ul>`);
      }
      if (fm["fontLoading"]) parts.push(`<div class="v2-subhead">字体加载</div><div style="font-size:var(--sys-text-size-sm);color:var(--sys-text-secondary);">${this.esc(String(fm["fontLoading"]))}</div>`);
      if (fm["ssrNote"]) parts.push(`<div class="v2-subhead">SSR 注意</div><div style="font-size:var(--sys-text-size-xs);color:var(--sys-text-muted);padding:8px;background:var(--comp-panel-bg-subtle);border-radius:8px;">${this.esc(String(fm["ssrNote"]))}</div>`);
      return parts.join("");
    }
    renderPatterns(fm) {
      const patterns = fm["patterns"];
      if (!patterns?.length) return "";
      return patterns.map((p) => `<div class="v2-card"><strong>${this.esc(p.name)}</strong><div style="color:var(--sys-text-secondary);font-size:var(--sys-text-size-xs);margin:4px 0;">${this.esc(p.summary)}</div>${p.structure?.length ? `<div style="font-size:var(--sys-text-size-xs);"><strong>结构：</strong>${p.structure.map((s) => this.esc(s)).join(" · ")}</div>` : ""}${p.content?.length ? `<ul class="v2-list">${p.content.map((c) => `<li class="v2-must"><strong>MUST</strong> ${this.esc(c)}</li>`).join("")}</ul>` : ""}</div>`).join("");
    }
    renderTemplates(fm) {
      const templates = fm["templates"];
      if (!templates?.length) return "";
      return templates.map((t) => `<div class="v2-card"><strong>${this.esc(t.name)}</strong><div style="color:var(--sys-text-secondary);font-size:var(--sys-text-size-xs);margin:4px 0;">${this.esc(t.description)}</div>${t.structure?.length ? `<div style="font-size:var(--sys-text-size-xs);"><strong>结构：</strong>${t.structure.map((s) => this.esc(s)).join(" · ")}</div>` : ""}${t.notes?.length ? `<ul class="v2-list">${t.notes.map((n) => `<li class="v2-must"><strong>MUST</strong> ${this.esc(n)}</li>`).join("")}</ul>` : ""}${t.examples?.length ? `<div style="font-size:var(--sys-text-size-xxs);color:var(--sys-text-muted);">示例：${t.examples.map((e) => this.esc(e)).join("、")}</div>` : ""}</div>`).join("");
    }
    renderResponsive(fm) {
      const bands = fm["bands"];
      if (!bands?.length) return "";
      return bands.map((b) => `<div class="v2-subhead">${this.esc(b.title)}（${this.esc(b.range)}）</div><ul class="v2-list">${b.rules.map((r) => `<li class="v2-must"><strong>MUST</strong> ${this.esc(r)}</li>`).join("")}</ul>`).join("");
    }
    renderAccessibility(fm) {
      const groups = fm["groups"];
      const hard = fm["hardChecks"];
      const parts = [];
      if (groups?.length) parts.push(this.renderGroups(groups));
      if (hard) {
        parts.push(`<div class="v2-subhead">硬指标</div><ul class="v2-list">`);
        if (hard.contrastNormalText) parts.push(`<li class="v2-must"><strong>MUST</strong> 正文对比度 ≥ ${hard.contrastNormalText}</li>`);
        if (hard.contrastLargeText) parts.push(`<li class="v2-must"><strong>MUST</strong> 大文本对比度 ≥ ${hard.contrastLargeText}</li>`);
        if (hard.touchTargetMin) parts.push(`<li class="v2-must"><strong>MUST</strong> 触摸目标 ≥ ${hard.touchTargetMin}×${hard.touchTargetMin}</li>`);
        parts.push(`</ul>`);
      }
      return parts.join("");
    }
    renderGroups(groups) {
      if (!groups?.length) return "";
      return groups.map((g) => `<div class="v2-subhead">${this.esc(g.title)}</div><ul class="v2-list">${g.items.map((i) => `<li class="v2-must"><strong>MUST</strong> ${this.esc(i)}</li>`).join("")}</ul>`).join("");
    }
    esc(s) {
      return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }
  };
  return __toCommonJS(rules_exports);
})();
