'use strict';

const groups = [
  ['按钮','createButton({ variant: "primary", label: "保存" })'],
  ['标签','createTag({ label: "已完成", variant: "success", dot: true })'],
  ['加载','createSpinner({ size: "md", showLabel: true })'],
  ['反馈','createBanner({ variant: "info", title: "已保存", dismissible: true })'],
  ['气泡','createTooltip({ triggerLabel: "说明", text: "支持键盘聚焦" })'],
  ['图标','createIcon({ name: "check", size: "sm" })'],
  ['表单','createInput({ id: "title", label: "标题", required: true })'],
  ['卡片','createCard({ variant: "surface", body: "内容" })'],
  ['列表','createListItem({ title: "我的草稿", interactive: true })'],
  ['对话框','createModal({ title: "删除草稿？" }, [createButton({ label: "取消" })])'],
  ['设计令牌','color: var(--sys-text-default);\nbackground: var(--sys-surface-raised);']
];
let activeCategory = 'all';
let componentQuery = '';

window.addEventListener('message', event => {
  if (event.data?.type === 'xq-studio-height' && typeof event.data.height === 'number') {
    const frame = document.querySelector('#components iframe');
    if (frame) frame.style.height = Math.max(520, event.data.height) + 'px';
  }
});

function toolbar(labels, selected, click) {
  const bar = document.createElement('div');
  bar.className = 'studio-menu';
  const list = Array.isArray(labels) ? labels : Object.entries(labels);
  for (const [id,label] of list) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.dataset.value = id;
    btn.textContent = label;
    btn.setAttribute('aria-pressed',String(id===selected));
    btn.onclick = () => {
      for (const item of bar.children) item.setAttribute('aria-pressed',String(item===btn));
      click(id);
    };
    bar.append(btn);
  }
  return bar;
}

function applyComponentFilter() {
  const frame = document.querySelector('#components iframe');
  if (frame?.contentWindow?.XqStudio?.filter) {
    frame.contentWindow.XqStudio.filter(componentQuery, activeCategory);
  }
  const menu = document.querySelector('#components .studio-menu');
  if (menu) {
    for (const btn of menu.children) {
      btn.setAttribute('aria-pressed', String(btn.dataset.value === activeCategory));
    }
  }
}

function setComponentSearch(query, category) {
  if (typeof query === 'string') componentQuery = query;
  if (typeof category === 'string') activeCategory = category;
  applyComponentFilter();
}

function preview(section) {
  let frame = section.querySelector('iframe');
  const update = () => {
    const doc = frame.contentDocument;
    const data = samples[active.id];
    frame.contentWindow.XqStudio.update(
      'components',
      data.tokens + '\n' + data.density,
      root.dataset.theme,
      root.dataset.density,
      active.key || 'blue'
    );
    doc.querySelectorAll('.cx-section').forEach((group,i) => {
      if (group.querySelector('details')) return;
      const code = doc.createElement('details');
      code.innerHTML = '<summary>查看使用示例</summary><pre></pre>';
      code.querySelector('pre').textContent = groups[i][1];
      group.append(code);
    });
    applyComponentFilter();
  };
  if (frame?.dataset.page === 'components') {
    if (frame.contentWindow.XqStudio) update();
    return;
  }
  frame = document.createElement('iframe');
  frame.title = '组件示例';
  frame.dataset.page = 'components';
  frame.onload = update;
  frame.srcdoc = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"></head>'+
    '<body><main id="app"></main><script src="studio/gallery.js"></script></body></html>';
  section.querySelector('.studio-view').replaceChildren(frame);
}

function refreshStudio() {
  const section = document.querySelector('main > section:not(.studio-hero):not([hidden])');
  if (!section || section.id !== 'components') return;
  if (!section.firstElementChild) {
    const view = document.createElement('div');
    view.className = 'studio-view';
    const labels = [['all', '全部组件'], ...groups.map((g, i) => [String(i), g[0]])];
    const menu = toolbar(labels, activeCategory, id => {
      activeCategory = id;
      applyComponentFilter();
      if (typeof syncHeroChips === 'function') syncHeroChips();
    });
    section.append(menu, view);
  }
  preview(section);
}
