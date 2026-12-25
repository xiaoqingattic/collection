const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const cover = document.querySelector('.cover');
const scenes = cover.querySelectorAll('.scene');
const pause = document.querySelector('#pause');
const works = [
  { name: '光的回声', en: 'Light Echo', href: './light-echo.html' },
  { name: '一树四季', en: 'Four Seasons', href: './webgl-scenes.html' },
  { name: '夜行', en: 'Night Walk', href: './night-walk.html' }
];
let selected = 0;
let paused = reducedMotion.matches;
let whale;

function updateCover() {
  cover.classList.toggle('paused', paused);
  pause.setAttribute('aria-label', paused ? '播放封面动画' : '暂停封面动画');
  if (selected !== 0 || paused || !coverVisible || document.hidden) {
    whale?.stop();
    return;
  }
  if (!whale) {
    const engine = window.LightEchoEngine;
    if (!engine) return;
    // Hold just before the camera starts following the whale on its dive.
    whale = engine.create(scenes[0].querySelector('canvas'), {
      initialScroll: 0.94 / engine.STORY_END,
      quality: 'high'
    });
    if (!whale) return;
    scenes[0].classList.add('ready');
    new ResizeObserver(() => whale.resize()).observe(scenes[0]);
  }
  whale.start();
}

function changeWork(step) {
  selected = (selected + step + works.length) % works.length;
  const work = works[selected];
  scenes.forEach((scene, i) => scene.classList.toggle('active', i === selected));
  cover.querySelector('h1').textContent = work.name;
  document.querySelector('#subtitle').textContent = work.en;
  document.querySelector('#enter').href = work.href;
  document.querySelector('#current').textContent = String(selected + 1).padStart(2, '0');
  cover.style.setProperty('--progress', (selected + 1) * 100 / works.length + '%');
  updateCover();
}

document.querySelector('#next').onclick = () => changeWork(1);
document.querySelector('#prev').onclick = () => changeWork(-1);
cover.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') changeWork(1);
  if (event.key === 'ArrowLeft') changeWork(-1);
});
pause.onclick = () => {
  paused = !paused;
  updateCover();
};
reducedMotion.addEventListener('change', () => {
  paused = reducedMotion.matches;
  updateCover();
});

let coverVisible = false;
const players = new Map();
function syncPlayer(stage) {
  const player = players.get(stage);
  if (stage === cover) {
    coverVisible = player.visible;
    updateCover();
  } else if (player.visible && !document.hidden) {
    player.effect.start();
  } else {
    player.effect.stop();
  }
}

const visibility = new IntersectionObserver(entries => {
  for (const entry of entries) {
    players.get(entry.target).visible = entry.isIntersecting;
    syncPlayer(entry.target);
  }
});
players.set(cover, { visible: false });
visibility.observe(cover);
document.addEventListener('visibilitychange', () => players.forEach((_, stage) => syncPlayer(stage)));

document.addEventListener('DOMContentLoaded', () => {
  for (const stage of document.querySelectorAll('.sample')) {
    const study = window.MotionEffects.get(stage.dataset.effect);
    stage.innerHTML = study.modal();
    const effect = study.init(stage, { isModal: true, prefersReducedMotion: reducedMotion });
    players.set(stage, { effect, visible: false });
    visibility.observe(stage);
  }
});

const recent = document.querySelector('#recent');
for (const site of SITES.slice(-3).reverse()) {
  const item = document.createElement('li');
  const link = document.createElement('a');
  link.href = site.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  const icon = document.createElement('b');
  icon.textContent = site.glyph;
  icon.style.background = 'linear-gradient(135deg,' + site.colorA + ',' + site.colorB + ')';
  icon.setAttribute('aria-hidden', 'true');
  const info = document.createElement('span');
  const title = document.createElement('strong');
  title.textContent = site.name;
  const focus = document.createElement('small');
  focus.textContent = site.focus;
  info.append(title, focus);
  const tags = document.createElement('span');
  tags.textContent = site.tags.join('  ·  ');
  link.append(icon, info, tags);
  item.append(link);
  recent.append(item);
}
