// Synthesise wind, a pentatonic chime and the thud of a fallen apple. Only start after a gesture.
export function gardenSound(button) {
  let context, master, timer;
  let enabled = false;
  const pitches = [293.66, 329.63, 440, 493.88, 587.33, 659.26, 880];
  function tone(frequency, volume, seconds, end = frequency) {
    if (!enabled || document.hidden) return;
    const t = context.currentTime;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.frequency.setValueAtTime(frequency, t);
    oscillator.frequency.exponentialRampToValueAtTime(end, t + seconds);
    envelope.gain.setValueAtTime(0, t);
    envelope.gain.linearRampToValueAtTime(volume, t + 0.019);
    envelope.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
    oscillator.connect(envelope).connect(master);
    oscillator.start(t);
    oscillator.stop(t + seconds);
  }

  function chime() {
    const f = pitches[Math.floor(Math.random() * pitches.length)];
    tone(f, 0.092, 3.6);
    tone(f * 2.01, 0.028, 1.9);
    tone(f * 3.96, 0.01, 0.8);
  }
  function ambient() {
    chime();
    timer = setTimeout(ambient, 2400 + Math.random() * 4500);
  }
  function start() {
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);
    const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    const wind = context.createBufferSource();
    wind.buffer = buffer;
    wind.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 520;
    const volume = context.createGain();
    volume.gain.value = 0.12;
    wind.connect(filter).connect(volume).connect(master);
    wind.start();
    const swell = context.createOscillator();
    swell.frequency.value = 0.1;
    const range = context.createGain();
    range.gain.value = 180;
    swell.connect(range).connect(filter.frequency);
    swell.start();
  }
  button.hidden = !window.AudioContext;
  button.addEventListener("click", async () => {
    if (!context) start();
    await context.resume();
    enabled = !enabled;
    master.gain.setTargetAtTime(enabled ? 0.65 : 0, context.currentTime, 0.055);
    clearTimeout(timer);
    if (enabled) ambient();
    button.setAttribute("aria-pressed", String(enabled));
    button.title = enabled ? "关闭声音" : "开启声音";
    button.setAttribute("aria-label", button.title);
  });
  document.addEventListener("visibilitychange", () => {
    if (!context) return;
    if (document.hidden) context.suspend();
    else if (enabled) context.resume();
  });
  return { chime, drop: () => tone(145, 0.19, 0.16, 47) };
}
