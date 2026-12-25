'use strict';
const {library,manifest,samples,sprites} = window.catalog;
const $ = selector => document.querySelector(selector);
const root = document.documentElement;
const entries = library.themes;
const icons = manifest.icons;
const grouped = (list,prop) => [...new Set(list.map(item=>item[prop]))];
const resolveIcon = key => icons.find(i=>i.id===key);
const initial = new URLSearchParams(location.search).get('templateId');
let active = entries.find(t=>t.id===initial) || entries.find(t=>t.id===library.defaultTheme);
const sites = [
  {id:'sun', name:'小晴的阁楼', hint:'翻手帐、读故事，玩小游戏', href:'https://xiaoqingattic.github.io/'},
  {id:'site-star', name:'Godly', hint:'逛逛大胆的实验网页', href:'https://godly.website/'},
  {id:'portfolio', name:'Behance', hint:'看品牌从标志到包装的设计', href:'https://www.behance.net/'},
  {id:'ball', name:'Dribbble', hint:'找卡片、按钮的设计灵感', href:'https://dribbble.com/'},
];
if (location.protocol!=='file:') $('#back').hidden = false;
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
  const href = item.href || item.variants[style];
  const dim = `width="${size}" height="${size}"`;
  if (!href.includes('#')) return `<img src="${href}" ${dim} alt="">`;
  const line = item.group==='界面' ? ' stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.7"' : '';
  return `<svg viewBox="${item.box}" ${dim} aria-hidden="true"${line}><use href="${copy?href:'#'+href}"/></svg>`;
}
const ui = id => icon(resolveIcon(id),20,false,document.body.dataset.compIconStyle);
function apply() {
  const css = samples[active.id];
  $('#tokens').textContent = css.tokens+'\n'+css.density;
  const computed = getComputedStyle(root);
  for (const slot of library.slots) {
    const key = 'comp-'+kebab(slot);
    document.body.setAttribute('data-'+key,computed.getPropertyValue('--'+key).trim());
  }
  $('#mode').innerHTML = dark() ? icon(resolveIcon('sun'),22) : '<span aria-hidden="true">◐</span>' ;
  $('#mode').setAttribute('aria-label',dark()?'切换到浅色':'切换到深色');
  $('#name').textContent = active.name;
  document.title = active.name+' · '+$('h1').textContent+' · 小晴 UI';
  $('#current').textContent = location.hash==='#icons' ? icons.length+' 枚' : location.hash==='#docs' ? active.name : entries.length+' 套';
  $('#lens').innerHTML = ui('search');
  showSample();
  const roles = ['color-brand-primary','color-brand-primary-soft','surface-page','surface-raised','text-default','text-muted'];
  $('#roles').innerHTML = roles.map((key,i)=>{
    const color = computed.getPropertyValue('--sys-'+key).trim();
    return `<div><i style="background:${color}"></i><span>${['主色','浅强调','页面','面板','正文','辅助文字'][i]}</span><code>${color}</code></div>`;
  }).join('');
  renderThemes();
  if (!$('#icons').hidden) renderIcons();
  if (!$('#docs').hidden) renderDocs();
}
function showSample() {
  const query = $('.field input').value.toLowerCase().trim();
  const matches = sites.filter(site=>[site.name,site.href,site.hint].join(' ').toLowerCase().includes(query));
  $('#matches').innerHTML = matches.map(site=>
    `<a href="${site.href}" target="_blank" rel="noreferrer">
      ${icon(resolveIcon(site.id),42)}
      <span><b>${site.name}</b><small>${site.hint}</small></span>
    </a>`).join('') || '<p>没有匹配的网站</p>';
}
$('.field input').oninput = showSample;
$('#mode').onclick = () => {
  root.dataset.theme = dark()?'light':'dark';
  apply();
};
$('#density').onchange = e=>{ root.dataset.density=e.target.value; apply() };

function renderThemes() {
  const order = ['小晴应用','行业模板','手帐'];
  const featured = entries.filter(t=>t.group==='站点');
  root.dataset.scene = featured.includes(active) ? active.key : 'blue';
  $('#featured').innerHTML = featured.map(t=>{
    const colors = t.colors[root.dataset.theme];
    const chips = [0,1,2,4].map(i=>`<i style="background:${colors[i]}"></i>`).join('');
    return `<button class="choice" data-scene="${t.key}" data-id="${t.id}" aria-pressed="${t===active}">
      <span class="landscape" aria-hidden="true"></span>
      <span class="caption">${safe(t.name)}<span class="samples">${chips}</span></span>
      ${t===active?'<span class="selected">'+ui('check')+'</span>':''}
    </button>`;
  }).join('');
  $('#others').innerHTML = order.map(group=>{
    const buttons = entries.filter(t=>t.group===group).map(t=>{
      const [brand,soft,page,raised,text] = t.colors[root.dataset.theme];
      const paint = t.paints?.map(pair=>pair[1]) || [brand,soft,page,raised,text];
      const swatch = paint.map(c=>`<i style="background:${c}"></i>`).join('');
      const style = `--label-ink:${text};--tint:${soft}`;
      return `<button class="choice" style="${style}" data-id="${t.id}" aria-pressed="${t===active}">
        <span class="mini"><strong>Aa</strong><span class="samples">${swatch}</span></span>
        <span class="caption">${safe(t.name)}${t===active?ui('check'):''}</span>
      </button>`;
    }).join('');
    return `<h2>${group}</h2><div class="grid" data-count="${buttons.length}">${buttons}</div>`;
  }).join('');
}
$('#groups').onclick = e=>{
  const target = e.target.closest('[data-id]');
  if (!target) return;
  active = entries.find(t=>t.id===target.dataset.id);
  const address = new URL(location.href);
  address.searchParams.set('templateId',active.id);
  history.replaceState(null,'',address);
  apply();
  const replacement = $('[data-id="'+active.id+'"]');
  replacement.focus({preventScroll:true});
  if (!replacement.closest('#featured') || matchMedia('(max-width: 900px)').matches) window.scrollTo(0,0);
};
function renderIcons() {
  const query = $('#search').value.toLowerCase().trim();
  const size = Number($('#size').value);
  const matches = icons.filter(item=>(item.id+' '+item.label+' '+item.group).toLowerCase().includes(query));
  $('#current').textContent = matches.length+' 枚';
  $('#result').innerHTML = grouped(matches,'group').map(group=>{
    const items = matches.filter(item=>item.group===group).map(item=>
      `<button data-icon="${item.id}" aria-pressed="${item===selectedIcon}">${icon(item,size)}<span>${safe(item.label)}</span></button>`);
    return `<h2>${group}</h2><div class="glyphs">${items.join('')}</div>`;
  }).join('') || '<p>没有匹配的图标</p>';
  $('#snippet').value = selectedIcon ? icon(selectedIcon,size,true) : '';
  $('#copy').disabled = !selectedIcon;
  $('#notice').textContent = selectedIcon?.id || '点选图标，获取引用代码';
}
for (const n of Object.values(manifest.sizes)) $('#size').add(new Option(n+' px',n,false,n===20));
$('#search').oninput = $('#style').onchange = $('#size').onchange = renderIcons;
$('#result').onclick = e=>{
  const button = e.target.closest('[data-icon]');
  if (!button) return;
  selectedIcon = resolveIcon(button.dataset.icon);
  renderIcons();
  $('[data-icon="'+selectedIcon.id+'"]').focus({preventScroll:true});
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
function renderDocs() {
  const labels = {design:'设计规则书',tokens:'明暗主题变量',density:'密度变量',rulebook:'结构化规则'};
  $('#files').innerHTML = Object.entries(active.files).map(([key,path])=>
    `<a download href="${path}"><b>${labels[key]} ↓</b><code>${path.split('/').pop()}</code></a>`).join('');
  $('tbody').innerHTML = active.checks.filter(c=>c.mode==='light').map(c=>{
    const other = active.checks.find(d=>d.name===c.name && d.mode==='dark');
    return `<tr><td>${c.name}</td><td>${c.ratio.toFixed(2)}</td><td>${other.ratio.toFixed(2)}</td><td>${c.min}</td></tr>`;
  }).join('');
  $('#adjusted').innerHTML = active.adjustments.map(a=>`<p>${a.mode} · ${a.token}　${a.from} → ${a.to}　${a.before} → ${a.after}</p>`).join('');
  $('#variants').innerHTML = Object.entries(active.variants).map(([k,v])=>`<div><code>${k}</code><b>${v}</b></div>`).join('');
}
function navigate() {
  const links = [...document.querySelectorAll('nav a')];
  const link = links.find(a=>a.hash===location.hash) || links[0];
  for (const a of links) {
    a.setAttribute('aria-current',a===link?'page':'false');
    $(a.hash).hidden = a!==link;
  }
  $('h1').textContent = link.textContent;
  apply();
  window.scrollTo(0,0);
}
window.onhashchange = navigate;
navigate();
