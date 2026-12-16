import * as THREE from "three";
import { valley, noiseTexture } from "./valley.js";
import { sunlight } from "./sunlight.js";
import { meadow } from "./meadow.js";
import { weather } from "./weather.js";
import { gardenSound } from "./sound.js";
import { growTree, loadTree } from "./tree.js";

const canvas = document.querySelector("#garden");
const status = document.querySelector("#status");
const cycle = document.querySelector("#cycle");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const year = document.querySelector("#year");
const timeline = year.parentElement;
const buttons = [...document.querySelectorAll("[data-season]")];
const verses = ["花开浅白，嫩叶初生", "青果藏叶，草间流萤", "日暖山坡，红果压枝", "冬雪无声，静待花期"];
const names = buttons.map((b) => b.textContent.trim());
const accents = ["#ffb6bd", "#cef299", "#ffbd68", "#bce7ff"];
function seasonFromURL() {
  const exact = location.hash.match(/^#time-(\d{1,3})$/);
  if (exact) return Math.min(300, Number(exact[1])) / 100;
  return Math.max(
    0,
    buttons.findIndex((b) => b.dataset.season === location.hash.slice(1))
  );
}
let selected = Math.round(seasonFromURL());
let automatic = !reduced.matches && !location.hash;
const uniforms = {
  time: { value: 0 },
  gust: { value: 0 },
  aspect: { value: 1 },
  span: { value: 8.5 },
  baseline: { value: 0.22 },
  horizon: { value: 0.405 },
  noiseMap: { value: noiseTexture() },
  season: { value: new THREE.Vector4(0, 0, 0, 0).setComponent(selected, 1) },
};

function save(url, extension) {
  const a = document.createElement("a");
  a.href = url;
  a.download = "一树四季-" + names[selected] + extension;
  a.click();
}

async function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false });
  const model = await loadTree();
  const buffer = new THREE.WebGLRenderTarget(1, 1, {
    samples: 4,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
  });
  const landscape = valley(uniforms, buffer.texture);
  const tree = new THREE.Scene();
  const root = new THREE.Group();
  tree.add(root);
  const sun = sunlight(tree);
  const lit = { ...uniforms, ...sun.uniforms };
  const { buds, apples, foliage } = growTree(root, lit, model, sun.cast);
  meadow(tree, lit);
  const sound = gardenSound(document.querySelector("#sound"));
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 135);
  const screenCamera = new THREE.Camera();
  let span,
    angle = 0,
    drag,
    wind = 0,
    lastTime = 0,
    elapsed = 0;
  let transition = 0,
    duration = 0,
    awake = 0;
  let air;
  const zoomButton = document.querySelector("#zoom");
  let zoom = 1,
    targetZoom = 1,
    pinch;
  const focus = new THREE.Vector2();

  // Keep the selected branch under the cursor as the lens moves closer.
  function applyLens() {
    const aspect = uniforms.aspect.value;
    const view = span / zoom;
    const shift = span - view;
    const base = 0.512 - 2.79 / span - 0.054 * (1 - THREE.MathUtils.smoothstep(aspect, 0.56, 0.92));
    const y = (0.5 - base) * span + focus.y * shift * 0.5;
    const x = focus.x * shift * aspect * 0.5;
    camera.position.set(x, y + 12.35, 65);
    camera.lookAt(x, y, 0);
    camera.left = (-view * aspect) / 2;
    camera.right = -camera.left;
    camera.top = view / 2;
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    uniforms.span.value = view;
    uniforms.baseline.value = 0.5 - y / view;
    uniforms.horizon.value = uniforms.baseline.value + 1.64 / view;
  }

  function aim(factor, anchor = new THREE.Vector2(0, 0.23)) {
    if (targetZoom === 1) {
      const xLimit = Math.min(1, 5 / (span * uniforms.aspect.value));
      focus.set(THREE.MathUtils.clamp(anchor.x, -xLimit, xLimit), THREE.MathUtils.clamp(anchor.y, -0.42, 0.69));
    }
    targetZoom = THREE.MathUtils.clamp(factor, 1, 3.1);
    const active = targetZoom > 1;
    document.body.classList.toggle("close-up", active);
    zoomButton.setAttribute("aria-pressed", String(active));
    zoomButton.title = active ? "还原全景" : "靠近树冠 · 滚轮或双指缩放";
    zoomButton.setAttribute("aria-label", active ? "还原全景" : "靠近树冠");
    awake = Math.max(awake, 0.1);
  }
  zoomButton.addEventListener("click", () => aim(targetZoom > 1 ? 1 : 1.93));
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      aim(targetZoom * Math.exp(-e.deltaY * (e.deltaMode === 1 ? 0.065 : 0.0028)), pointer(e));
    },
    { passive: false }
  );
  const spacing = ([a, b]) => Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
  canvas.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 2) return;
    drag = null;
    const [a, b] = e.touches;
    pinch = {
      scale: targetZoom,
      distance: Math.max(1, spacing(e.touches)),
      anchor: pointer({
        clientX: (a.clientX + b.clientX) * 0.5,
        clientY: (a.clientY + b.clientY) * 0.5,
      }),
    };
  });
  canvas.addEventListener("touchmove", (e) => {
    if (e.touches.length === 2 && pinch) aim((pinch.scale * spacing(e.touches)) / pinch.distance, pinch.anchor);
  });
  canvas.addEventListener("touchend", () => {
    pinch = null;
  });
  canvas.addEventListener("touchcancel", () => {
    pinch = null;
  });
  const initial = new THREE.Vector4();
  const weights = uniforms.season.value;

  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    const aspect = w / h;
    span = Math.max(h < 540 ? 9.2 : 8.34, (aspect < 0.8 ? 8.93 : 9.4) / aspect);
    uniforms.aspect.value = aspect;
    applyLens();
    const ratio = Math.min(Math.max(devicePixelRatio, 1.4), 2, Math.sqrt(3200000 / (w * h)));
    renderer.setSize(Math.round(w * ratio), Math.round(h * ratio), false);
    buffer.setSize(canvas.width, canvas.height);
    air ??= weather(tree, root, buds, uniforms);
    air.update(0);
    draw();
  }

  function draw() {
    foliage[0].visible = weights.w < 1;
    foliage[1].visible = weights.x > 0;
    sun.draw(renderer);
    renderer.setRenderTarget(buffer);
    renderer.setClearColor(0, 0);
    renderer.render(tree, camera);
    renderer.setRenderTarget(null);
    renderer.render(landscape, screenCamera);
  }

  function blow(direction) {
    wind = direction;
    air.blow(direction);
    sound.chime();
    awake = 5;
  }

  function updateLabels() {
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === selected)));
    document.querySelector("#verse").textContent = verses[selected];
    document.documentElement.style.setProperty("--accent", accents[selected]);
    cycle.setAttribute("aria-pressed", String(automatic));
    cycle.setAttribute("aria-label", automatic ? "暂停四季轮转" : "开启四季轮转");
    cycle.title = cycle.getAttribute("aria-label");
    cycle
      .querySelector("path")
      .setAttribute("d", automatic ? "M14 12h2.5v12H14zm5.5 0H22v12h-2.5z" : "M14 11l11 7-11 7Z");
    document.querySelector(".hint").lastChild.textContent =
      selected === 2 ? "轻点摘果 · 拖动旋转" : "拖动旋转 · 轻点起风";
  }

  function markTime(value) {
    value = THREE.MathUtils.clamp(Math.round(value * 100) / 100, 0, 3);
    year.value = Math.round(value * 100);
    const a = Math.floor(value),
      b = Math.ceil(value);
    const label = a === b ? names[a] : names[a] + "到" + names[b] + " " + Math.round((value - a) * 100) + "%";
    year.setAttribute("aria-valuetext", label);
    timeline.style.setProperty("--year", value);
    timeline.style.setProperty("--visible", Math.abs(Math.round(value) - value) > 0.19 ? 1 : 0);
  }

  function remember() {
    const value = Number(year.value);
    const hash = value % 100 ? "time-" + value : buttons[value / 100].dataset.season;
    history.replaceState(null, "", "#" + hash);
  }

  function scrub(value) {
    automatic = false;
    duration = 0;
    selected = Math.round(value);
    weights.set(0, 0, 0, 0);
    const lower = Math.floor(value);
    weights.setComponent(lower, 1 - (value - lower));
    if (value > lower) weights.setComponent(lower + 1, value - lower);
    awake = Math.max(awake, 0.1);
    updateLabels();
    markTime(value);
  }

  function choose(index, auto = false) {
    canvas.style.cursor = "";
    automatic = auto;
    initial.copy(weights);
    selected = index;
    awake = Math.max(awake, 0.1);
    transition = 0;
    duration = reduced.matches ? 0 : auto ? 4.8 : 1.65;
    elapsed = 0;
    if (!duration) weights.set(0, 0, 0, 0).setComponent(index, 1);
    if (!auto) history.replaceState(null, "", "#" + buttons[index].dataset.season);
    if (!auto || !duration) markTime(index);
    updateLabels();
  }

  buttons.forEach((button, i) => button.addEventListener("click", () => choose(i)));
  year.addEventListener("input", () => scrub(Number(year.value) / 100));
  year.addEventListener("change", remember);

  // Drag from a season icon or anywhere on its connecting line, including on touch.
  let sliding;
  timeline.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    const first = buttons[0].getBoundingClientRect();
    const last = buttons[3].getBoundingClientRect();
    sliding = {
      id: e.pointerId,
      x: e.clientX,
      left: first.x + first.width / 2,
      span: last.x - first.x,
      button: e.target.closest("button"),
    };
    timeline.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  function track(e) {
    const t = THREE.MathUtils.clamp((3 * (e.clientX - sliding.left)) / sliding.span, 0, 3);
    scrub(Math.round(t * 100) / 100);
  }
  timeline.addEventListener("pointermove", (e) => {
    if (sliding?.id !== e.pointerId) return;
    if (Math.abs(e.clientX - sliding.x) > 4) sliding.button = null;
    if (!sliding.button) track(e);
  });
  timeline.addEventListener("pointerup", (e) => {
    if (sliding?.id !== e.pointerId) return;
    if (sliding.button) choose(buttons.indexOf(sliding.button));
    else {
      track(e);
      remember();
    }
    sliding = null;
  });
  timeline.addEventListener("pointercancel", () => {
    sliding = null;
  });

  cycle.addEventListener("click", () => {
    automatic = !automatic;
    elapsed = 0;
    if (automatic) {
      history.replaceState(null, "", location.pathname + location.search);
      choose((Math.floor(Number(year.value) / 100) + 1) % 4, true);
    } else {
      scrub(Number(year.value) / 100);
      remember();
    }
  });
  window.addEventListener("hashchange", () => scrub(seasonFromURL()));
  reduced.addEventListener("change", () => choose(selected));

  function pointer(e) {
    return new THREE.Vector2((e.clientX / canvas.clientWidth) * 2 - 1, 1 - (e.clientY / canvas.clientHeight) * 2);
  }
  canvas.addEventListener("pointerdown", (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    elapsed = 0;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, angle, moved: false };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag && e.pointerType === "mouse") {
      canvas.style.cursor = apples.target(pointer(e), camera) ? "pointer" : "";
    }
    if (drag?.id !== e.pointerId) return;
    const dx = e.clientX - drag.x;
    if (Math.hypot(dx, e.clientY - drag.y) > 5) drag.moved = true;
    if (drag.moved) angle = drag.angle + (dx * 5) / Math.min(canvas.clientWidth, canvas.clientHeight);
  });
  canvas.addEventListener("lostpointercapture", () => {
    drag = null;
  });
  canvas.addEventListener("pointerup", (e) => {
    if (drag?.id !== e.pointerId) return;
    if (!drag.moved) {
      const position = pointer(e);
      const tolerance = e.pointerType === "touch" ? (16 * uniforms.span.value) / canvas.clientHeight : 0;
      if (!apples.pick(position, camera, tolerance)) blow(position.x > 0 ? -1 : 1);
      else awake = 4;
    }
    drag = null;
  });
  window.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.altKey || e.metaKey || dialog.open) return;
    if (/^[1-4]$/.test(e.key)) choose(Number(e.key) - 1);
    if (e.target !== canvas) return;
    awake = Math.max(awake, 0.1);
    if (e.key === "+" || e.key === "=") aim(targetZoom + 0.4);
    if (e.key === "-") aim(targetZoom - 0.4);
    if (e.key === "0") aim(1);
    if (e.key === "ArrowLeft") angle -= 0.19;
    if (e.key === "ArrowRight") angle += 0.19;
    if (e.key === "Enter" && apples.pick(null, camera)) {
      awake = 4;
      elapsed = 0;
    }
    if (e.key === " ") {
      blow(1);
      e.preventDefault();
    }
  });

  function frame(now) {
    // Limit redraws on high-refresh panels and ignore time spent in a hidden tab.
    if (now - lastTime < 15) {
      requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min(0.075, (now - lastTime) / 1000);
    lastTime = now;
    requestAnimationFrame(frame);
    if (document.hidden || dialog.open) return;
    if (reduced.matches && !drag && !automatic && awake <= 0 && root.rotation.y === angle) return;
    if (zoom !== targetZoom) {
      zoom = THREE.MathUtils.lerp(zoom, targetZoom, reduced.matches ? 1 : 1 - Math.exp(-dt * 10));
      if (Math.abs(zoom - targetZoom) < 0.001) zoom = targetZoom;
      applyLens();
    }
    const effectTime = !reduced.matches || wind || automatic || awake > 0.1 ? dt : 0;
    awake = Math.max(0, awake - dt);
    if (transition < duration) {
      transition = Math.min(duration, transition + dt);
      const t = THREE.MathUtils.smoothstep(transition, 0, duration);
      weights
        .set(0, 0, 0, 0)
        .setComponent(selected, 1)
        .lerp(initial, 1 - t);
      if (automatic) {
        const position = selected === 0 ? (weights.x > 0.5 ? 0 : 3) : weights.y + 2 * weights.z + 3 * weights.w;
        if (Number(year.value) !== Math.round(position * 100)) markTime(position);
      }
    } else if (automatic && !drag) {
      elapsed += dt;
      if (elapsed > 12) choose((selected + 1) % 4, true);
    }
    uniforms.time.value += effectTime;
    root.rotation.y = THREE.MathUtils.lerp(
      root.rotation.y,
      angle,
      drag || reduced.matches ? 1 : 1 - Math.exp(-dt * 14)
    );
    uniforms.gust.value = THREE.MathUtils.lerp(uniforms.gust.value, wind, 1 - Math.exp(-dt * 12));
    wind *= Math.exp(-dt * 1.64);
    if (Math.abs(wind) < 0.001) wind = 0;
    apples.update(dt, sound.drop);
    air.update(effectTime);
    draw();
  }
  if (automatic) {
    updateLabels();
    markTime(selected);
  } else scrub(seasonFromURL());
  apples.update(0, sound.drop);
  resize();
  status.hidden = true;
  window.addEventListener("resize", resize);
  document.querySelector("#photo").addEventListener("click", () => {
    draw();
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      save(url, ".png");
      setTimeout(() => URL.revokeObjectURL(url), 10000);
    });
  });
  requestAnimationFrame(frame);
}

const dialog = document.querySelector("dialog");
const copy = document.querySelector("#copy");
document.querySelector("#notes").addEventListener("click", () => {
  copy.textContent = "复制提示词";
  dialog.showModal();
});
copy.addEventListener("click", async () => {
  const prompt = document.querySelector("#prompt");
  try {
    await navigator.clipboard.writeText(prompt.innerText);
    copy.textContent = "已复制";
  } catch {
    window.getSelection().selectAllChildren(prompt);
    copy.textContent = "已选中，请手动复制";
  }
});

const fullscreen = document.querySelector("#fullscreen");
function focusMode(active) {
  document.body.classList.toggle("immersive", active);
  fullscreen.title = active ? "退出欣赏" : "全屏欣赏";
  fullscreen.setAttribute("aria-label", fullscreen.title);
  fullscreen
    .querySelector("path")
    .setAttribute("d", active ? "M4 9h5V4m11 5h-5V4M9 20v-5H4m11 5v-5h5" : "M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5");
}
fullscreen.addEventListener("click", async () => {
  if (document.fullscreenElement) {
    await document.exitFullscreen();
  } else if (document.body.classList.contains("immersive")) {
    focusMode(false);
  } else {
    // Embedded and mobile browsers may only allow an in-page view.
    try {
      await document.documentElement.requestFullscreen();
    } catch {
      focusMode(true);
    }
  }
});
document.addEventListener("fullscreenchange", () => focusMode(Boolean(document.fullscreenElement)));
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !document.fullscreenElement) focusMode(false);
});

// Stills captured from this scene are only downloaded if WebGL cannot start.
function stills() {
  const tall = matchMedia("(max-aspect-ratio: 9/10)");
  const picture = new Image();
  picture.className = "still";
  canvas.replaceWith(picture);
  status.hidden = true;
  document.querySelector("#zoom").hidden = true;
  document.querySelector("#sound").hidden = true;
  cycle.hidden = year.hidden = true;
  timeline.removeAttribute("title");
  document.querySelector(".hint").textContent = "静态预览 · 互动需 WebGL 2";
  function show() {
    const name = buttons[selected].dataset.season;
    picture.src = "./assets/seasons/" + name + (tall.matches ? "-tall" : "") + ".webp";
    picture.alt = "苹果树 · " + names[selected];
    buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(i === selected)));
    document.querySelector("#verse").textContent = verses[selected];
    document.documentElement.style.setProperty("--accent", accents[selected]);
  }
  buttons.forEach((button, i) =>
    button.addEventListener("click", () => {
      selected = i;
      history.replaceState(null, "", "#" + button.dataset.season);
      show();
    })
  );
  document.querySelector("#photo").addEventListener("click", () => save(picture.src, ".webp"));
  tall.addEventListener("change", show);
  window.addEventListener("hashchange", () => {
    selected = Math.round(seasonFromURL());
    show();
  });
  show();
}

start().catch((error) => {
  console.error(error);
  stills();
});
