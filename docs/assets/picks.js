const picks = document.getElementById('picks');
const pickGroups = document.getElementById('pick-groups');
const pickSearch = picks.querySelector('input');
const pickPanel = document.getElementById('pick-panel');
const pickList = document.getElementById('pick-list');
const detail = document.getElementById('pick-detail');
const media = document.getElementById('pick-media');
const note = document.getElementById('copy-note');
let noteTimer;

function pickElement(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function coverImage(item) {
  const image = new Image();
  image.alt = '';
  if (item.cover) image.dataset.cover = item.cover;
  image.loading = 'lazy';
  image.src = './assets/' + (item.cover || 'covers/motion/' + (item.effect || item.mode)) + '.webp';
  return image;
}

async function copyPrompt(item) {
  try {
    await navigator.clipboard.writeText(item.prompt);
    (detail.open ? detail : document.body).append(note);
    note.textContent = '已复制「' + item.title + '」';
    clearTimeout(noteTimer);
    noteTimer = setTimeout(() => { note.textContent = ''; }, 1800);
  } catch {
    window.prompt('请手动复制提示词', item.prompt);
  }
}

function showPrompt(item) {
  document.getElementById('pick-title').textContent = item.title;
  document.getElementById('pick-tech').textContent = [item.work, item.tech].filter(Boolean).join(' · ');
  document.getElementById('pick-prompt').textContent = item.prompt;
  const credit = document.getElementById('pick-credit');
  credit.textContent = item.credit || '';
  if (item.source) {
    const source = pickElement('a', item.credit);
    source.href = item.source;
    source.target = '_blank';
    source.rel = 'noreferrer';
    credit.replaceChildren(source);
  }
  const open = document.getElementById('pick-open');
  open.hidden = !!item.effect;
  if (!item.effect) open.href = item.href || './particle-lab.html#' + item.mode;
  open.textContent = item.work ? '体验作品 ↗' : '打开粒子实验室 ↗';
  document.getElementById('pick-copy').onclick = () => copyPrompt(item);
  if (item.effect) {
    const frame = document.createElement('iframe');
    frame.title = item.title + ' · 交互演示';
    frame.src = './motion-preview.html#' + item.effect;
    media.replaceChildren(frame);
  } else {
    const link = pickElement('a');
    link.href = open.href;
    link.target = '_blank';
    link.rel = 'noopener';
    link.setAttribute('aria-label', open.textContent);
    link.append(coverImage(item));
    media.replaceChildren(link);
  }
  detail.showModal();
  detail.scrollTop = 0;
}
detail.addEventListener('close', () => {
  media.replaceChildren();
  note.textContent = '';
});
detail.addEventListener('click', event => {
  if (event.target !== detail) return;
  const bounds = detail.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) detail.close();
});

function pickCard(item, works) {
  const card = pickElement('article', '', 'pick-card');
  const primary = pickElement(works ? 'a' : 'button', '', 'pick-primary');
  const picture = pickElement('span', '', 'pick-picture');
  picture.append(coverImage(item));
  const name = pickElement('strong', works ? item.work + ' ↗' : item.title);
  primary.append(picture, name, pickElement('small', item.hint));
  const action = pickElement('button', works ? '提示词' : '复制', 'pick-action');
  if (works) {
    primary.href = item.href;
    primary.target = '_blank';
    primary.rel = 'noopener';
    action.onclick = () => showPrompt(item);
    action.setAttribute('aria-label', '查看《' + item.work + '》提示词');
  } else {
    primary.onclick = () => showPrompt(item);
    primary.setAttribute('aria-haspopup', 'dialog');
    action.onclick = () => copyPrompt(item);
    action.setAttribute('aria-label', '复制' + item.title + '提示词');
  }
  card.append(primary, action);
  return card;
}

const pickIcons = {
  '全部': 'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
  '粒子效果': 'M10 4c1 6 2 7 8 8-6 1-7 2-8 8-1-6-2-7-8-8 6-1 7-2 8-8Z M19 2v5m-2.5-2.5h5 M19 17v4m-2-2h4',
  '3D 模型与场景': 'M12 2 3 7v10l9 5 9-5V7z M3 7l9 5 9-5 M12 12v10',
  '交互叙事': 'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
  '基础动效': 'M3 7h4M2 12h3m-2 5h4 M10 5a1 1 0 0 1 1.5-.87l10 7a1 1 0 0 1 0 1.74l-10 7A1 1 0 0 1 10 19Z',
  '信息可视化': 'M3 3v16q0 2 2 2h16 M8 16v-5m5 5V5m5 11V9',
  '文字与形变': 'M4 8V4h16v4 M12 4v16m-4 0h8',
  '生成模拟': 'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M8 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M22 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M10.5 8l-4 7m7-7 4 7M8 18h8'
};

function pickIcon(label) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  const path = document.createElementNS(svg.namespaceURI, 'path');
  path.setAttribute('d', pickIcons[label] || pickIcons['全部']);
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('aria-hidden', 'true');
  svg.append(path);
  return svg;
}

// 主题样式加载和窗口缩放都会改变轨道宽度，只移动菜单，不滚动页面。
function positionActiveTab(slide = false) {
  const tab = pickGroups.querySelector('[aria-selected=true]');
  if (!tab || picks.hidden) return;
  const bounds = tab.getBoundingClientRect();
  const left = bounds.left - pickGroups.getBoundingClientRect().left - pickGroups.clientLeft + pickGroups.scrollLeft;
  // 字重变化也会触发 ResizeObserver，目标未变时保留正在进行的过渡。
  const style = pickGroups.style;
  if (style.getPropertyValue('--tab-x') !== left + 'px' ||
      style.getPropertyValue('--tab-width') !== bounds.width + 'px') {
    pickGroups.toggleAttribute('data-slide', slide);
    style.setProperty('--tab-x', left + 'px');
    style.setProperty('--tab-width', bounds.width + 'px');
  }
  if (pickGroups.scrollWidth > pickGroups.clientWidth) {
    pickGroups.scrollLeft = tab.offsetLeft - (pickGroups.clientWidth - tab.offsetWidth) / 2;
  }
}
new ResizeObserver(() => positionActiveTab()).observe(pickGroups);

function showPicks(id, params) {
  picks.hidden = id === 'explore';
  if (picks.hidden) return;
  const works = id === 'works';
  const items = collectionPicks.filter(item => !works || item.work);
  const groups = Array.from(new Set(items.map(item => item.group)));
  const selected = groups.includes(params.get('group')) ? params.get('group') : '';
  const value = params.get('q') || '';
  if (pickSearch.value !== value) pickSearch.value = value;
  pickSearch.placeholder = works ? '搜作品或技术' : '搜效果、作品或技术';
  const normalize = text => text.toLowerCase().replace(/\s+/g, '');
  const query = normalize(value);
  const matches = items.filter(item =>
    normalize([item.group, item.title, item.hint, item.work, item.tech, item.prompt, item.effect, item.mode, item.tags]
      .join(' ')).includes(query));
  if (pickGroups.dataset.section !== id) {
    pickGroups.dataset.section = id;
    pickGroups.replaceChildren();
    for (const [index, group] of ['', ...groups].entries()) {
      const label = group || '全部';
      const button = pickElement('button', '', 'xq-segmented-item');
      button.append(pickIcon(label), pickElement('span', label));
      button.id = 'pick-tab-' + index;
      button.dataset.group = group;
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-controls', pickPanel.id);
      button.onclick = () => {
        if (button.getAttribute('aria-selected') === 'true') return;
        const url = new URL(location.href);
        if (group) url.searchParams.set('group', group);
        else url.searchParams.delete('group');
        history.pushState(null, '', url);
        showPicks(id, url.searchParams);
      };
      pickGroups.append(button);
    }
  }
  const previousTab = pickGroups.querySelector('[aria-selected=true]');
  for (const button of pickGroups.children) {
    const active = button.dataset.group === selected;
    button.tabIndex = active ? 0 : -1;
    button.setAttribute('aria-selected', String(active));
    if (active) pickPanel.setAttribute('aria-labelledby', button.id);
  }
  if (previousTab?.dataset.group !== selected) positionActiveTab(!!previousTab);
  pickList.replaceChildren();
  for (const group of selected ? [selected] : groups) {
    const rows = matches.filter(item => item.group === group);
    if (!rows.length) continue;
    const section = pickElement('section');
    if (!selected) section.append(pickElement('h2', group));
    for (const item of rows) section.append(pickCard(item, works));
    pickList.append(section);
  }
  const count = pickList.querySelectorAll('.pick-card').length;
  document.getElementById('current').textContent = count + (works ? ' 件' : ' 条');
  document.getElementById('pick-empty').hidden = !!pickList.childElementCount;
}

pickSearch.addEventListener('input', () => {
  const url = new URL(location.href);
  if (pickSearch.value) url.searchParams.set('q', pickSearch.value);
  else url.searchParams.delete('q');
  history.replaceState(null, '', url);
  showPicks(pickGroups.dataset.section, url.searchParams);
});

pickGroups.addEventListener('keydown', event => {
  const buttons = Array.from(pickGroups.children);
  const index = buttons.indexOf(event.target);
  const next = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: buttons.length - 1 }[event.key];
  if (next === undefined || index < 0) return;
  event.preventDefault();
  const target = buttons[(next + buttons.length) % buttons.length];
  target.focus();
  target.click();
});
