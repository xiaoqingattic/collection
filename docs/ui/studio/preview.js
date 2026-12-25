'use strict';
const {library,manifest,samples,sprites} = window.catalog;
const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const entries = library.themes.filter(t => !t.hidden);
const icons = manifest.icons;
const grouped = (list,prop) => [...new Set(list.map(item=>item[prop]))];
const resolveIcon = key => icons.find(i=>i.id===key);
const initial = new URLSearchParams(location.search).get('templateId');
let active = entries.find(t=>t.id===initial) || entries.find(t=>t.id===library.defaultTheme) || entries[0];

const THEME_META = {
  blue: {
    eyebrow: 'XIAOQING UI · GALLERY',
    brandSub: '晴空画室',
    sub: '清透留白、1px 细线边框与方案 A 语义色，把晴空水彩收进每一枚界面零件。',
    swatches: ['晴空蓝', '晴空青', '雾紫云', '青瓷浅'],
    footer: '小晴 UI · 晴蓝水彩清透画廊 · 与 Collection 共用视觉语法',
  },
  attic: {
    eyebrow: 'XIAOQING’S ATTIC',
    brandSub: '暖纸手帐',
    sub: '暖暖的宣纸、浅豆绿与暖杏桃无框色块，完全按小晴的阁楼手帐规范呈现组件。',
    swatches: ['松墨绿', '暖杏黄', '陶土褐', '暖杏桃'],
    footer: '小晴 UI · 暖纸阁楼手帐界面 · 与小晴的阁楼共用视觉语法',
  },
};

const HERO_COPY = {
  '#components': {
    sub: () => THEME_META[active.key]?.sub || active.tagline || '在统一的纸墨、色阶与组件语法里，浏览每一枚可交互零件。',
    placeholder: '搜索按钮、标签、卡片、表单或设计令牌…',
    search: true,
    chips: [['all','全部'], ['0','按钮'], ['1','标签'], ['5','图标'], ['6','表单'], ['7','卡片'], ['9','对话框']],
  },
  '#icons': {
    sub: () => '线性、手绘与实心标识排成图录，轻点任意一枚即可带走引用代码。',
    placeholder: '搜索图标名称、分类或英文 ID…',
    search: true,
    chips: [['','全部'], ['基础','基础'], ['界面','界面'], ['网站','网站'], ['标识','标识']],
  },
};

if (location.pathname.includes('/ui/') && location.protocol!=='file:') $('#back').hidden = false;
let selectedIcon;
const kebab = key => key.replace(/[A-Z]/g,m=>'-'+m.toLowerCase()).replaceAll('.','-');
const dark = () => root.dataset.theme==='dark';
const iconStyle = () => $('#style').value || document.body.dataset.compIconStyle;
const safe = text => text.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');

// 内联符号，离线打开也能预览。复制代码时还原独立的资源路径。
for (const [path,source] of Object.entries(sprites)) {
  if (source.includes('<symbol')) {
    const node = new DOMParser().parseFromString(source,'image/svg+xml').documentElement;
    for (const symbol of node.querySelectorAll('symbol')) symbol.id = path+'#'+symbol.id;
    node.setAttribute('width','0');
    node.setAttribute('height','0');
    node.style.position='absolute';
    node.setAttribute('aria-hidden','true');
    document.body.prepend(node);
  }
}

function icon(item,size=20,copy=false,style=iconStyle()) {
  if (!item) return '';
  const href = item.href || item.variants[style] || item.variants.outline;
  const dim = `width="${size}" height="${size}"`;
  if (!href.includes('#')) return `<img src="${href}" ${dim} alt="">`;
  const line = item.group==='界面' ? ' stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"' : '';
  return `<svg viewBox="${item.box}" ${dim} aria-hidden="true"${line}><use href="${copy?href:'#'+href}"/></svg>`;
}
const ui = id => icon(resolveIcon(id),20,false,document.body.dataset.compIconStyle);

function themeAccents(entry) {
  if (Array.isArray(entry.accents) && entry.accents.length >= 4) return entry.accents.slice(0, 4);
  const c = entry.colors[root.dataset.theme] || entry.colors.light;
  return [c[0], c[1], c[2], c[4]];
}

// ── 右上角一键主题切换器（两套直接切换，无需多余下拉） ──
const switcher = $('#palette-switcher');
function renderPaletteSwitcher() {
  switcher.innerHTML = entries.map(entry => {
    const drops = themeAccents(entry).slice(0, 3);
    const activeNow = entry === active;
    return `<button type="button" class="palette-btn" data-theme-pick="${entry.id}" aria-pressed="${activeNow}">
      <span class="drops" aria-hidden="true">${drops.map(h=>`<i style="background:${h}"></i>`).join('')}</span>
      <span>${safe(entry.name)}</span>
    </button>`;
  }).join('');
}
switcher.onclick = e => {
  const btn = e.target.closest('[data-theme-pick]');
  if (!btn || btn.dataset.themePick === active.id) return;
  chooseTheme(btn.dataset.themePick);
};

// ── Hero 四色情绪板（支持点选复制） ──
let toastTimer;
function renderHeroSwatches() {
  const accents = themeAccents(active);
  const names = THEME_META[active.key]?.swatches || ['主色', '副色', '浅调', '点缀'];
  $('#palette-card-title').textContent = active.name + ' · 情绪板';
  $('#hero-swatches').innerHTML = accents.map((hex, i) =>
    `<button type="button" class="swatch-pill" data-copy-hex="${hex}" title="复制 ${hex}">
      <i style="background:${hex}"></i>
      <b>${names[i]}</b>
      <code>${hex.toUpperCase()}</code>
    </button>`
  ).join('');
}
$('#hero-swatches').onclick = async e => {
  const pill = e.target.closest('[data-copy-hex]');
  if (!pill) return;
  const hex = pill.dataset.copyHex.toUpperCase();
  try { await navigator.clipboard.writeText(hex); } catch { /* ignore */ }
  const toast = $('#swatch-toast');
  toast.textContent = '已复制 ' + hex;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.textContent = '点色块复制色值'; }, 1800);
};

// ── Hero 快捷搜索与胶囊筛选 ──
const heroSearch = $('#hero-search');
const heroClear = $('#hero-clear');
const heroChips = $('#hero-chips');

function currentHash() {
  const links = [...document.querySelectorAll('nav a')];
  return (links.find(a => a.hash === location.hash) || links[0]).hash;
}

function syncHeroChips() {
  const hash = currentHash();
  const cfg = HERO_COPY[hash] || HERO_COPY['#components'];
  heroChips.innerHTML = cfg.chips.map(([val, label]) => {
    const pressed = hash === '#components'
      ? val === activeCategory
      : hash === '#icons'
        ? val === $('#search').value.trim()
        : false;
    return `<button type="button" class="hero-chip" data-chip="${val}" aria-pressed="${pressed}">${label}</button>`;
  }).join('');
}

function updateHeroForSection(hash) {
  const cfg = HERO_COPY[hash] || HERO_COPY['#components'];
  $('#hero-subtitle').textContent = typeof cfg.sub === 'function' ? cfg.sub() : cfg.sub;
  $('#hero-search-wrap').hidden = !cfg.search;
  heroSearch.placeholder = cfg.placeholder;
  if (hash === '#components') {
    heroSearch.value = componentQuery;
  } else if (hash === '#icons') {
    heroSearch.value = $('#search').value;
  } else {
    heroSearch.value = '';
  }
  heroClear.hidden = !heroSearch.value;
  syncHeroChips();
}

heroSearch.oninput = () => {
  const val = heroSearch.value;
  heroClear.hidden = !val;
  const hash = currentHash();
  if (hash === '#components') {
    setComponentSearch(val, activeCategory);
  } else if (hash === '#icons') {
    $('#search').value = val;
    renderIcons();
    syncHeroChips();
  }
};
heroClear.onclick = () => {
  heroSearch.value = '';
  heroClear.hidden = true;
  heroSearch.dispatchEvent(new Event('input'));
  heroSearch.focus();
};
heroChips.onclick = e => {
  const chip = e.target.closest('[data-chip]');
  if (!chip) return;
  const hash = currentHash();
  const val = chip.dataset.chip;
  if (hash === '#components') {
    setComponentSearch(heroSearch.value, val);
    syncHeroChips();
  } else if (hash === '#icons') {
    heroSearch.value = val;
    $('#search').value = val;
    heroClear.hidden = !val;
    renderIcons();
    syncHeroChips();
  }
};

const blooms = [];
function apply() {
  const css = samples[active.id];
  $('#tokens').textContent = css.tokens+'\n'+css.density;
  root.dataset.scene = active.key || 'blue';
  root.dataset.density = active.density || 'cozy';
  const accents = themeAccents(active);
  accents.forEach((hex, idx) => root.style.setProperty(`--hero-c${idx + 1}`, hex));
  const computed = getComputedStyle(root);
  for (const slot of library.slots) {
    const key = 'comp-'+kebab(slot);
    document.body.setAttribute('data-'+key,computed.getPropertyValue('--'+key).trim());
  }
  $('#mode').innerHTML = dark() ? icon(resolveIcon('sun'),20) : '<span aria-hidden="true">◐</span>';
  $('#mode').setAttribute('aria-label',dark()?'切换到浅色':'切换到深色');
  for (const recolor of blooms) recolor();
  renderPaletteSwitcher();
  renderHeroSwatches();
  const meta = THEME_META[active.key] || THEME_META.blue;
  $('#hero-eyebrow-label').textContent = meta.eyebrow;
  $('#brand-sub').textContent = meta.brandSub;
  $('#footer-copy').textContent = meta.footer;
  $('#attic-art').hidden = active.key !== 'attic';
  const hash = currentHash();
  const cfg = HERO_COPY[hash] || HERO_COPY['#components'];
  $('#hero-subtitle').textContent = typeof cfg.sub === 'function' ? cfg.sub() : cfg.sub;
  $('#hero-theme-badge').textContent = active.name;
  document.title = active.name+' · '+$('h1').textContent+' · 小晴 UI';
  $('#current').textContent = hash==='#icons' ? icons.length+' 枚' : groups.length+' 组';
  $('#hero-lens').innerHTML = ui('search');
  root.style.setProperty('--site-ink',active.colors[root.dataset.theme][0]);
  root.style.setProperty('--site-page',active.colors[root.dataset.theme][2]);
  refreshStudio();
  if (!$('#icons').hidden) renderIcons();
}

$('#mode').onclick = () => {
  root.dataset.theme = dark()?'light':'dark';
  apply();
};

function chooseTheme(id) {
  const next = entries.find(t=>t.id===id);
  if (!next) return;
  active = next;
  const address = new URL(location.href);
  address.searchParams.set('templateId',active.id);
  history.replaceState(null,'',address);
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.startViewTransition(() => apply());
  } else {
    apply();
  }
}

function renderIcons() {
  const query = $('#search').value.toLowerCase().trim();
  const size = Number($('#size').value);
  const matches = icons.filter(item=>(item.id+' '+item.label+' '+item.group).toLowerCase().includes(query));
  $('#current').textContent = matches.length+' 枚';
  $('#result').innerHTML = grouped(matches,'group').map(group=>{
    const items = matches.filter(item=>item.group===group).map(item=>
      `<button type="button" data-icon="${item.id}" aria-pressed="${item===selectedIcon}">${icon(item,size)}<span>${safe(item.label)}</span></button>`);
    return `<h2>${group}</h2><div class="glyphs">${items.join('')}</div>`;
  }).join('') || '<p>没有匹配的图标</p>';
  $('#snippet').value = selectedIcon ? icon(selectedIcon,size,true) : '';
  $('#copy').disabled = !selectedIcon;
  $('#notice').textContent = selectedIcon?.id || '点选任意图标，获取引用代码';
}
for (const n of Object.values(manifest.sizes)) $('#size').add(new Option(n+' px',n,false,n===20));
$('#search').oninput = () => {
  if (currentHash() === '#icons') {
    heroSearch.value = $('#search').value;
    heroClear.hidden = !heroSearch.value;
    syncHeroChips();
  }
  renderIcons();
};
$('#style').onchange = $('#size').onchange = renderIcons;
$('#result').onclick = e=>{
  const button = e.target.closest('[data-icon]');
  if (!button) return;
  selectedIcon = resolveIcon(button.dataset.icon);
  renderIcons();
  $('[data-icon="'+selectedIcon.id+'"]')?.focus({preventScroll:true});
};
$('#copy').onclick = async()=>{
  try {
    await navigator.clipboard.writeText($('#snippet').value);
    $('#notice').textContent = '已复制 '+selectedIcon.id;
  } catch {
    $('#snippet').select();
    $('#notice').textContent = '已选中代码，请手动复制';
  }
};

function navigate() {
  const links = [...document.querySelectorAll('nav a')];
  const link = links.find(a=>a.hash===location.hash) || links[0];
  for (const a of links) {
    a.setAttribute('aria-current',a===link?'page':'false');
    $(a.hash).hidden = a!==link;
  }
  $('h1').textContent = link.textContent;
  updateHeroForSection(link.hash);
  apply();
  window.scrollTo(0,0);
}
window.onhashchange = navigate;
navigate();
for (const image of document.querySelectorAll('img.bloom')) {
  blooms.push(mountBloom(image, sprites['icons/bloom.svg']));
}
