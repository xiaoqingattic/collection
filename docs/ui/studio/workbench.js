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
const demos = {login:'登录',dashboard:'仪表盘',list:'数据列表',detail:'详情',form:'表单'};
let pageId = 'login';
let chapter = '01-principles';
const checked = new Set();

function toolbar(labels, selected, click) {
  const bar = document.createElement('div');
  bar.className = 'studio-menu';
  for (const [id,label] of Object.entries(labels)) {
    const btn = document.createElement('button');
    btn.type = 'button';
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

function preview(section, page) {
  let frame = section.querySelector('iframe');
  const update = () => {
    const doc = frame.contentDocument;
    const data = samples[active.id];
    frame.contentWindow.XqStudio.update(page,data.tokens+'\n'+data.density,root.dataset.theme,root.dataset.density);
    doc.querySelectorAll('.cx-section').forEach((group,i) => {
      if (group.querySelector('details')) return;
      const code = doc.createElement('details');
      code.innerHTML = '<summary>使用示例</summary><pre></pre>';
      code.querySelector('pre').textContent = groups[i][1];
      group.append(code);
    });
  };
  if (frame?.dataset.page === page) {
    if (frame.contentWindow.XqStudio) update();
    return;
  }
  frame = document.createElement('iframe');
  frame.title = page === 'components' ? '组件示例' : demos[page];
  frame.dataset.page = page;
  frame.onload = update;
  frame.srcdoc = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"></head>'+
    '<body><main id="app"></main><script src="studio/gallery.js"></script></body></html>';
  section.querySelector('.studio-view').replaceChildren(frame);
}

function renderRules(section) {
  const data = samples[active.id];
  const renderer = new XqStudio.Rules(data.sections,data.dataviz);
  const titles = {};
  for (const part of Object.values(data.sections)) titles[part.id] = part.id.split('-')[0]+'　'+part.title;
  titles.checks = '自检清单';
  titles.charts = '数据可视化';
  const article = document.createElement('article');
  const menu = toolbar(titles,chapter,id=>{
    chapter = id;
    renderRules(section);
    window.scrollTo(0,0);
  });
  const previous = section.querySelector('.studio-menu');
  const left = previous?.scrollLeft || 0;
  const top = previous?.scrollTop || 0;
  section.replaceChildren(menu,article);
  menu.scrollTo(left,top);
  const title = document.createElement('h2');
  title.textContent = titles[chapter];
  article.append(title);
  if (chapter === 'checks') {
    for (const group of data.checklists) {
      const header = document.createElement('h3');
      header.textContent = titles[group.sectionId] || group.sectionId;
      article.append(header);
      for (const item of group.items) {
        const key = [active.id,group.sectionId,item.check].join('/');
        const label = document.createElement('label');
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = checked.has(key);
        input.onchange = ()=> input.checked ? checked.add(key) : checked.delete(key);
        label.append(input,item.check+' · '+item.how);
        article.append(label);
      }
    }
    return;
  }
  if (chapter === 'charts') {
    article.insertAdjacentHTML('beforeend',renderer.renderDataviz());
    return;
  }
  const part = data.sections[chapter];
  article.insertAdjacentHTML('beforeend',renderer.renderStructured(chapter));
  if (part.body) {
    const copy = document.createElement('div');
    copy.className = 'rule-copy';
    copy.textContent = part.body.replace(/^#+ /gm,'').replaceAll('**','').replaceAll(String.fromCharCode(96),'');
    article.append(copy);
  }
}

function refreshStudio() {
  const section = document.querySelector('main > section:not([hidden])');
  if (section.id === 'rules') return renderRules(section);
  if (!['components','pages'].includes(section.id)) return;
  const gallery = section.id === 'components';
  if (!section.firstElementChild) {
    const view = document.createElement('div');
    view.className = 'studio-view';
    if (gallery) {
      const menu = toolbar(groups.map(g=>g[0]),'0',id=>{
        const frame = view.querySelector('iframe');
        const group = frame.contentDocument.getElementById('group-'+id);
        if (group) frame.contentWindow.scrollTo(0,group.offsetTop-16);
      });
      section.append(menu,view);
    } else {
      const pages = toolbar(demos,pageId,id=>{
        pageId = id;
        preview(section,id);
      });
      const sizes = toolbar({full:'自适应',tablet:'平板',mobile:'手机'},'full',id=>view.dataset.size=id);
      const tools = document.createElement('div');
      tools.className = 'page-tools';
      tools.append(pages,sizes);
      section.append(tools,view);
    }
  }
  preview(section,gallery?'components':pageId);
}
