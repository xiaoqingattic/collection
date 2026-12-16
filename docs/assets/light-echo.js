/* Light Echo · woven surfaces and drifting light, rendered in WebGL 1. */
(function () {
  window.MotionEffects = window.MotionEffects || {
    _entries: new Map(),
    register(name, def) { this._entries.set(name, def); },
    get(name) { return this._entries.get(name); },
    has(name) { return this._entries.has(name); }
  };

  const PROMPT_TEXT = '靛蓝的浪峰压成一头鲸的背脊。银蓝的光丝从下颌一路延伸到尾鳍，水面漏下几束窄窄的光。鲸向左游，肩先侧过来，胸鳍一前一后划过光束。用五秒让它翻完一圈，背脊的金线重新亮起来，尾鳍最后翻正。鲸沿一道宽弧游近。视点留在水中，缓缓抬头，下颌、胸鳍和一条条腹纹从头顶掠过。尾鳍扫过，水流推得视野轻轻一晃，几颗亮晶晶的气泡擦过镜头。顺着尾鳍转身，跟上同一头游远的鲸。它在斜照的金光下浮起，呼出一缕银蓝的细雾。水珠向上飞，顶端先染上金色，沿着弧线卷成花苞。薄雾的最后一缕离开鲸背，最外层的花瓣舒展，金光顺着花脉跑向瓣尖。让刚开的花和缓缓下潜的鲸在画面里多停留两秒。鲸游向左下方，花渐渐占满视野，内层花瓣依次打开。花瓣从尖端散成余光，最后一瓣收成金色的水滴。水滴落下，涟漪把倒影切成碎金，暖光渐渐转为银蓝。水面升过头顶，远处的鲸影从右下方游过，鲸背的一线光卷成开场的浪峰。停留时四幕缓慢循环，滚动随时接手。';

  const CHAPTERS = [
    { index: '01', at: 0, start: 0, id: 'river-in', title: '初潮', en: 'First tide', accent: '#efb799',
      deep: [0.055,0.16,0.46], mid: [0.22,0.63,0.82], warm: [0.93,0.94,1.0], bg: [0.049,0.049,0.074] },
    { index: '02', at: 1, start: 0.82, id: 'creature', title: '潜游', en: 'Pelagic', accent: '#96d9dc',
      deep: [0.035,0.14,0.36], mid: [0.14,0.59,0.68], warm: [0.67,0.93,0.85], bg: [0.034,0.058,0.077] },
    { index: '03', at: 2, start: 1.75, id: 'bloom', title: '花信', en: 'Night bloom', accent: '#e7a5b2',
      deep: [0.18,0.07,0.38], mid: [0.66,0.26,0.51], warm: [1.0,0.65,0.34], bg: [0.070,0.040,0.068] },
    { index: '04', at: 3.1, start: 2.7, id: 'river-out', title: '余晖', en: 'Afterglow', accent: '#e3ca8c',
      deep: [0.10,0.14,0.28], mid: [0.50,0.35,0.39], warm: [1.0,0.66,0.33], bg: [0.056,0.044,0.058] }
  ];

  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (t) => t * t * (3 - 2 * t);

  const STORY_END = 4.5;
  const DIVE_START = 3.42;
  // The whale travels a circle tangent to the eye's vertical axis. One body
  // length takes about four seconds. Each part crosses the same point in turn.
  const ORBIT_RADIUS = 3.32;
  const SWIM_SPEED = 2*Math.PI*ORBIT_RADIUS/21;
  const ROLL_START = 1.65;
  const ROLL_END = 6.37;
  const TAIL_LAG = 0.42;
  const OVERHEAD = 12.35;
  const TAIL_SWEEP = OVERHEAD + 1.60/SWIM_SPEED;
  const WAKE_START = TAIL_SWEEP - 0.29;
  const WAKE_END = TAIL_SWEEP + 1.70;
  const FOLLOW_THROUGH = TAIL_SWEEP + 2.8;
  const BLOOM_DURATION = 11.4;

  // The tail stroke pulls the water in, then pushes the viewer back and
  // sideways. Sample the same damped motion on pause, resume and slow frames.
  function tailWake(t, weight) {
    const age = t - TAIL_SWEEP;
    if (!weight || t <= WAKE_START || t >= WAKE_END) {
      return { age, x: 0, y: 0, roll: 0, spray: false };
    }
    const push = Math.max(0, age);
    const draw = smooth(clamp((age+0.29)/0.29,0,1))*(1-smooth(clamp(push/0.16,0,1)));
    const decay = weight*Math.exp(-3.25*push)*(1-smooth(clamp((age-1.17)/0.48,0,1)));
    const lift = decay*(Math.sin(9.6*push)-0.11*draw);
    const sway = decay*(Math.sin(6.7*push)-0.08*draw);
    const jolt = decay*Math.exp(-4.2*push)*Math.sin(26*push);
    return {
      age, spray: age > -0.06,
      x: -0.083*sway+0.012*jolt,
      y: 0.125*lift+0.022*jolt,
      roll: 0.048*sway+0.009*lift
    };
  }

  const ramp = (a,b,t) => smooth(clamp((t-a)/(b-a),0,1));

  // Ease through the plume, then linger on the first petals above the whale.
  // All three ramps have zero velocity at their ends, including at the joins.
  function bloomProgress(t) {
    return smooth(t + 0.12*ramp(0,0.49,t) - 0.185*ramp(0.386,0.83,t)
      + 0.065*ramp(0.76,1,t));
  }

  // A fixed observer turns and looks up. Use the signed chord from the eye
  // to the whale, then rotate the whole scene around the eye, never the tail.
  function trackWhale(t) {
    const arc = (OVERHEAD-t)*SWIM_SPEED/ORBIT_RADIUS;
    const chord = 2*ORBIT_RADIUS*Math.sin(arc/2);
    const cross = ramp(0.2,7.8,t);
    // Turn under the passing tail, then level the gaze on the far side.
    const turn = ramp(TAIL_SWEEP-0.4,16.9,t);
    const bearing = 0.22-0.382*cross+0.26*ramp(7.8,13.2,t)
      - (Math.PI-0.085)*turn - 0.09*ramp(16.9,20,t);
    const heading = Math.PI/2 - arc/2 - bearing;
    const yaw = Math.atan2(Math.sin(heading),Math.cos(heading));
    const climb = clamp((t-4.5)/7.3,0,1);
    const altitude = 0.62 + 1.10*smooth(climb);
    const slope = 6.60*climb*(1-climb)/7.3;
    const pitch = Math.atan(slope/SWIM_SPEED);
    const tilt = 0.10+0.21*ramp(3.4,8.2,t)+1.08*ramp(7.45,14.2,t)
      - 0.96*ramp(14.56,16.96,t) - 0.18*ramp(16.96,20,t);
    const pan = arc/2-bearing;
    const depth = chord*Math.cos(bearing)-0.17*Math.sin(pan);
    const x = chord*Math.sin(bearing)-0.17*Math.cos(pan);
    const y = altitude*Math.cos(tilt)-depth*Math.sin(tilt);
    const z = 5.6-depth*Math.cos(tilt)-altitude*Math.sin(tilt);
    return [x,y,z,yaw,pitch,tilt];
  }

  // A single focal length from the full-body roll through the overhead pass.
  function trackingLens(aspect, embedded) {
    return Math.min(embedded ? 1.64 : 2.08,1.18*aspect);
  }

  function swimClock() {
    let elapsed = 0, lastTime = 0, inShot = false, phase = 0;
    return (s, time) => {
      const active = s > 0.68 && s < 1.28;
      const dt = time-lastTime;
      if (!active) elapsed = 0;
      else if (inShot && s >= 0.95 && (s <= 1.14 || elapsed >= WAKE_START)) {
        if (!elapsed) {
          const delta = (dt-TAIL_SWEEP-time)*1.38+3.72;
          phase = Math.atan2(Math.sin(delta),Math.cos(delta));
        }
        elapsed = Math.min(elapsed+dt,FOLLOW_THROUGH+4);
      }
      inShot = active;
      lastTime = time;
      const t = elapsed;
      // Blend back to a broadside pose even when a scroll skips the pass.
      const weight = ramp(0.68,0.95,s)*(1-ramp(1.015,1.28,s));
      const [x,y,z,yaw,pitch,lookUp] = trackWhale(t);
      const approach = weight*ramp(0,ROLL_START,t);
      const roll = ramp(ROLL_START,ROLL_END,t);
      const tailRoll = ramp(ROLL_START+TAIL_LAG,ROLL_END+TAIL_LAG,t);
      const glide = ramp(ROLL_END+TAIL_LAG,10.6,t)*(1-ramp(11.6,15.4,t));
      const bank = 0.49+0.14*Math.sin(time*0.48);
      // Unwind to the nearer upright pose if the viewer scrolls out mid-roll.
      const turns = roll > 0.5 ? roll-1 : roll;
      const stroke = time*1.38;
      // Allow a whole stroke to synchronise the flukes with the crossing.
      // Compressing this into the opening dissolve can reverse their motion.
      const sync = weight*ramp(0,4.25,t)*(1-ramp(TAIL_SWEEP,19.3,t));
      const beat = stroke+lerp(0.22*Math.sin(stroke),phase,sync);
      // The wide shot is a function of story position so a scroll in either
      // direction always puts the blowhole at the source of the plume.
      const rise = ramp(1.0,1.29,s);
      const exhale = ramp(1.28,1.54,s);
      const leave = ramp(1.47,1.94,s);
      const surface = rise*(1-ramp(1.94,2.0,s));
      const wideX = surface*(0.37-0.36*exhale-1.17*leave);
      const wideY = surface*(0.03-0.53*exhale-1.01*leave);
      const wideZ = surface*(0.21-0.39*exhale-1.59*leave);
      return {
        x:x*weight+wideX, y:y*weight+wideY, z:z*weight+wideZ,
        yaw:yaw*weight+surface*(-0.14+0.32*leave),
        lookUp:lookUp*weight, approach, beat, t,
        roll: lerp(bank,2*Math.PI*turns-0.18*glide,approach),
        pitch: lerp(lerp(0.19+0.066*Math.sin(beat-0.6)+0.08*Math.sin(time*0.44),
          0.13-0.185*exhale-0.17*leave,surface),pitch,weight),
        bend: -weight/ORBIT_RADIUS,
        twist: 2*Math.PI*(tailRoll-roll)*approach,
        wake: tailWake(t,approach),
        pan: ramp(0,10.2,t)-0.5-0.75*ramp(13.6,17.8,t),
        visibility: (1-0.23*exhale)*(1-ramp(1.59,1.916,s)),
        passing: approach > 0.60,
        overhead: approach*ramp(0.10,1.25,lookUp)
      };
    };
  }

  // When a scroll interrupts the final morph, ease the wave back into the
  // whale and finish before the underwater layer leaves the frame.
  function advanceReprise(current, target, story, dt) {
    if (target >= current || !dt) return target;
    const underwater = ramp(DIVE_START,STORY_END,story);
    return Math.min(underwater, Math.max(target, current - dt * 1.6));
  }

  // After contact the wave can run out by itself.
  // Scrubbing backwards unwinds the remaining distance back to the same impact.
  function firstRippleClock() {
    let extent = 0, lastDistance = 0, lastTime = 0;
    return (story, time, running) => {
      const distance = clamp((story - 2.70) / 0.37, 0, 1);
      const dt = clamp(time - lastTime, 0, 0.08);
      if (story < 2.70 || distance === 1) extent = distance;
      else if (!running && distance !== lastDistance) extent = distance;
      else if (distance < lastDistance) extent *= distance / lastDistance;
      else if (running) extent = Math.min(1, Math.max(distance, extent + dt / 2.4));
      lastDistance = distance;
      lastTime = time;
      return extent;
    };
  }

  function sampleChapterState(scrollNorm) {
    const story = clamp(scrollNorm, 0, 1) * STORY_END;
    const i0 = Math.min(2, Math.floor(story));
    const c0 = CHAPTERS[i0], c1 = CHAPTERS[i0 + 1];
    const t = smooth(clamp((story - c0.at) / (c1.at - c0.at), 0, 1));
    const palette = key => c0[key].map((v, j) => lerp(v, c1[key][j], t));
    const dive = ramp(DIVE_START,STORY_END,story);
    const ocean = [0.014, 0.053, 0.10];
    return {
      deep: palette('deep'), mid: palette('mid'), warm: palette('warm'),
      bg: palette('bg').map((v, j) => lerp(v, ocean[j], dive)),
      dive, chapterIndex: CHAPTERS.reduce((active, ch, i) => story >= ch.start ? i : active, 0)
    };
  }

  // One stroke climbs the back of the swell, hooks over the lip and sweeps
  // through the trough. The static 2D renderer follows the same Bézier path.
  const waveProfile = [
    [-2.72,-0.83], [-1.77,-0.81], [-1.62,0.24], [-0.91,0.94],
    [-0.32,1.55], [0.53,1.54], [0.74,0.61],
    [0.20,1.27], [-1.05,0.70], [-0.62,-0.10],
    [-0.14,-1.12], [1.41,-0.95], [2.67,-0.49]
  ];
  const waveSegmentsGLSL = [0,1,2,3].map(i => {
    const points = waveProfile.slice(i*3,i*3+4).map(([x,y]) => `vec2(${x.toFixed(2)},${y.toFixed(2)})`);
    const curve = `cubicArc(${points.join(', ')}, t*4.0-${i}.0)`;
    return i === 3 ? `return ${curve};` : `if (t < ${((i+1)/4).toFixed(2)}) return ${curve};`;
  }).join('\n');

  // Each of the 24 patches is a band of silk, part of a whale, or a whole petal.
  // Threads and motes use the same deformation, including during a transition.
  const SCULPTURE_VERT = `
    precision highp float;
    attribute vec4 aSample; // longitudinal position, transverse position, patch, light seed
    uniform float uTime, uScroll, uAspect, uDpr, uMotes, uGallery, uLayer, uFirstRipple, uReprise;
    uniform vec4 uCruise, uPass, uWake;
    uniform float uDive;
    uniform vec3 uStroke;
    uniform vec3 uFlex;
    uniform vec2 uLens;
    uniform vec3 uTrail[6];
    uniform vec2 uPointerVel, uPulseOrigin;
    uniform float uPulseAge;
    varying vec3 vEye;
    varying vec4 vSilk;
    varying float vLight;

    const float PI = 3.14159265359;
    const float TAU = 6.28318530718;
    mat2 rot2(float a) { return mat2(cos(a), -sin(a), sin(a), cos(a)); }

    vec2 cubicArc(vec2 a, vec2 b, vec2 c, vec2 d, float t) {
      float k = 1.0-t;
      return k*k*k*a + 3.0*k*t*(k*b+t*c) + t*t*t*d;
    }

    vec2 waveSection(float t) {
      ${waveSegmentsGLSL}
    }

    vec3 breakingWave(float u, float across, float time) {
      float surge = sin(time*0.50 - across*1.27);
      float lip = exp(-pow(abs(u-0.50)*8.0,2.0));
      float t = clamp(u + 0.024*sin(PI*u)*(surge + 0.45*sin(3.4*across)),0.0,1.0);
      vec2 section = waveSection(t);
      float peak = exp(-1.45*(across+0.26)*(across+0.26));
      float spread = pow(max(0.0,sin(u*PI)),0.69);
      section.y = -0.77 + (section.y+0.77)*(0.61+0.46*peak+0.045*surge);
      section.x += across*spread*(0.48+0.13*sin(t*TAU)) + lip*(0.22*across + 0.14*surge);
      section.y += across*spread*0.22 + lip*(0.078*cos(across*12.9-time*0.63)+0.033*sin(across*25.1));
      section.y += 0.073*sin(10.2*u+3.3*across-time*0.63)*smoothstep(0.62,0.9,u);
      return vec3(section, -0.91*across*spread + 0.16*cos(t*TAU) - 0.08);
    }

    // The stroke travels down the spine. Both lobes hinge on its last point.
    float spine(float u, float beat) {
      return 0.16*sin(u*PI) + (0.045+0.53*u*u*u)*sin(beat - 3.65*u);
    }

    vec3 whale(float u, float v, float patch, float time) {
      float approach = uPass.x;
      float beat = uStroke.x + (time-uTime)*1.38;
      vec3 p;
      if (patch < 16.0) {
        float theta = (patch + v) / 16.0 * TAU;
        float snout = approach*(1.0-smoothstep(0.04,0.40,u));
        float profile = pow(max(0.0, sin(pow(u, 0.73) * PI)), 0.49-0.17*snout);
        float girth = profile * (0.49 + 0.13*smoothstep(0.0,0.27,u) - 0.51*smoothstep(0.32,0.89,u));
        float dorsal = 0.16 * exp(-pow(abs(u-0.63)/0.045, 2.0)) * pow(max(0.0, cos(theta)), 9.0);
        p = vec3(-2.24+3.84*u, cos(theta)*girth*(1.0-0.46*snout) + dorsal + spine(u,beat),
                 sin(theta)*girth*(0.94+0.58*snout+0.10*approach));
        p.x -= 0.13*pow(u,5.0)*pow(abs(sin(beat-3.65)),2.0);
      } else if (patch < 22.0) {
        float side = patch < 19.0 ? -1.0 : 1.0;
        float chord = (mod(patch-16.0,3.0)+v)/3.0*2.0-1.0;
        float fan = sin(beat-1.35*u+side*0.53);
        p = vec3(-0.96 + u*(1.12+0.15*fan) + chord*(0.15+0.22*sin(u*PI))*(1.0-u*u),
          spine(0.333,beat)-0.29 - 0.73*u + 0.29*u*fan + (0.14-0.25*u)*chord*(1.0-u),
          side*(0.44 + u*(1.04+0.13*fan)));
        p.yz += approach*u*vec2(0.53,side*0.34);
      } else {
        float side = patch < 23.0 ? -1.0 : 1.0;
        float hinge = beat-3.65;
        // The leading edge meets the spine, while the rear edge
        // sweeps into a shallow notch between the two flukes.
        float lead = 0.68*u*u-0.30*sin(PI*u)-0.066*(1.0-u)*(1.0-u);
        float aft = 0.44+0.24*u*u-0.089*sin(PI*u)-0.10*exp(-17.0*u);
        float camber = 0.09*sin(PI*v)*smoothstep(0.0,0.24,u)*(1.0-smoothstep(0.62,1.0,u));
        vec2 blade = rot2(0.64*cos(hinge-0.55*u)-0.12) * vec2(mix(lead,aft,v),camber);
        p = vec3(1.59-0.13*pow(abs(sin(hinge)),2.0)+blade.x,
          spine(1.0,beat)+blade.y+u*u*(0.13-0.23*cos(hinge)),side*u*1.06);
      }
      // The shoulders lead. Twist reaches the tail later, while the centreline
      // arcs through the turn and each cross-section follows its own tangent.
      float bank = uStroke.y+uFlex.y*smoothstep(-1.0,1.85,p.x);
      // Bubbles retain the orientation of the fluke when they detached.
      if (time < uTime) {
        float duration = ${(ROLL_END-ROLL_START).toFixed(2)};
        float earlier = smoothstep(0.0,duration,uFlex.z+time-uTime);
        bank += TAU*approach*(earlier-smoothstep(0.0,duration,uFlex.z));
        // Place detached bubbles back along the same curved path.
        p.x += (uTime-time)*${SWIM_SPEED.toFixed(5)}*approach;
      }
      float bend = uFlex.x*p.x;
      p.yz = rot2(bank) * p.yz;
      p.xy = rot2(uStroke.z) * p.xy;
      // Convert arc length to chord length so a steering stroke cannot stretch the body.
      float chordLength = p.x*(1.0-bend*bend/24.0);
      p.xz = rot2(uCruise.w+0.5*bend)*vec2(chordLength,0.0)
           + rot2(uCruise.w+bend)*vec2(0.0,p.z);
      return p + uCruise.xyz;
    }

    vec3 flower(float u, float v, float patch, float time) {
      float tier = patch < 6.0 ? 0.0 : (patch < 14.0 ? 1.0 : 2.0);
      float slot = tier < 0.5 ? patch : (tier < 1.5 ? patch-6.0 : patch-14.0);
      float count = 6.0 + 2.0*tier;
      float azimuth = slot/count*TAU + (tier == 1.0 ? 0.39 : 0.08*tier) + time*0.055;
      float elevation = mix(1.05,0.17,tier*0.5) + 0.075*sin(time*0.51 + tier*0.6);
      // The outer petals loosen first. Their tips uncurl as the bud opens.
      float delay = 0.043*(2.0-tier) + 0.037*u;
      float folded = 1.0-smoothstep(1.43+delay,1.85+delay,uScroll);
      azimuth += folded*(0.76-0.48*u);
      elevation = mix(elevation,1.25-0.14*tier+0.29*u,folded);
      float width = sin(pow(u,0.82)*PI)*(1.0-0.22*u);
      float len = (0.10 + u*(0.78 + 0.38*tier))*(1.0+0.035*sin(time*0.51));
      float side = (v*2.0-1.0)*(0.28+0.085*tier)*width;
      float height = len*sin(elevation) + sin(u*PI*0.82)*(0.64-0.18*tier)
        - 0.16*pow(u,2.6)*(0.4+0.3*tier) + pow(abs(2.0*v-1.0),1.85)*0.15*width - 0.34;
      float radial = len*cos(elevation);
      radial += folded*0.26*sin(PI*u);
      side *= 1.0-0.38*folded;
      vec3 p = vec3(cos(azimuth)*radial - sin(azimuth)*side, height,
        sin(azimuth)*radial + cos(azimuth)*side);
      p = mix(p,0.64*p-vec3(0.0,0.30,0.0),folded);
      p.yz = rot2(-0.62 + 0.05*sin(time*0.3))*p.yz;
      p.xy = rot2(-0.08)*p.xy;
      return (p - vec3(0.0,-0.06,0.0))*1.29;
    }

// The last, outermost petal and the water share this point in object space.
const vec3 dropContact = vec3(0.10, -0.30, 0.0);

vec3 petalToDrop(float u, float v, float patch, float t, float s) {
  vec3 p = flower(u, v, patch, t);
  if (patch < 22.5) {
    float drift = smoothstep(2.035, 2.51, s);
    float yaw = patch * 2.39996;
    p.xz *= 1.0 + 0.23 * drift;
    p += drift * vec3(0.17*cos(yaw), 0.14+0.13*sin(yaw)-0.39*drift, 0.16*sin(yaw));
    if (uMotes > 0.5) {
      // The threads dissolve from the tips. Their embers coast out and fall
      // across the reflection while the remaining petal folds in on itself.
      float seed = aSample.w;
      float shed = smoothstep(2.06+0.11*(1.0-u),2.59,s);
      float angle = yaw+seed*TAU+0.57*t;
      p.xz += shed*(0.18+0.68*seed)*vec2(cos(angle),sin(angle));
      p.y += shed*(0.64*seed-(0.73+0.81*seed)*shed);
    }
    return p;
  }

  float detach = smoothstep(2.015, 2.30, s);
  float fold = smoothstep(2.31, 2.55, s);
  // Keep the last vein attached to the lower pole of the forming droplet.
  float blade = 1.0-u;
  float side = (2.0*v-1.0)*(1.0-0.72*fold);
  float width = 0.61*pow(max(0.0,sin(pow(blade,1.22)*PI)),0.77);
  float bend = sin(blade*PI);
  vec3 sheet = vec3(0.79*blade*blade-0.54*bend,1.34*blade+0.21*bend,0.32*bend);
  sheet.xy += width*side*vec2(0.94,-0.31);
  sheet.y += width*(0.21*side*side-0.09*side);
  sheet.z += width*(0.70+0.94*fold)*side*side+0.14*side*width;
  sheet.xy = rot2(0.055*sin(t*0.56)-0.24*fold)*sheet.xy;
  sheet = vec3(0.10,0.57,0.0)+sheet*0.82;
  p = mix(p,sheet,detach);

  // u=1 is the hanging point of the petal and the lower pole of the drop.
  float h = 1.0-u;
  float ang = TAU*v;
  float fall = clamp((s-2.55)/0.15,0.0,1.0);
  float absorb = smoothstep(0.0,0.163,uFirstRipple);
  float bulge = 0.182*pow(max(0.0,sin(PI*pow(h,0.70))),0.83)*(1.0-0.36*h);
  vec3 droplet = dropContact + vec3(bulge*(1.0+0.95*absorb)*cos(ang),
                    0.89*(1.0-fall*fall) + 0.423*h*(1.0-0.98*absorb),
                    bulge*(1.0+0.95*absorb)*sin(ang));
  return mix(p,droplet,fold);
}

vec3 storyWater(float u, float v, float patch, float t) {
  float r = (patch+v)/24.0;
  float a = TAU*u;
  float dive = uDive;
  float spread = 1.0+0.30*smoothstep(2.88,3.65,uScroll)+0.08*dive;
  float radius = 2.85*r*(1.0+0.011*sin(3.0*a+7.2*r-0.27*t))*spread;
  vec2 plane = vec2(cos(a),sin(a))*radius;
  float first = uFirstRipple;
  float front = 1.15*(1.0-pow(1.0-first,1.55));
  float crest = exp(-pow(abs((r-front)/0.030),2.0))*sin(PI*first);
  float localWave = 0.037*sin(r*TAU*3.2-0.81*t)*(1.0-r);
  // The water remains still at r=0 through impact, even when the clock runs.
  float lift = (localWave + 0.052*crest)*smoothstep(0.0,0.09,r);
  return dropContact + vec3(plane.x, 1.98*dive + mix(-0.32,0.21,dive)*plane.y + lift,
                              0.35*plane.y - 0.34*dive);
}

    // The last sighting stays beyond the rings. The whale crosses from the
    // lower right and its illuminated back lifts into the next crest.
    vec3 returningWhale(float u, float v, float patch, float t) {
      vec3 p = whale(u,v,patch,t);
      float glide = smoothstep(0.0,0.72,uReprise);
      p.xz = rot2(-0.44+0.33*uDive+0.27*glide)*p.xz;
      vec3 offset = vec3(1.84-1.48*uDive-0.80*glide,
                         -1.62+1.39*uDive+0.55*glide,-1.48+0.94*uDive);
      return p*mix(0.56,0.89,uDive)+offset;
    }

    vec3 waveRidge(float u, float lane) {
      float arch = sin(PI*u);
      float girth = 0.38*arch;
      return vec3(-2.20+4.27*u,(0.55+girth*cos(lane*TAU))*arch-0.19*u,
                  girth*sin(lane*TAU));
    }

    // Short streaks follow the sweep of the flukes.
    void wakeFlow(out vec2 arc, out vec2 flow, out vec2 curl, out float speed, out float delay) {
      float wing = 2.0*aSample.x-1.0;
      float seed = aSample.w;
      speed = fract(43.73*seed + 0.41*aSample.z);
      delay = -0.055+0.096*abs(wing)+0.47*pow(seed,4.0);
      float eddy = aSample.z*2.39996 + 8.0*seed;
      arc = vec2(0.85*wing,-0.06-0.34*abs(wing)+0.12*wing);
      arc.y += (aSample.y-0.50)*(0.29+0.86*speed);
      flow = vec2(0.26*sin(eddy)-0.07,0.52*cos(eddy)+0.20);
      curl = vec2(-0.42*wing,0.8*abs(wing)-0.19);
    }

    void spray(vec2 metric) {
      vec2 arc,flow,curl;
      float speed,delay;
      wakeFlow(arc,flow,curl,speed,delay);
      float seed = aSample.w;
      float duration = 0.39+0.73*speed;
      float age = (uWake.w-delay)/duration;
      if (age <= 0.0 || age >= 1.0) {
        gl_Position = vec4(2.0,2.0,0.0,1.0);
        gl_PointSize = 1.0;
        return;
      }
      float depth = 1.0-0.95*age;
      vec2 ray = (arc+age*(flow+(1.0-age)*curl))/depth;
      vec2 velocity = (flow+curl*(1.0-2.0*age)+0.95*ray)/(depth*duration);
      ray = rot2(uWake.z)*ray + uWake.xy*(0.7+0.30/depth);
      ray *= min(1.0,uAspect);
      float gain = 0.25+0.75*pow(fract(seed*137.31),3.0);
      float width = (1.9+5.7*gain)/depth;
      float streak = min(46.0,(0.74+2.40*speed)*length(velocity));
      float blur = smoothstep(0.64,0.96,age);
      float size = width*(1.0+1.4*blur)+streak;
      gl_Position = vec4(ray/metric,0.0,1.0);
      gl_PointSize = min(112.0,uDpr*size);
      vec2 dir = rot2(uWake.z)*velocity;
      float fade = smoothstep(0.0,0.19,age)*(1.0-smoothstep(0.68,0.99,age));
      vSilk = vec4(dir/max(length(dir),0.001),streak/size,fade*gain*uPass.x);
      vEye = mix(vec3(0.41,0.89,1.0),vec3(1.0,0.84,0.56),smoothstep(0.72,0.97,aSample.y));
      vLight = blur;
    }

    // One curling plume per petal. The source is a point on the animated
    // dorsal surface, with the same pose and projection as the animal.
    vec3 breathBloom(float u, float v, float patch, float seed) {
      float s = uScroll;
      vec3 petal = flower(u,v,patch,uTime);
      if (s >= 1.93) return petal;
      float grow = smoothstep(1.51,1.93,s);
      float portrait = 1.0-smoothstep(0.62,1.27,uAspect);
      float lift = 0.86+0.46*portrait;
      petal = petal*mix(0.46,1.0,grow)+vec3(-0.04,lift,0.0)*(1.0-grow);
      if (s >= 1.78) return petal;

      vec3 vent = whale(0.263,0.20,1.0,uTime);
      float jet = smoothstep(1.225,1.467,s);
      float drift = smoothstep(1.36,1.62,s);
      float slip = smoothstep(1.47,1.65,s);
      float mist = max(0.0,seed);
      float phi = patch*2.399963 + 0.26*(v-0.5) + 0.17*uTime;
      float curl = sin(4.2*u+phi*2.0-uTime*1.32);
      float reach = u*(1.41+0.26*cos(3.0*phi)+0.15*mist);
      float wind = 0.36+0.52*drift;
      float fan = u*u*(0.58+0.25*curl)*(0.64+0.33*v+0.46*mist);
      float flow = phi+0.61*curl*u+0.58*u+mist*0.65;
      vec3 plume = vec3(fan*cos(flow)+wind*u*u+0.08*curl*u,
                        reach*(1.0+0.13*drift)-0.26*fan*fan, fan*sin(flow));
      plume.y *= 1.0+0.29*portrait;
      plume = vent + jet*plume;
      // The high droplets catch the gold first. The last thread detaches
      // from the back while the tips are already finding their petal veins.
      float tier = patch < 6.0 ? 2.0 : (patch < 14.0 ? 1.0 : 0.0);
      float loosen = smoothstep(1.403+0.083*(1.0-u),1.710+0.026*tier,s);
      plume += slip*vec3(0.68-0.27*u,1.18*(1.0-u),0.0);
      // A widening spiral in the mist untwists into the petal ribs.
      float spiral = (0.46+0.33*mist)*sin(PI*loosen)*u;
      plume.xz += spiral*vec2(cos(flow+2.1*loosen),sin(flow+2.1*loosen));
      return mix(plume,petal,loosen);
    }

    void main() {
      vec2 metric = vec2(uAspect,1.0);
      if (uMotes > 1.5) { spray(metric); return; }
      float seed = aSample.w;
      float u = aSample.x;
      float v = aSample.y;
      float patch = aSample.z;
      float lane = (patch+v)/24.0;
      float tide = 1.0-smoothstep(0.0,0.96,uScroll)+uReprise;
      float dusk = smoothstep(2.24,2.97,uScroll)*(1.0-uReprise);
      float swimming = uLayer == 3.0 ? 1.0-uReprise :
        (uLayer == 0.0 ? smoothstep(0.60,0.99,uScroll) : 0.0);
      float pass = swimming*uPass.x;
      if (uMotes > 0.5) {
        u = fract(u + uTime*(0.014 + seed*0.009));
        float toLip = 2.0*u-1.0;
        u = mix(u,0.50 + 0.5*toLip*abs(toLip),0.92*tide);
      }
      float fiber = max(0.0,-seed);
      if (fiber > 0.0 && uScroll >= 0.68 && uReprise == 0.0) {
        gl_Position = vec4(2.0,2.0,0.0,1.0);
        return;
      }
      vec3 p;
      if ((uLayer == 0.0 && uScroll < 1.0) || (uLayer == 3.0 && uReprise > 0.0)) {
        float across = 2.0*lane-1.0;
        if (fiber > 0.0) {
          float spread = 0.043 + 0.12*(0.5+0.5*sin(u*TAU+fiber*0.11+uTime*0.18));
          across = (patch < 1.0 ? -1.0 : 1.0)*(1.0+spread*fiber+(v-0.5)*0.017);
        }
        p = breakingWave(u,across,uTime);
        if (uLayer == 3.0) {
          // Carry the flukes up into the lip of the next wave, tail first.
          float delay = 0.12*(1.0-u) + 0.045*lane;
          float flow = clamp((uReprise-0.04-delay)/0.79,0.0,1.0);
          vec3 back = mix(returningWhale(u,v,patch,uTime),waveRidge(u,lane),smoothstep(0.0,0.65,flow));
          p = mix(back,p,smoothstep(0.24,1.0,flow));
        } else {
          float delay = 0.10*u+0.08*lane;
          float morph = smoothstep(delay,0.82+delay,uScroll);
          p = mix(p,waveRidge(u,lane),smoothstep(0.0,0.76,morph));
          p = mix(p,whale(u,v,patch,uTime),smoothstep(0.33,1.0,morph));
        }
      } else if (uLayer == 0.0) {
        p = whale(u,v,patch,uTime);
      } else if (uLayer == 1.0) {
        p = uScroll < 2.0 ? breathBloom(u,v,patch,seed) : petalToDrop(u,v,patch,uTime,uScroll);
      } else if (uLayer == 2.0) {
        p = storyWater(u,v,patch,uTime);
      } else {
        p = returningWhale(u,v,patch,uTime);
      }
      if (uMotes > 0.5) {
        // A few motes detach from the weave. Most skim its surface.
        float orbit = 0.008 + pow(seed, 4.0)*0.82;
        orbit *= mix(1.0,0.08 + 0.68*exp(-pow(abs(u-0.48)*8.0,2.0)),tide);
        if (uLayer == 1.0) {
          orbit *= mix(1.0,0.065,dusk);
          orbit *= mix(0.18*u,1.0,smoothstep(1.38,1.85,uScroll))*(1.0-smoothstep(2.03,2.28,uScroll));
        }
        float phase = aSample.x*113.7 + patch*5.47 + seed*17.9 + uTime*0.16;
        p += orbit * vec3(cos(phase), sin(phase*1.13), cos(phase*0.81));
        // Bubbles peel away from the moving flukes. Farther flecks drift past
        // the camera independently, so the whale keeps moving during a glide.
        if (swimming > 0.0 && seed > 0.82) {
          float age = fract(aSample.x + uTime*(0.14+0.076*v));
          vec3 drift = vec3(11.0*age-5.5,6.5*v-3.25+0.23*sin(phase),3.4*sin(phase*0.81));
          if (seed < 0.94) {
            float lobe = 22.0+mod(patch,2.0);
            float span = mix(v,sqrt(v),uPass.w);
            drift = uLayer == 3.0 ? returningWhale(span,0.48,lobe,uTime-2.3*age)
                                  : whale(span,0.48,lobe,uTime-2.3*age);
            vec2 aft = rot2(uCruise.w)*vec2(3.6,0.0);
            vec3 trail = vec3(aft.x,0.60*sin(phase)-0.26,aft.y+cos(phase));
            vec3 wake = vec3(0.56*cos(phase),0.31+0.51*sin(phase),0.44*sin(phase*0.86));
            drift += age*mix(trail,wake,uPass.x);
          }
          p = mix(p,drift,swimming);
          u = mix(u,age,swimming);
        }
      }
      float portrait = 1.0-smoothstep(0.62,1.27,uAspect);
      // Level the blossom before the drop separates, including on tall screens.
      float sway = 1.0-smoothstep(2.0,2.45,uScroll)*(1.0-uReprise);
      float surface = smoothstep(1.04,1.28,uScroll)*(1.0-smoothstep(1.64,1.96,uScroll));
      p.xy = rot2((1.0-pass)*(-portrait*mix(0.71-0.56*surface,0.18,tide)+0.043*sin(uTime*0.19))*sway) * p.xy;
      p.xz = rot2((1.0-pass)*(0.10*sin(uTime*0.21)*sway + 0.095*uTrail[0].x*uTrail[0].z)) * p.xz;
      p.yz = rot2((1.0-pass)*(0.06*cos(uTime*0.17)*sway - 0.085*uTrail[0].y*uTrail[0].z)) * p.yz;
      // The centre is already in view space. Tilt the local offsets with it.
      if (swimming > 0.0) p.yz = rot2(swimming*uPass.y)*(p.yz-uCruise.yz)+uCruise.yz;
      if (uMotes > 0.5 && seed > 0.94 && pass > 0.0) {
        float d = 1.12+5.3*fract(seed*241.5);
        // Nearby plankton crosses faster than the distant shafts of light.
        float carried = (aSample.x-0.5)*13.8 + (4.4+0.35*d)*uPass.z;
        vec3 speck = vec3(carried,(v-0.5)*6.8-0.70*uPass.y+0.24*sin(uTime+patch),5.6-d);
        p = mix(p,speck,pass);
      }
      float heightFit = mix(0.389, 0.346, smoothstep(1.86,2.28,uAspect));
      float widthFit = mix(0.398,0.316,max(tide,dusk));
      float scale = min(heightFit, uAspect * mix(0.327,widthFit,portrait));
      vec2 offset = uGallery * vec2(0.15*(1.0-portrait), mix(0.085,0.06,portrait));
      // Leave room for a full tail stroke beside the chapter rail.
      float framing = uLayer == 3.0 ? swimming :
        smoothstep(0.48,0.95,uScroll)*(1.0-smoothstep(1.44,1.96,uScroll));
      float swimFit = min(heightFit-0.024,uAspect*mix(0.275,0.315,portrait));
      scale = mix(scale,swimFit,framing);
      // Offset the entire pose, including the vent, on narrower viewports.
      p.y += portrait*surface*(0.06-0.28*smoothstep(1.36,1.72,uScroll));
      if (uLayer < 2.0) p.x -= portrait*(0.32*surface+0.56*framing*(1.0-surface));
      float aim = -0.06 + 0.13*smoothstep(1.65,2.13,uAspect);
      if (uLayer == 3.0) aim += 0.10*(1.0-portrait);
      offset = mix(offset,uGallery*vec2(aim,0.10),framing);
      offset *= 1.0-smoothstep(0.36,0.95,uScroll)*(1.0-uReprise);
      float focal = mix(5.6*scale,uLens.x,pass);
      p.z -= 0.54*uWake.y;
      float distanceToEye = max(0.06,5.6-p.z);
      // The near fluke shifts more than the distant shafts of light.
      p.xy = rot2(uWake.z)*p.xy + uWake.xy*min(1.0,uAspect)*(0.34+0.68*distanceToEye)/focal;
      vEye = p;
      vec2 pos = p.xy * (focal/distanceToEye) + offset*metric*(1.0-pass);
      pos.y += uLens.y*pass;
      // Leave room below the flower for the embedded preview controls.
      if (uLayer == 1.0 || uLayer == 0.0) {
        float wide = smoothstep(1.0,1.21,uScroll)*(1.0-smoothstep(2.0,2.48,uScroll));
        pos.y += uLens.y*wide*(1.0-pass + 0.48*surface);
      }
      float glow = 0.0;
      if (uTrail[0].z > 0.002) {
        for (int i=0; i<6; i++) {
          vec2 delta = pos - uTrail[i].xy*metric;
          float falloff = exp(-dot(delta,delta)*23.0)*uTrail[i].z;
          pos += (delta*0.06 + uPointerVel*0.009)*falloff;
          glow += falloff*0.16;
        }
      }
      float crestGlint = 0.5+0.5*cos(13.0*lane-1.8*uTime);
      glow += tide*uTrail[0].z*0.58*crestGlint*crestGlint*exp(-pow(abs(u-0.46)*6.8,2.0));
      if (uPulseAge >= 0.0) {
        vec2 delta = pos - uPulseOrigin*metric;
        float dist = length(delta*vec2(1.0,1.0+1.75*dusk));
        float wave = (dist-uPulseAge*0.80)*11.0;
        float crest = exp(-wave*wave)*(1.0-smoothstep(0.1,2.1,uPulseAge));
        pos += delta/max(0.002,dist)*crest*0.032;
        glow += crest*0.88;
      }
      gl_Position = vec4(pos/metric, clamp(-p.z*0.15,-0.98,0.98), 1.0)*mix(1.0,distanceToEye,pass);
      vSilk = vec4(u, lane, patch + v, glow);
      vLight = seed;
      gl_PointSize = clamp(uDpr*(0.82 + 1.32*seed + 3.0*pow(max(seed,0.0),18.0))*(1.0+glow*0.23),1.0,15.0);
      if (uLayer == 1.0 && uMotes > 0.5 && uScroll < 1.82) {
        float dew = smoothstep(1.25,1.45,uScroll)*(1.0-smoothstep(1.55,1.78,uScroll));
        gl_PointSize *= mix(0.73+dew*0.48*seed,1.0,smoothstep(1.63,1.82,uScroll));
      } else if (seed > 0.82 && seed < 0.94 && swimming > 0.0) {
        gl_PointSize *= 1.0+uPass.w*(0.52+1.17*pow(v,4.0));
      }
    }
  `;

  const SCULPTURE_FRAG = `
    #ifdef GL_OES_standard_derivatives
    #extension GL_OES_standard_derivatives : enable
    #endif
    precision highp float;
    uniform vec3 uColDeep, uColMid, uColWarm;
    uniform float uMotes, uTime, uScroll, uLayer, uFirstRipple, uReprise, uWhaleVisibility, uDive;
    uniform vec4 uPass;
    varying vec3 vEye;
    varying vec4 vSilk;
    varying float vLight;

    float thread(float phase, float width) {
      float d = abs(fract(phase+0.5)-0.5);
      #ifdef GL_OES_standard_derivatives
        float footprint = max(0.001,fwidth(phase));
      #else
        float footprint = 0.14;
      #endif
      float line = 1.0-smoothstep(width, width+footprint*0.72, d);
      return mix(line, 2.0*width, smoothstep(0.20,0.56,footprint));
    }

    vec3 waterLight(float u, float radius, float glow, float time) {
      float angle = u*6.2831853;
      vec2 q = 2.85*radius*vec2(cos(angle), sin(angle));
      float phase = radius*3.2 - time*0.218 + 0.012*sin(5.0*angle+radius*11.0-time*0.34);
      float breakUp = 0.5+0.5*sin(6.1*q.x+1.2*sin(angle*4.0)+radius*6.5+time*0.29);
      float ring = thread(phase,0.016);
      float wake = thread(phase+0.085,0.010);
      float facing = 0.5+0.5*sin(angle+0.85 + 0.19*sin(radius*17.0-time*0.37));
      float shimmer = 0.70+0.30*sin(9.0*q.x + 3.5*q.y + time*0.67);
      float edge = (1.0-smoothstep(0.75,1.0,radius))*smoothstep(0.004,0.065,radius);
      float glintX = q.x - 0.21*q.y - 0.075*sin(q.y*6.3-time*0.45);
      float streak = exp(-glintX*glintX/(0.022 + 0.07*radius));
      float flecks = pow(0.5+0.5*cos(q.y*39.0+1.7*sin(q.x*12.0+q.y*4.1)-time*0.81),6.0);
      vec3 silver = mix(vec3(0.10,0.23,0.38), vec3(0.83,0.54,0.29), pow(facing,3.0));
      float cooling = smoothstep(2.91,3.83,uScroll);
      silver = mix(silver,vec3(0.20,0.65,0.79),cooling*0.78);
      vec3 water = silver*(ring+0.39*wake)*(0.44+0.84*facing*facing)*(0.56+0.61*breakUp)*shimmer;
      float farSide = max(0.0,-sin(angle));
      water += vec3(0.18,0.27,0.39)*wake*0.12*farSide;
      vec3 reflection = mix(vec3(1.0,0.58,0.24),vec3(0.54,0.83,1.0),0.72*cooling);
      water += reflection*(ring+0.21*wake)*flecks*(0.11+0.65*streak);
      water += reflection*streak*(0.08+1.02*flecks)*(0.72+0.28*breakUp)*exp(-1.44*radius);
      water += vec3(1.0,0.67,0.34)*glow*glow*(0.12 + 0.69*ring + 0.19*flecks);
      return water*edge;
    }

// base is the flower material for the outgoing blossom, also on star sprites.
vec3 petalLight(float u, float pv, float t, float s, vec3 base) {
  if (pv < 23.0) {
    float delay = 0.046*(1.0+cos(2.4*pv))+0.085*(1.0-u);
    float away = smoothstep(2.035+delay,2.30+delay,s);
    if (uMotes > 0.5) {
      float fade = smoothstep(2.29,2.45+0.17*vLight,s);
      vec3 ember = vec3(1.0,0.70,0.39)*dot(base,vec3(0.46,0.71,0.32));
      return mix(base,ember*1.45,away)*(1.0-fade);
    }
    return mix(base,base*vec3(0.75,0.82,1.0),away)*(1.0-away);
  }
  float v = clamp(pv-23.0,0.0,1.0);
  float fold = smoothstep(2.31,2.55,s);
  float draw = smoothstep(2.10,2.44,s);
  float vein = exp(-abs(2.0*v-1.0-0.09*sin(5.0*u))*22.0);
  float side = 2.0*v-1.0, blade = 1.0-u;
  float fibers = thread(14.0*blade-4.8*abs(side)+2.1*side*side*sin(3.1*blade),0.038);
  float silk = thread(side*18.0+0.75*sin(5.2*blade+1.3*side),0.040);
  float edge = smoothstep(.84,1.0,abs(side));
  vec3 exposed = mix(vec3(.38,.14,.22),vec3(1.0,.75,.40),.32+edge*.48+blade*.18);
  exposed *= .17+.41*fibers+.31*silk+.55*edge+.25*vein;
  base = mix(base,exposed,smoothstep(2.13,2.36,s));
  float toTip = exp(-pow(abs((u-draw)/0.21),2.0));
  vec3 gathered = base + vec3(0.95,0.45,0.105)*draw*(0.15+0.85*vein)*toTip;
  float az = v*6.28318531, facing = sin(az);
  float rim = pow(abs(cos(az)),7.0);
  float reflected = exp(-pow(abs((cos(az)+0.39)/0.17),2.0))*smoothstep(0.03,0.39,1.0-u);
  float heel = exp(-pow(abs((u-0.91)/0.12),2.0));
  vec3 amber = vec3(0.44,0.17,0.035) + vec3(1.0,0.61,0.18)*(0.85*rim+0.40*heel)
             + vec3(1.0,0.85,0.50)*1.45*reflected;
  amber *= (0.34+0.66*smoothstep(-0.15,0.73,facing));
  return mix(gathered,amber,fold)*(1.0-smoothstep(0.0054,0.163,uFirstRipple));
}

vec3 storyWaterLight(float u, float r, float glow, float t, float s) {
  float a = u*6.28318531;
  vec2 q = 2.85*r*vec2(cos(a),sin(a));
  float rim = 1.0-smoothstep(0.79,1.0,r);
  float before = smoothstep(2.29,2.60,s);
  float flecks = pow(0.5+0.5*cos(38.0*q.y+1.64*sin(9.0*q.x+q.y)-t*0.71),5.0);
  float reflected = exp(-pow(abs((q.x-0.21*q.y)/0.22),2.0))*(0.07+0.93*flecks)*exp(-2.3*r);
  vec3 still = before*rim*(vec3(0.010,0.022,0.032)*exp(-2.6*r)
            + vec3(0.26,0.13,0.047)*reflected);
  float first = uFirstRipple;
  float front = 1.15*(1.0-pow(1.0-first,1.55));
  float width = 0.014 + 0.018*first;
  float hit = smoothstep(0.0,0.038,first);
  float reveal = hit*(1.0-smoothstep(front,front+0.045,r));
  float lead = exp(-pow(abs((r-front)/width),2.0));
  float trail = exp(-pow(abs((r-max(0.0,front-0.056))/(width*0.75)),2.0));
  float broke = 0.72 + 0.28*sin(a*3.0+r*12.0-t*0.45);
  vec3 ring = hit*rim*(lead+0.31*trail)*broke*vec3(0.93,0.59,0.28);
  vec3 active = waterLight(u,r,glow,t);
  float dive = uDive;
  float echo = exp(-pow(abs((r-0.78*first)/0.022),2.0))*smoothstep(0.10,0.40,first);
  ring += vec3(0.82,0.54,0.28)*echo*broke*0.74;
  vec3 surface = mix(still,active,reveal) + ring*(1.0-smoothstep(0.66,1.0,first));
  return mix(surface,surface*vec3(0.36,0.52,0.61),dive);
}

vec3 returnWhaleLight(float u, float pv, float t, vec3 base) {
  float reveal = smoothstep(0.10,0.82,uDive);
  float angle = pv*6.28318531/16.0;
  float back = exp(-pow(abs((cos(angle)-0.91-0.045*sin(u*4.1))/0.081),2.0));
  float lengthMask = smoothstep(0.055,0.19,u)*(1.0-smoothstep(0.72,0.90,u));
  float caustic = back*smoothstep(-0.08,0.28,sin(angle))*lengthMask*(1.0-step(16.0,pv))
    * (0.58+0.42*exp(-pow(abs((u-0.41-0.13*sin(t*0.33))/0.22),2.0)));
  float strength = dot(base,vec3(0.24,0.65,0.11));
  vec3 body = vec3(0.22,0.58,0.76)*strength + base*vec3(0.085,0.16,0.21);
  return mix(reveal*(body + vec3(0.92,0.66,0.32)*0.79*caustic),base,uReprise);
}

    vec3 storyLight(vec3 light) {
      if (uLayer == 0.0) return light*uWhaleVisibility;
      if (uLayer == 1.0 && uScroll < 2.0) {
        float u = vSilk.x;
        float jet = smoothstep(1.24,1.39,uScroll);
        float gold = smoothstep(0.62,1.02,u+0.59*smoothstep(1.42,1.61,uScroll));
        vec3 dew = mix(vec3(0.26,0.81,1.0),vec3(1.0,0.70,0.29),gold);
        if (uMotes > 0.5) {
          float glint = pow(0.5+0.5*sin(vLight*74.0-uTime*3.9),4.0);
          float dust = jet*smoothstep(0.0,0.39,u)*(0.052+0.82*glint+0.23*vLight);
          return mix(dew*dust,light,smoothstep(1.49,1.78,uScroll));
        }
        float reveal = smoothstep(1.449,1.643,uScroll-0.08*u);
        float strand = 0.003+0.107*pow(abs(2.0*fract(vSilk.z)-1.0),11.0);
        float edge = smoothstep(0.0,0.09,u)*(1.0-smoothstep(0.60,1.0,u));
        vec3 vapor = dew*strand*edge*jet*(0.32+0.29*sin(15.0*u+vSilk.z-uTime*2.1));
        float vein = exp(-pow(abs((u-7.6*(uScroll-1.54))*4.2),2.0));
        float pulse = (0.12+0.47*vein)*reveal*(1.0-reveal);
        return mix(vapor,light,reveal)+vec3(1.0,0.62,0.23)*pulse;
      }
      if (uLayer == 1.0) return petalLight(vSilk.x,vSilk.z,uTime,uScroll,light);
      return returnWhaleLight(vSilk.x,vSilk.z,uTime,light);
    }
    void main() {
      float u = vSilk.x, lane = vSilk.y;
      if (uMotes > 1.5) {
        vec2 q = (gl_PointCoord-0.5)*vec2(2.0,-2.0);
        float along = dot(q,vSilk.xy);
        float stretch = vSilk.z;
        vec2 delta = q - vSilk.xy*clamp(along,-stretch,stretch);
        float r = length(delta)/max(0.04,1.0-stretch);
        float head = 0.71+0.29*along;
        float glint = 1.82*exp(-15.0*r*r)+0.19*exp(-3.6*r*r);
        float rim = exp(-52.0*(r-0.58)*(r-0.58));
        float soft = 0.085*(1.0-smoothstep(0.50,0.94,r))+rim*(0.11+0.10*delta.y);
        gl_FragColor = vec4(vEye*vSilk.w*head*mix(glint,soft,vLight),1.0);
        return;
      }
      if (uLayer == 2.0) {
        vec3 water = storyWaterLight(u,vSilk.z/24.0,vSilk.w,uTime,uScroll);
        gl_FragColor = vec4(water*(1.0-smoothstep(0.0,0.62,uReprise)),1.0);
        return;
      }
      float depth = smoothstep(-0.95, 0.95, vEye.z);
      float bank = 0.5+0.5*sin(u*8.9 + lane*2.4 + 0.12*sin(uTime*0.23));
      float tint = clamp(0.76*bank + 0.31*depth,0.0,1.0);
      vec3 col = mix(uColDeep, uColMid, smoothstep(0.08,0.66,tint));
      col = mix(col, uColWarm, smoothstep(0.54,0.93,tint));
      if ((uLayer == 0.0 && uScroll > 1.0) || uLayer == 3.0) {
        col = mix(vec3(0.035,0.14,0.36),vec3(0.14,0.59,0.68),smoothstep(0.08,0.66,tint));
        col = mix(col,vec3(0.67,0.93,0.85),smoothstep(0.54,0.93,tint));
      }
      float tide = 1.0-smoothstep(0.0,0.96,uScroll)+uReprise;
      float lip = exp(-pow(abs(u-0.45)*6.6,2.0));
      vec3 sea = mix(vec3(0.034,0.09,0.39), vec3(0.11,0.45,0.82), depth*0.68+0.24*bank);
      sea = mix(sea,vec3(0.85,0.94,1.0), lip*(0.48+0.44*depth));
      sea = mix(sea,vec3(1.0,0.67,0.33), clamp(vSilk.w*1.6,0.0,1.0)*(0.25+0.75*lip));
      col = mix(col,sea,tide);
      if (uMotes > 0.5) {
        vec2 q = gl_PointCoord*2.0-1.0;
        float r = dot(q,q);
        float core = exp(-r*5.0);
        float flare = pow(vLight,24.0) * (exp(-abs(q.x)*15.0)+exp(-abs(q.y)*15.0))*0.16;
        float fade = smoothstep(0.0,0.05,u)*(1.0-smoothstep(0.95,1.0,u));
        float shine = 0.27 + 0.22*sin(uTime*0.69 + vLight*86.0) + 0.54*vLight*vLight;
        shine *= mix(1.0,0.16 + 1.55*lip,tide);
        if (uLayer == 0.0 || uLayer == 3.0) {
          if (vLight > 0.82 && vLight < 0.94) shine *= 1.0+0.82*uPass.w;
        }

        vec3 mote = mix(col, vec3(1.0,0.86,0.68), 0.16+0.34*vLight);
        gl_FragColor = vec4(storyLight(mote*shine*fade*(0.52+vSilk.w))*(core+flare)*(1.0-smoothstep(0.65,1.0,r)),1.0);
        return;
      }
      if (vLight < 0.0) {
        float show = (1.0-smoothstep(0.0,0.68,uScroll)+smoothstep(0.65,1.0,uReprise))*exp(-pow(abs(u-0.45)*9.0,2.0))*0.43;
        float ends = sin(u*3.14159);
        gl_FragColor = vec4(mix(col,vec3(1.0,0.85,0.79),0.24) * ends*ends * show *
          (0.16 + depth*0.33) * (1.0 + 0.45*sin(u*16.0-uTime*0.8)),1.0);
        return;
      }
      #ifdef GL_OES_standard_derivatives
        vec3 normal = normalize(cross(dFdx(vEye),dFdy(vEye)));
        float grazing = 1.0 - abs(normal.z);
        float sheen = pow(abs(dot(normal, normalize(vec3(-0.37,0.67,0.64)))), 4.0);
      #else
        float grazing = 0.32;
        float sheen = bank*0.56;
      #endif
      float flower = uLayer == 1.0 ? 1.0-smoothstep(0.0,1.0,abs(uScroll-2.0)) : 0.0;
      float phase = vSilk.z*mix(2.75,14.0,flower) + 0.09*sin(u*18.0 + lane*9.0);
      phase += tide*(0.53*sin(8.0*u+5.0*lane-uTime*0.44)+0.21*sin(19.0*u-8.0*lane+uTime*0.28));
      float warp = thread(phase, 0.072);
      if (uLayer == 0.0 || uLayer == 3.0) {
        // Throat pleats converge towards the chin. Both flukes fan out
        // from the notch, with finer threads visible at close range.
        float pleats = (vSilk.z-8.0)*(2.8+0.94*smoothstep(0.0,0.24,u));
        float fan = (vSilk.z-22.0)*12.0+0.45*sin(5.7*u);
        float detail = thread(vSilk.z<16.0 ? pleats : (vSilk.z<22.0 ? phase : fan),0.072);
        float fin = step(22.0,vSilk.z)*smoothstep(0.66,1.0,uScroll)*(1.0-uReprise);
        warp = mix(warp,detail,max(uPass.x,0.71*fin));
      }
      float selvedge = pow(abs(2.0*lane-1.0),16.0);
      float rim = grazing*grazing;
      float slowLight = 0.5+0.5*cos(9.0*u-0.43*uTime + 2.0*lane);
      float current = pow(slowLight,5.0);
      float intensity = 0.055 + 0.23*sheen + 0.24*rim;
      intensity += warp*(0.30+0.95*sheen+0.56*current+0.63*rim+0.65*selvedge);
      col = mix(col, vec3(1.0,0.87,0.74), 0.19*sheen + 0.19*rim + 0.24*vSilk.w);
      float specular = pow(sheen,3.0) * (0.20+0.80*current);
      col += vec3(0.58,0.47,0.38) * specular;
      float cetacean = uLayer == 3.0 ? 1.0-uReprise : (uLayer == 0.0 ? smoothstep(0.68,1.0,uScroll) : 0.0);
      float opacity = smoothstep(0.0,0.042,u)*(1.0-smoothstep(0.955,1.0,u));
      if (vSilk.z>=22.0) opacity = mix(opacity,1.0-smoothstep(0.97,1.0,u),cetacean);
      if (vSilk.z<16.0) opacity += cetacean*smoothstep(0.955,1.0,u)*(1.0-smoothstep(0.985,1.0,u));
      float caustic = pow(0.5+0.5*cos(16.0*u-9.0*lane+2.4*sin(6.0*lane+4.0*u)-uTime*0.46),5.0);
      col += tide*vec3(0.02,0.22,0.24)*caustic;
      float crest = exp(-pow(abs(u-0.436)*11.0,2.0));
      intensity += tide*((0.09+0.43*warp)*crest + 0.10*caustic);
      vec3 light = col * intensity * (1.0-0.19*flower) * (0.45+0.72*depth) * (1.0+vSilk.w) * opacity;
      if (cetacean > 0.0) {
        // Keep the eye on the near cheek only. A narrow band of refracted
        // light sweeps down the back and catches the leading edges of the fins.
        float band = vSilk.z;
        float eyeDist = length(vec2((u-0.241)*3.84,(band-5.08)*0.225));
        float eye = exp(-eyeDist*eyeDist*4700.0);
        float jaw = exp(-pow(abs(band-4.34-4.45*u)*15.0,2.0))*(1.0-smoothstep(0.18,0.246,u));
        float glint = pow(0.5+0.5*cos(6.28*u-1.38*uTime+0.17*band),7.0);
        float ridge = exp(-pow(abs(band-1.3-0.25*sin(u*8.0))*1.5,2.0));
        float edge = band > 22.0 ? pow(abs(2.0*fract(band)-1.0),5.0) :
          (band > 16.0 ? pow(abs(2.0*fract((band-16.0)/3.0)-1.0),5.0) : ridge);
        vec3 silk = light * mix(vec3(0.34,0.56,0.71),vec3(0.84,1.0,1.0),smoothstep(0.28,0.6,u));
        silk *= 0.28+0.72*smoothstep(0.02,0.095,eyeDist);
        silk += vec3(1.0,0.81,0.44)*(eye*3.4+jaw*0.43 + edge*(0.16+0.88*glint))*opacity;
        if (uPass.x > 0.0 && band < 16.0) {
          float cheek = min(band,16.0-band);
          float lip = cheek-3.85-1.46*smoothstep(0.0,0.25,u);
          float throat = smoothstep(-0.13,0.36,lip);
          float mouth = exp(-lip*lip*125.0)*(1.0-smoothstep(0.19,0.26,u));
          float socket = length(vec2((u-0.164)*3.84,(cheek-3.92)*0.17));
          float iris = exp(-socket*socket*2040.0);
          float reflection = pow(0.5+0.5*cos(19.0*u+1.45*sin(band*1.2+u*8.0)-uTime*1.6),4.0);
          vec3 skin = mix(vec3(0.018,0.128,0.28),vec3(0.33,0.78,0.80),throat);
          skin *= 0.16+0.26*sheen+0.27*rim+0.16*reflection+warp*(0.30+0.31*glint);
          skin += vec3(0.48,0.81,1.0)*rim*0.48;
          // Broken surface light slides across the turning back in eye space.
          vec2 pool = vEye.xz + vEye.y*vec2(-0.44,0.23) - vec2(1.25*uPass.z,0.0);
          pool += 0.14*sin(pool.yx*4.4+uTime*0.77)+0.05*sin(pool*8.1-uTime*0.48);
          float focus = sin(6.7*pool.x+uTime*0.38)+sin(8.9*pool.y-uTime*0.41);
          float flicker = 0.29+0.71*exp(-7.0*focus*focus);
          skin += uPass.w*(0.07+0.22*sheen+0.12*rim)*flicker*vec3(0.46,0.93,1.0);
          // A narrow gold seam on the back makes the rotation readable when
          // both pectoral fins are edge-on.
          float spineLine = exp(-pow(abs(cheek-0.87)*4.0,2.0));
          skin += vec3(1.0,0.76,0.37)*spineLine*opacity*(0.15+0.56*glint);
          skin *= 0.08+0.92*smoothstep(0.01,0.094,socket);
          skin += vec3(1.0,0.76,0.35)*(4.8*iris+mouth*0.76);
          float pearls = pow(0.5+0.5*cos(cheek*19.0),7.0)*exp(-pow(abs(u-0.026)*142.0,2.0));
          skin += vec3(0.43,0.77,0.88)*pearls*(1.0-throat);
          // Body patch winding faces inward. Suppress the far side when
          // looking straight into the jaw, retaining a faint translucent rim.
          if (gl_FrontFacing) skin *= 0.055;
          silk = mix(silk,skin*(1.0+vSilk.w)*(1.0-smoothstep(0.98,1.0,u)),uPass.x);
        }
        if (uLayer == 0.0 && uScroll > 1.0 && band < 16.0) {
          float rise = smoothstep(1.0,1.29,uScroll);
          float arc = exp(-pow(abs((u-0.24)*3.3),2.0));
          float seam = exp(-pow(abs((band-1.22-0.17*sin(7.6*u))*4.3),2.0));
          float highlight = 0.38*arc + 0.62*seam + 0.13*caustic;
          float blow = smoothstep(1.23,1.39,uScroll)*(1.0-smoothstep(1.46,1.56,uScroll));
          float vent = exp(-pow(abs((u-0.263)*38.0),2.0)-pow(abs((band-1.2)*2.3),2.0));
          silk += vec3(0.38,0.89,1.0)*vent*blow;
          silk += rise*opacity*highlight*(light*vec3(1.13,1.0,0.89)
              + vec3(1.0,0.70,0.30)*seam*(0.32+glint));
        }
        light = mix(light,silk,cetacean);
      }
      gl_FragColor = vec4(storyLight(light),1.0);
    }
  `;

  const QUAD_VERT = `
    precision highp float;
    attribute vec2 aPos;
    varying vec2 vUv;
    void main() {
      vUv = aPos * 0.5 + 0.5;
      gl_Position = vec4(aPos, 0.0, 1.0);
    }
  `;

  const BLUR_FRAG = `
    precision highp float;
    uniform sampler2D uTex;
    uniform vec2 uDir;
    uniform float uExtract;
    varying vec2 vUv;

    vec3 sampleC(vec2 uv) {
      vec3 c = texture2D(uTex, uv).rgb;
      if (uExtract > 0.5) {
        float lum = dot(c, vec3(0.2126, 0.7152, 0.0722));
        float keep = smoothstep(0.12, 0.68, lum);
        return c * keep * 1.38;
      }
      return c;
    }

    void main() {
      vec3 sum = sampleC(vUv) * 0.227027;
      sum += sampleC(vUv + uDir * 1.384615) * 0.316216;
      sum += sampleC(vUv - uDir * 1.384615) * 0.316216;
      sum += sampleC(vUv + uDir * 3.230769) * 0.070270;
      sum += sampleC(vUv - uDir * 3.230769) * 0.070270;
      gl_FragColor = vec4(sum, 1.0);
    }
  `;

  const COMPOSITE_FRAG = `
    precision highp float;
    uniform sampler2D uScene;
    uniform sampler2D uBloomTight;
    uniform sampler2D uBloomWide;
    uniform vec3  uBgTint;
    uniform vec4 uWake;
    uniform float uScrollVel, uDive, uTime, uPelagic, uOverhead, uAspect, uPan, uBreath;
    varying vec2 vUv;

    vec3 acesFilm(vec3 x) {
      return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
    }

    void main() {
      vec2 centered = vUv - 0.5;
      float radial = length(centered);

      // Deep velvety midnight cosmos subtly tinted by active palette
      vec3 bg = mix(uBgTint, vec3(0.019, 0.022, 0.035), smoothstep(0.0, 0.88, radial));

      // The shimmer above the camera weakens with distance below the surface.
      if (uDive + uPelagic > 0.0) {
        vec2 metric = vec2(uAspect,1.0);
        vec2 sky = centered*metric - 0.34*uWake.xy*min(1.0,uAspect);
        float c = cos(uWake.z), s = sin(uWake.z);
        sky = (mat2(c,s,-s,c)*sky)/metric+0.5;
        sky.x -= 0.39*uOverhead*uPan;
        float h = 1.0-sky.y;
        float x = (sky.x-0.62+0.29*h)/(0.38+1.23*h);
        float ripple = sin(16.0*x+uTime*0.29) + 0.44*sin(38.0*x-uTime*0.21);
        float rays = pow(0.5+0.5*cos(29.0*x+1.5*ripple),3.0);
        rays += 0.23*pow(0.5+0.5*cos(117.0*x+2.7*ripple+uTime*0.14),5.0);
        float cone = exp(-5.8*x*x-3.3*h);
        bg += (uDive+0.73*uPelagic)*(1.0-0.64*uOverhead)*cone*(vec3(0.023,0.091,0.125)+rays*vec3(0.048,0.083,0.093));
        // Raking light briefly catches the sunlit droplets above the back.
        if (uBreath > 0.0) {
          float line = (sky.x-0.65+0.45*h)/(0.39+0.94*h);
          float beam = exp(-20.0*line*line-2.72*h);
          float caustic = pow(0.5+0.5*cos(41.0*line+1.27*ripple+0.2*uTime),3.0);
          bg += uBreath*beam*vec3(0.23,0.126,0.048)*(0.42+0.58*caustic);
        }
        if (uOverhead > 0.0) {
          vec2 q = (sky-vec2(0.56,1.11-0.49*uOverhead))*metric;
          float r = length(q);
          float a = atan(q.y,q.x);
          float shafts = pow(0.5+0.5*sin(24.0*a+sin(37.0*a+uTime*0.31)),3.0)*smoothstep(0.04,0.31,r);
          vec2 water = q*vec2(23.0,38.0);
          water += 1.8*sin(water.yx*0.69+uTime*0.59)+0.72*cos(water*1.72-uTime*0.41);
          float caustic = sin(water.y+uTime+sin(water.x))+sin(water.x-0.87*uTime);
          float sun = exp(-7.0*r*r)*(0.51+0.26*exp(-caustic*caustic*5.0));
          bg += uOverhead*(vec3(0.044,0.21,0.31)*sun+vec3(0.014,0.071,0.097)*exp(-2.7*r)*(0.81+shafts));
        }
      }
      // Subtle optical prismatic dispersion on lens edges & during scroll
      float ca = (0.0014 + clamp(abs(uScrollVel) * 0.0032, 0.0, 0.006)) * radial;
      vec2 caOff = centered * ca;

      vec3 sharp;
      sharp.r = texture2D(uScene, vUv + caOff).r;
      sharp.g = texture2D(uScene, vUv).g;
      sharp.b = texture2D(uScene, vUv - caOff).b;

      vec3 tight;
      tight.r = texture2D(uBloomTight, vUv + caOff * 1.5).r;
      tight.g = texture2D(uBloomTight, vUv).g;
      tight.b = texture2D(uBloomTight, vUv - caOff * 1.5).b;

      vec3 wide = texture2D(uBloomWide, vUv).rgb;

      vec3 hdr = bg + sharp * 0.92 + tight * 0.24 + wide * 0.21;
      vec3 mapped = acesFilm(hdr * 1.14);

      float vig = 1.0 - smoothstep(0.46, 1.12, radial) * 0.34;
      mapped *= vig;

      // Dither the dark gradients at display resolution.
      float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056,0.00583715))));
      gl_FragColor = vec4(mapped + (grain-0.5)*0.007, 1.0);
    }
  `;

  function buildSculpture(quality) {
    const segments = quality === 'card' ? 60 : 174;
    const across = quality === 'card' ? 4 : 9;
    const vertices = [];
    const triangles = [];
    for (let patch = 0; patch < 24; patch++) {
      const start = vertices.length / 4;
      for (let row = 0; row <= across; row++) {
        for (let col = 0; col <= segments; col++) {
          vertices.push(col / segments, row / across, patch, 0);
          if (row === across || col === segments) continue;
          const a = start + row * (segments + 1) + col;
          const b = a + segments + 1;
          triangles.push(a, a + 1, b, b, a + 1, b + 1);
        }
      }
    }
    // Fine detached selvedges catch the light beyond the main membrane.
    for (const patch of [0, 23]) {
      for (let fiber = 1; fiber <= 3; fiber++) {
        const start = vertices.length / 4;
        for (let col = 0; col <= segments; col++) {
          vertices.push(col/segments, 0, patch, -fiber, col/segments, 1, patch, -fiber);
          const a = start + 2*col;
          if (col < segments) triangles.push(a, a+1, a+2, a+2, a+1, a+3);
        }
      }
    }
    const moteStart = vertices.length / 4;
    const moteCount = quality === 'card' ? 1200 : (quality === 'medium' ? 4800 : 9600);
    let seed = 712943;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < moteCount; i++) vertices.push(rand(), rand(), i % 24, rand());
    return { vertices: new Float32Array(vertices), triangles: new Uint16Array(triangles), moteStart, moteCount };
  }

  // ============================================================
  // WebGL Helpers
  // ============================================================
  function compileShader(gl, type, src) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      const info = gl.getShaderInfoLog(s);
      gl.deleteShader(s);
      throw new Error('Shader compile failed: ' + info);
    }
    return s;
  }

  function createProgram(gl, vsSrc, fsSrc) {
    const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    gl.deleteShader(vs);
    gl.deleteShader(fs);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      const info = gl.getProgramInfoLog(prog);
      gl.deleteProgram(prog);
      throw new Error('Program link failed: ' + info);
    }
    return prog;
  }

  function createRenderTarget(gl, w, h, withDepth = false) {
    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);

    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    const depth = withDepth ? gl.createRenderbuffer() : null;
    if (depth) {
      gl.bindRenderbuffer(gl.RENDERBUFFER, depth);
      gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT16, w, h);
      gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, depth);
      gl.bindRenderbuffer(gl.RENDERBUFFER, null);
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, null);
    return { fbo, tex, depth, w, h };
  }

  function destroyRenderTarget(gl, rt) {
    if (!rt) return;
    if (rt.depth) gl.deleteRenderbuffer(rt.depth);
    gl.deleteFramebuffer(rt.fbo);
    gl.deleteTexture(rt.tex);
  }

  function createFallback2D(canvas, opts) {
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const tau = 2*Math.PI, pi = Math.PI, card = opts.quality === 'card';
    const strands = card ? 28 : 54, steps = card ? 44 : 72;
    const waterX = 0.10, waterY = -0.32;
    const ramp = (a,b,v) => smooth(clamp((v-a)/(b-a),0,1));
    const seed = i => { const h = Math.sin(i*78.233+11.17)*43758.5453; return h-Math.floor(h); };
    const particles = Array.from({length:card?145:330}, (_,i) => [seed(i+1),seed(i+399),seed(i+801),seed(i+1209)]);
    let target = clamp(opts.initialScroll || 0,0,1), progress = target, time = 0;
    let width, height, size, running = false, raf = 0, last = 0, pointer = null, pulse = null;

    const advanceRipple = firstRippleClock();
    const swim = swimClock();
    let impact = 0, cruise, reprise = 0, targetReprise = 0;

    function wavePoint(u,lane) {
      const section = Math.min(3,Math.floor(4*u)), t = u*4-section, k = 1-t;
      const [a,b,c,d] = waveProfile.slice(section*3,section*3+4);
      const xy = a.map((v,j) => k*k*k*v + 3*k*t*(k*b[j]+t*c[j]) + t*t*t*d[j]);
      const across = 2*lane-1, spread = Math.sin(pi*u)**0.69;
      xy[0] += across*spread*(0.48+0.13*Math.sin(u*tau));
      xy[1] = -0.77+(xy[1]+0.77)*(0.61+0.46*Math.exp(-1.45*(across+0.26)**2))+across*spread*0.22;
      return xy;
    }
    const opening = Array.from({length:strands},(_,i) =>
      Array.from({length:steps+1},(_,j) => wavePoint(j/steps,i/(strands-1))));

    // Both sightings use the same dorsal profile, pectoral fins, flukes and eye.
    function whale(u,lane) {
      let x,y,z;
      const {beat,roll,pitch,yaw,lookUp,approach} = cruise;
      const spine = t => .16*Math.sin(t*pi)+(.045+.53*t**3)*Math.sin(beat-3.65*t);
      if (lane < 2/3) {
        const theta = lane*1.5*tau;
        const snout=approach*(1-ramp(.04,.4,u));
        const girth = Math.max(0,Math.sin(u**0.73*pi))**(.49-.17*snout)*(.49+.13*ramp(0,.27,u)-.51*ramp(.32,.89,u));
        x = -2.24+3.84*u-.13*u**5*Math.sin(beat-3.65)**2;
        y = Math.cos(theta)*girth*(1-.46*snout)+.16*Math.exp(-(((u-.63)/.045)**2))*Math.max(0,Math.cos(theta))**9+spine(u);
        z = Math.sin(theta)*girth*(.94+.58*snout+.10*approach);
      } else if (lane < 22/24) {
        const side=lane<19/24?-1:1, chord=((lane*24-16)%3)/3*2-1;
        const fan=Math.sin(beat-1.35*u+side*.53);
        x=-.96+u*(1.12+.15*fan)+chord*(.15+.22*Math.sin(u*pi))*(1-u*u);
        y=spine(.333)-.29-.73*u+.29*u*fan+(.14-.25*u)*chord*(1-u)+.53*approach*u;
        z=side*(.44+u*(1.04+.13*fan+.34*approach));
      } else {
        const side=lane<23/24?-1:1;
        const hinge=beat-3.65,bend=.64*Math.cos(hinge-.55*u)-.12;
        const lead=.68*u*u-.30*Math.sin(pi*u)-.066*(1-u)**2;
        const aft=.44+.24*u*u-.089*Math.sin(pi*u)-.10*Math.exp(-17*u);
        const chord=lerp(lead,aft,(lane*24)%1);
        x=1.59-.13*Math.sin(hinge)**2+chord*Math.cos(bend);
        y=spine(1)-chord*Math.sin(bend)+u*u*(.13-.23*Math.cos(hinge));
        z=side*u*1.06;
      }
      const bank=roll+cruise.twist*ramp(-1,1.85,x),bend=cruise.bend*x;
      const sideY=y*Math.cos(bank)+z*Math.sin(bank),pz=z*Math.cos(bank)-y*Math.sin(bank);
      const px=(x*Math.cos(pitch)+sideY*Math.sin(pitch))*(1-bend*bend/24);
      const py=sideY*Math.cos(pitch)-x*Math.sin(pitch);
      const dz=pz*Math.cos(yaw+bend)-px*Math.sin(yaw+.5*bend);
      const scale=cruise.focal/Math.max(.06,5.6-cruise.z-dz*Math.cos(lookUp)+py*Math.sin(lookUp));
      return [(px*Math.cos(yaw+.5*bend)+pz*Math.sin(yaw+bend)+cruise.x)*scale,
        (py*Math.cos(lookUp)+dz*Math.sin(lookUp)+cruise.y)*scale];
    }

    function drawWhale(s,deep,ink) {
      const arrival=ramp(DIVE_START,STORY_END,s);
      const opacity=deep?ramp(.10,.82,arrival):cruise.visibility;
      if (opacity<=0) return;
      const morph=deep?1-reprise:ramp(0,.95,s);
      ctx.save();
      if (deep) {
        const glide=ramp(0,.72,reprise),scale=lerp(.49,.84+.16*reprise,arrival);
        ctx.translate((1.84-1.48*arrival-.80*glide)*morph,(-1.62+1.39*arrival+.55*glide)*morph);
        ctx.scale(scale,scale);
      }
      ctx.strokeStyle=ink;
      // The wide shot only samples a couple of strands per fluke. Resolve
      // both lobes as they spread across the entire viewport.
      const extra=cruise.approach>0 ? 26 : 0;
      for(let row=0;row<strands+extra;row++){
        const tail=row>=strands;
        const lane=tail ? (22+2*(row-strands+.5)/extra)/24 : (row+.15)/strands;
        const detail=cruise.approach*(lane>=22/24 ? ramp(0,ROLL_START,cruise.t) : 1);
        ctx.lineWidth=(.92+(deep ? .18*morph : 0)+detail*(tail?1.8:1.05))/size;
        ctx.globalAlpha=opacity*(tail ? detail*.79 : .32+.21*Math.cos(row*.17-time*.36)+.33*detail);
        ctx.beginPath();
        for(let j=0;j<=steps;j++){
          const q=whale(j/steps,lane),p=tail ? q : opening[row][j];
          const x=lerp(p[0],q[0],morph),y=lerp(p[1],q[1],morph)+.037*(1-morph)*Math.sin(time*.65+x*1.8+row*.04);
          if(j) ctx.lineTo(x,y);else ctx.moveTo(x,y);
        }
        ctx.stroke();
      }
      if (morph>0) {
        const eye=whale(.237,.257);
        ctx.fillStyle=deep?'#dec49b':'#b9efe5';
        ctx.globalAlpha=opacity*morph*.84;
        ctx.beginPath();ctx.arc(eye[0],eye[1],.018,0,tau);ctx.fill();
      }
      if(deep && morph>0){
        // The surviving surface glint runs along the same animal's ridge.
        const rim=ctx.createLinearGradient(-1.72,0,.80,0);
        rim.addColorStop(0,'rgba(187,160,105,0)');rim.addColorStop(.47,'#f7d498');rim.addColorStop(1,'rgba(187,160,105,0)');
        ctx.globalAlpha=opacity*morph*.83*(1-cruise.approach);ctx.strokeStyle=rim;ctx.lineWidth=1.35/size;ctx.beginPath();
        for(let j=0;j<=steps;j++){const q=whale(.08+.69*j/steps,.066);if(j)ctx.lineTo(...q);else ctx.moveTo(...q);}
        ctx.stroke();
      }
      ctx.restore();
    }

    function petalPoint(u,side,slot,s) {
      const tier=slot<6?0:slot<14?1:2,idx=tier===0?slot:tier===1?slot-6:slot-14;
      const delay=.043*(2-tier)+.037*u,folded=1-ramp(1.43+delay,1.85+delay,s);
      const az=idx/(6+2*tier)*tau+(tier===1?.39:.08*tier)+time*.055+folded*(.76-.48*u);
      const rise=lerp(1.05,.17,tier*.5)+.075*Math.sin(time*.51+tier*.6);
      const el=lerp(rise,1.25-.14*tier+.29*u,folded);
      const w=Math.sin(u**.82*pi)*(1-.22*u),len=(.10+u*(.78+.38*tier))*(1+.035*Math.sin(time*.51));
      const width=side*(.28+.085*tier)*w*(1-.38*folded),rad=len*Math.cos(el)+folded*.26*Math.sin(pi*u);
      const x=Math.cos(az)*rad-Math.sin(az)*width,z=Math.sin(az)*rad+Math.cos(az)*width;
      const y=len*Math.sin(el)+Math.sin(u*pi*.82)*(.64-.18*tier)-.16*u**2.6*(.4+.3*tier)+Math.abs(side)**1.85*.15*w-.34;
      const view=-.62+.05*Math.sin(time*.3);
      const k=1-.36*folded,py=(k*y-.30*folded)*Math.cos(view)+k*z*Math.sin(view);
      const bud=1-ramp(1.51,1.93,s),scale=1.29*(1-.54*bud);
      return [scale*(k*x*Math.cos(-.08)+py*Math.sin(-.08))-.04*bud,
        scale*(py*Math.cos(-.08)-k*x*Math.sin(-.08)+.06)+.85*bud];
    }

    function wakeParticle([x,y,speed,seed],seconds) {
      const wing=x*2-1, delay=-.055+.096*Math.abs(wing)+.47*seed**4;
      const age=(seconds-delay)/(.39+.73*speed);
      const depth=1-.95*age, eddy=seed*37;
      const dx=.26*Math.sin(eddy)-.07-.42*wing*(1-age);
      const dy=.52*Math.cos(eddy)+.20+(.8*Math.abs(wing)-.19)*(1-age);
      return {age,depth,x:(.85*wing+age*dx)/depth,
        y:(-.06-.34*Math.abs(wing)+.12*wing+(y-.5)*(.29+.86*speed)+age*dy)/depth};
    }

    // Project the plume from the same animated point as the dorsal threads.
    function drawBreath(s,vent) {
      const jet=ramp(1.225,1.467,s),drift=ramp(1.36,1.62,s);
      const slip=ramp(1.47,1.65,s);
      for (const [origin,v,speed,seed] of particles) {
        const u=(origin+time*(.014+.009*seed))%1;
        const phi=speed*tau+.17*time,curl=Math.sin(4.2*u+2*phi-1.32*time);
        const spread=u*u*(.58+.25*curl)*(.64+.33*v+.46*seed);
        const angle=phi+.61*u*curl+.58*u+.65*seed;
        const level=u*(1.41+.26*Math.cos(3*phi)+.15*seed)*(1+.13*drift);
        const x=vent[0]+jet*(spread*Math.cos(angle)+(.36+.52*drift)*u*u+.08*curl*u)+slip*(.68-.27*u);
        const y=vent[1]+jet*(level-.26*spread*spread)+slip*1.18*(1-u);
        const settle=ramp(1.403+.083*(1-u),1.736,s);
        const target=petalPoint(u,2*v-1,Math.floor(speed*24),s);
        ctx.fillStyle=u+.66*drift>.69?'#ffda92':'#a9edf8';
        ctx.globalAlpha=jet*ramp(0,.36,u)*(1-ramp(1.55,1.79,s))*(.33+.58*seed);
        ctx.beginPath();
        ctx.arc(lerp(x,target[0],settle),lerp(y,target[1],settle),(.54+1.11*seed)/size,0,tau);
        ctx.fill();
      }
    }

    function drawBloom(s) {
      if(s<=1.225 || s>=2.77) return;
      ctx.save();
      if(s<1.79) drawBreath(s,whale(.263,1.2/24));
      const bloom=ramp(1.48,1.73,s),collect=ramp(2.31,2.55,s);
      if(bloom<=0) {ctx.restore();return;}
      const detached=ramp(2.03,2.34,s),fall=clamp((s-2.55)/.15,0,1);
      const dropBase=lerp(.77,waterY,fall*fall),merge=1-ramp(0,.163,impact);
      const lanes=card?4:6,segments=card?28:40;
      for(let slot=0;slot<24;slot++){
        const final=slot===23;
        const shed=ramp(2.035+.008*(slot%9),2.39+.003*(slot%7),s);
        const visibility=final?merge:1-shed;
        if(visibility<=0) continue;
        for(let line=0;line<=lanes;line++){
          const side=2*line/lanes-1;
          const rim=Math.abs(side)**3,mid=Math.exp(-Math.abs(side)*13);
          const tint=final?collect:0;
          ctx.strokeStyle='rgb('+[lerp(lerp(109,235,bloom),255,tint),lerp(lerp(196,155,bloom),206,tint),lerp(lerp(213,153,bloom),113,tint)].map(Math.round).join(',')+')';
          ctx.globalAlpha=bloom*visibility*(.18+.48*rim+.31*mid)*(.42+.58*bloom);
          ctx.lineWidth=(.70+.55*rim+.44*mid)/size;
          ctx.beginPath();
          for(let j=0;j<=segments;j++){
            const u=j/segments;
            let [x,y]=petalPoint(u,side,slot,s);
            if(final && detached>0){
              const petalWidth=.32*Math.sin(pi*u)**.78;
              const curlX=waterX+.29*(1-u)-.11*Math.sin(pi*u)+side*petalWidth;
              const curlY=.77+.66*u+.16*Math.sin(pi*u)-side*petalWidth*.24;
              x=lerp(x,curlX,detached);y=lerp(y,curlY,detached);
              const bulge=.102*Math.sin(pi*u)**.68*(1.22-.74*u);
              x=lerp(x,waterX+bulge*side,collect);
              y=lerp(y,dropBase+.255*u,collect);
            }else if(shed>0){
              x+=.14*shed*Math.sin(slot);y-=.37*shed*shed;
            }
            if(j) ctx.lineTo(x,y);else ctx.moveTo(x,y);
          }
          ctx.stroke();
        }
      }
      if(collect>0){
        const glaze=ctx.createLinearGradient(waterX-.09,0,waterX+.09,0);
        glaze.addColorStop(0,'#855520');glaze.addColorStop(.36,'#ffe9a9');glaze.addColorStop(.64,'#e3ad52');glaze.addColorStop(1,'#855823');
        ctx.globalAlpha=.91*ramp(.7,1,collect)*merge;ctx.fillStyle=glaze;
        ctx.beginPath();ctx.moveTo(waterX,dropBase+.255);
        ctx.bezierCurveTo(waterX+.018,dropBase+.18,waterX+.105,dropBase+.13,waterX+.085,dropBase+.062);
        ctx.bezierCurveTo(waterX+.066,dropBase-.021,waterX-.066,dropBase-.021,waterX-.085,dropBase+.062);
        ctx.bezierCurveTo(waterX-.105,dropBase+.13,waterX-.018,dropBase+.18,waterX,dropBase+.255);
        ctx.fill();
        const haze=ctx.createRadialGradient(waterX,dropBase+.10,0,waterX,dropBase+.10,.22);
        haze.addColorStop(0,'#ffcf70');haze.addColorStop(1,'rgba(218,133,42,0)');
        ctx.globalAlpha=.51*collect*merge;ctx.fillStyle=haze;ctx.fillRect(waterX-.23,dropBase-.13,.46,.46);
      }
      ctx.restore();
    }

    function drawWater(s,dive) {
      const surface=ramp(2.29,2.65,s)*(1-ramp(0,.62,reprise)),spread=smooth(impact);
      if(surface<=0)return;
      const level=waterY+2.44*dive;
      const tilt=lerp(.28,-.15,dive);
      ctx.save();
      const ink=ctx.createLinearGradient(-2.5,0,2.7,0);
      ink.addColorStop(0,'#263c55');ink.addColorStop(.41,'#748694');ink.addColorStop(.53,'#f2c78a');ink.addColorStop(.80,'#53576a');ink.addColorStop(1,'#172b3e');
      // Quiet reflection first. Each subsequent crest starts at the droplet's tip.
      ctx.save();ctx.translate(waterX,level);ctx.scale(1,.27);
      const glow=ctx.createRadialGradient(0,0,0,0,0,2.70);
      glow.addColorStop(0,'rgba(214,158,79,.15)');glow.addColorStop(.38,'rgba(67,85,114,.07)');glow.addColorStop(1,'rgba(18,28,52,0)');
      ctx.globalAlpha=surface*(.35+.65*spread)*(1-.8*dive);ctx.fillStyle=glow;ctx.fillRect(-2.70,-2.70,5.40,5.40);ctx.restore();
      for(let i=0;i<36;i++){
        const t=i/35,phase=time*.58+i*1.91;
        const x=waterX-.32*t+.065*Math.sin(phase)*t, y=level-(.04+.84*t)*(1-1.17*dive);
        const half=(.013+.15*t)*(.43+.34*Math.sin(i*2.3+time*.7)+.23*Math.sin(i*5.23));
        ctx.beginPath();ctx.moveTo(x-half,y);ctx.quadraticCurveTo(x,y+.011*Math.sin(phase),x+half,y);
        ctx.globalAlpha=surface*(1-.63*dive)*(.28+.62*(1-t))*(.69+.31*Math.sin(phase));
        ctx.strokeStyle='#ffd99d';ctx.lineWidth=(1.05+.75*(1-t))/size;ctx.stroke();
      }
      for(let ring=0;ring<5;ring++){
        const advance=ramp(ring*.095,1,impact);
        const radius=advance*(2.60-ring*.49)*(1+.026*Math.sin(time*.56+ring))*(1+.30*ramp(2.88,3.65,s)+.08*dive);
        if(radius<=.001)continue;
        for(let seg=0;seg<11;seg++){
          const a0=seg/11*tau+.067*ring+.027*Math.sin(seg*3),len=tau/11-.028-.022*Math.sin(seg);
          ctx.globalAlpha=surface*(.24+.68*(.5+.5*Math.sin(a0+.68))**2)*Math.min(1,advance*8)*(1-.68*dive);
          ctx.strokeStyle=ink;ctx.lineWidth=(1.25+.40*Math.sin(seg*.77+ring))/size;
          ctx.beginPath();for(let k=0;k<=9;k++){
            const a=a0+len*k/9,rr=radius*(1+.008*Math.sin(4*a+ring*.8+time*.4));
            const x=waterX+rr*Math.cos(a),y=level+rr*tilt*Math.sin(a);
            if(k)ctx.lineTo(x,y);else ctx.moveTo(x,y);
          }ctx.stroke();
        }
      }
      const flash=spread*(1-spread)*4;
      if(flash>0){
        const flare=ctx.createRadialGradient(waterX,level,0,waterX,level,.22);flare.addColorStop(0,'#f4d18a');flare.addColorStop(1,'rgba(226,170,91,0)');
        ctx.globalAlpha=.47*flash;ctx.fillStyle=flare;ctx.fillRect(waterX-.22,level-.22,.44,.44);
      }
      ctx.restore();
    }

    function drawDeep(dive) {
      if(dive<=0)return;
      ctx.save();
      if(cruise.overhead>0){
        const sunX=.3+cruise.pan*1.8;
        const sun=ctx.createRadialGradient(sunX,.7,0,sunX,.7,3);
        sun.addColorStop(0,'#145275');sun.addColorStop(1,'rgba(10,49,78,0)');
        ctx.globalAlpha=cruise.overhead;ctx.fillStyle=sun;ctx.fillRect(-3,-3,7,7);
      }
      for(const [x,y,z,a] of particles){
        const px=(x-.5)*7+.05*Math.sin(time*.19+y*11)+cruise.pan*cruise.approach*(.87+1.4*z);
        const py=lerp(-2.25,(y-.5)*4.55,dive)+.037*Math.sin(time*.47+13*x);
        ctx.globalAlpha=dive*(.06+.33*a)+.52*a*cruise.overhead;ctx.fillStyle=z>.94?'#d4c59e':'#97cce0';
        const dot=(.44+.75*z+1.4*z*cruise.overhead)/size;
        ctx.fillRect(px,py,dot,dot);
      }
      const level=waterY+2.44*dive;
      const beam=ctx.createLinearGradient(0,level,0,-1.4);
      beam.addColorStop(0,'rgba(189,183,139,.22)');beam.addColorStop(1,'rgba(68,113,125,0)');
      ctx.fillStyle=beam;
      for(let j=0;j<4;j++){
        const x=waterX+(j-1.5)*.17;
        ctx.globalAlpha=.24*dive;
        ctx.beginPath();ctx.moveTo(x,level);ctx.lineTo(x+.04,level);ctx.lineTo(x-.63+j*.24,-1.55);ctx.lineTo(x-.98+j*.24,-1.55);ctx.fill();
      }
      ctx.restore();
    }

    function drawSpray() {
      const wake=cruise.wake;
      if (!wake.spray) return;
      const span=Math.min(width,height)*.5;
      ctx.save();
      ctx.translate(width*.5+span*wake.x,height*.5-span*wake.y);
      ctx.rotate(wake.roll);
      ctx.globalCompositeOperation='lighter';
      ctx.lineCap='round';
      for (const particle of particles) {
        const {x,y,age,depth}=wakeParticle(particle,wake.age);
        if (age<=0 || age>=1) continue;
        const px=span*x,py=-span*y,seed=particle[3];
        ctx.globalAlpha=cruise.approach*ramp(0,.19,age)*(1-ramp(.58,.99,age))*(.39+.56*seed);
        ctx.strokeStyle=particle[1]>.84?'#ffe4b4':'#89e2ff';
        ctx.lineWidth=(.7+1.6*seed)/depth;
        ctx.beginPath();
        ctx.moveTo(px,py);
        ctx.lineTo(px*(1-.012/depth),py*(1-.012/depth));
        ctx.stroke();
      }
      ctx.restore();
    }

    function resize() {
      const dpr=Math.min(window.devicePixelRatio||1,1.5);
      width=Math.max(1,canvas.clientWidth);height=Math.max(1,canvas.clientHeight);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      size=Math.min(width*.158,height*.21);
    }
    function draw(dt=0){
      const s=progress*STORY_END,st=sampleChapterState(progress),dive=st.dive;
      reprise=advanceReprise(reprise,targetReprise,s,dt);
      cruise=swim(s,time);
      impact=advanceRipple(s,time,running);
      const ocean=dive*(1-reprise);
      ctx.fillStyle='rgb('+[lerp(9,5,ocean),lerp(10,21,ocean),lerp(17,30,ocean)].map(Math.round).join(',')+')';
      ctx.fillRect(0,0,width,height);
      const framing=ramp(.48,.95,s)*(1-ramp(1.44,1.96,s))+ocean;
      const titleRoom=1-ramp(.36,.95,s)*(1-reprise);
      const center=opts.quality==='high' && width>height ? .5+.065*titleRoom : .5;
      const fit=size*(1-.12*framing);
      const embedded=opts.quality==='medium';
      cruise.focal=lerp(5.6,trackingLens(width/height,embedded)*height/(2*fit),cruise.approach);
      const {wake}=cruise, span=Math.min(width,height)*.5;
      const framedY=lerp(.46,embedded ? .44 : .50,cruise.approach);
      ctx.save();ctx.translate(width*lerp(center,.49,framing)+span*wake.x,height*framedY-span*wake.y);
      ctx.rotate((width<height?-.38:-.08)*(1-ramp(.97,1.55,s)+reprise)*(1-cruise.approach)+wake.roll);
      const zoom=fit*(1-.44*wake.y);
      ctx.scale(zoom,-zoom);
      const rgb=v=>'rgb('+v.map(x=>Math.round(x*255)).join(',')+')';
      const ink=ctx.createLinearGradient(-1.6,.8,1.6,-.8);
      const threadColor=key=>rgb(st[key].map((v,i)=>lerp(lerp(v,[.47,.65,.70][i],dive),CHAPTERS[0][key][i],reprise)));
      ink.addColorStop(0,threadColor('warm'));ink.addColorStop(.46,threadColor('mid'));ink.addColorStop(1,threadColor('warm'));
      drawDeep(Math.max(ocean,cruise.approach,.25*ramp(2.83,3.57,s)*(1-reprise)));
      if(cruise.visibility>0)drawWhale(s,false,ink);
      if(dive>0)drawWhale(s,true,ink);
      drawWater(s,dive);
      if(embedded)ctx.translate(0,.02*height/zoom*ramp(1.65,1.9,s)*(1-ramp(2,2.48,s)));
      drawBloom(s);
      ctx.restore();
      drawSpray();
      if(pointer&&s<.8){
        const x=(.5+pointer.x*.5)*width,y=(.5-pointer.y*.5)*height;
        const g=ctx.createRadialGradient(x,y,0,x,y,size*.55);
        g.addColorStop(0,'rgba(255,196,111,.22)');g.addColorStop(1,'rgba(255,196,111,0)');
        ctx.fillStyle=g;ctx.fillRect(x-size,y-size,size*2,size*2);
      }
      if(pulse&&s>=2.7){
        const age=time-pulse.at;
        if(age>=1.7)pulse=null;
        else{
          const r=size*(.04+age*1.65);
          ctx.save();ctx.strokeStyle='rgba(255,209,139,'+.62*(1-age/1.7)**2+')';
          ctx.beginPath();ctx.ellipse((.5+.5*pulse.x)*width,(.5-.5*pulse.y)*height,r,r*.34,0,0,tau);ctx.stroke();ctx.restore();
        }
      }
      st.passing=cruise.passing;
      st.swimTime=cruise.t;
      opts.onFrame?.(progress,st,0,null,dt);
    }
    function loop(now){
      if(!running)return;
      const dt=last?Math.min(.05,(now-last)/1000):0;last=now;time+=dt;
      progress=lerp(progress,target,1-Math.exp(-dt*8.6));
      draw(dt);raf=requestAnimationFrame(loop);
    }
    function stop(){running=false;if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    resize();draw();
    return {
      isWebGL:false,getScroll(){return progress;},
      setScroll(v,instant=false,returnMix=0){target=clamp(v,0,1);targetReprise=returnMix;if(!running||instant){progress=target;draw();}},
      setPointer(x,y,active){pointer=active?{x,y}:null;if(!running)draw();},
      triggerPulse(x=0,y=0){pulse={x,y,at:time};if(!running)draw();},
      renderOnce(){progress=target;draw();},
      start(){if(running)return;running=true;last=0;raf=requestAnimationFrame(loop);},
      stop,resize(){resize();draw();},destroy:stop
    };
  }


  // ============================================================
  // Core WebGL Engine
  // ============================================================
  function createEngine(canvas, options = {}) {
    const gl = canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      depth: false,
      premultipliedAlpha: false,
      powerPreference: 'high-performance'
    });
    if (!gl) return createFallback2D(canvas, options);

    const quality = options.quality || 'high';
    gl.getExtension('OES_standard_derivatives');
    let particleProg, blurProg, compositeProg;
    try {
      particleProg = createProgram(gl, SCULPTURE_VERT, SCULPTURE_FRAG);
      blurProg = createProgram(gl, QUAD_VERT, BLUR_FRAG);
      compositeProg = createProgram(gl, QUAD_VERT, COMPOSITE_FRAG);
    } catch (err) {
      console.warn('[light-echo] WebGL shader fallback:', err);
      const replacement = canvas.cloneNode(false);
      canvas.replaceWith(replacement);
      return createFallback2D(replacement, options);
    }
    const mesh = buildSculpture(quality);
    const sampleVBO = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, sampleVBO);
    gl.bufferData(gl.ARRAY_BUFFER, mesh.vertices, gl.STATIC_DRAW);
    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.triangles, gl.STATIC_DRAW);

    const quadVBO = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadVBO);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

    const sampleAttr = gl.getAttribLocation(particleProg, 'aSample');
    const pU = {
      cruise: gl.getUniformLocation(particleProg, 'uCruise'),
      pass: gl.getUniformLocation(particleProg, 'uPass'),
      wake: gl.getUniformLocation(particleProg, 'uWake'),
      dive: gl.getUniformLocation(particleProg, 'uDive'),
      visibility: gl.getUniformLocation(particleProg, 'uWhaleVisibility'),
      stroke: gl.getUniformLocation(particleProg, 'uStroke'),
      flex: gl.getUniformLocation(particleProg, 'uFlex'),
      lens: gl.getUniformLocation(particleProg, 'uLens'),
      reprise: gl.getUniformLocation(particleProg, 'uReprise'),
      firstRipple: gl.getUniformLocation(particleProg, 'uFirstRipple'),
      layer: gl.getUniformLocation(particleProg, 'uLayer'),
      motes: gl.getUniformLocation(particleProg, 'uMotes'),
      gallery: gl.getUniformLocation(particleProg, 'uGallery'),
      time: gl.getUniformLocation(particleProg, 'uTime'),
      scroll: gl.getUniformLocation(particleProg, 'uScroll'),
      aspect: gl.getUniformLocation(particleProg, 'uAspect'),
      dpr: gl.getUniformLocation(particleProg, 'uDpr'),
      trail: gl.getUniformLocation(particleProg, 'uTrail[0]'),
      pointerVel: gl.getUniformLocation(particleProg, 'uPointerVel'),
      pulseAge: gl.getUniformLocation(particleProg, 'uPulseAge'),
      pulseOrigin: gl.getUniformLocation(particleProg, 'uPulseOrigin'),
      colDeep: gl.getUniformLocation(particleProg, 'uColDeep'),
      colMid: gl.getUniformLocation(particleProg, 'uColMid'),
      colWarm: gl.getUniformLocation(particleProg, 'uColWarm')
    };

    const bAttrPos = gl.getAttribLocation(blurProg, 'aPos');
    const bU = {
      tex: gl.getUniformLocation(blurProg, 'uTex'),
      dir: gl.getUniformLocation(blurProg, 'uDir'),
      extract: gl.getUniformLocation(blurProg, 'uExtract')
    };

    const cAttrPos = gl.getAttribLocation(compositeProg, 'aPos');
    const cU = {
      scene: gl.getUniformLocation(compositeProg, 'uScene'),
      bloomTight: gl.getUniformLocation(compositeProg, 'uBloomTight'),
      bloomWide: gl.getUniformLocation(compositeProg, 'uBloomWide'),
      bgTint: gl.getUniformLocation(compositeProg, 'uBgTint'),
      dive: gl.getUniformLocation(compositeProg, 'uDive'),
      pelagic: gl.getUniformLocation(compositeProg, 'uPelagic'),
      breath: gl.getUniformLocation(compositeProg, 'uBreath'),
      overhead: gl.getUniformLocation(compositeProg, 'uOverhead'),
      pan: gl.getUniformLocation(compositeProg, 'uPan'),
      wake: gl.getUniformLocation(compositeProg, 'uWake'),
      aspect: gl.getUniformLocation(compositeProg, 'uAspect'),
      time: gl.getUniformLocation(compositeProg, 'uTime'),
      scrollVel: gl.getUniformLocation(compositeProg, 'uScrollVel')
    };

    let rtScene = null, rtTightA = null, rtTightB = null, rtWideA = null, rtWideB = null;
    let curW = 0, curH = 0, aspect = 1.6, dpr = 1;
    let visibleMotes = mesh.moteCount;

    function ensureRenderTargets(w, h) {
      if (w === curW && h === curH && rtScene) return;
      curW = w; curH = h;
      destroyRenderTarget(gl, rtScene);
      destroyRenderTarget(gl, rtTightA);
      destroyRenderTarget(gl, rtTightB);
      destroyRenderTarget(gl, rtWideA);
      destroyRenderTarget(gl, rtWideB);

      const hw = Math.max(2, Math.floor(w / 2));
      const hh = Math.max(2, Math.floor(h / 2));
      const qw = Math.max(2, Math.floor(w / 4));
      const qh = Math.max(2, Math.floor(h / 4));

      rtScene  = createRenderTarget(gl, w, h, true);
      rtTightA = createRenderTarget(gl, hw, hh);
      rtTightB = createRenderTarget(gl, hw, hh);
      rtWideA  = createRenderTarget(gl, qw, qh);
      rtWideB  = createRenderTarget(gl, qw, qh);
    }

    let running = false, disposed = false, rafId = 0, lastNow = 0;
    const advanceRipple = firstRippleClock();
    const swim = swimClock();
    let reprise = 0, targetReprise = 0;
    let simTime = options.initialTime ?? 2.4;
    let scrollTarget = clamp(options.initialScroll || 0, 0, 1);
    let scrollMid = scrollTarget;
    let scrollCur = scrollTarget;
    let scrollVel = 0;

    let targetPx = 0.25, targetPy = 0.05;
    let curPx = 0.25, curPy = 0.05;
    let velX = 0, velY = 0;
    let targetActive = 0, curActive = 0;
    let pulseAge = -1, pulseOriginX = 0, pulseOriginY = 0;

    const TRAIL_COUNT = 6;
    const trailNodes = Array.from({ length: TRAIL_COUNT }, () => ({ x: 0.25, y: 0.05, e: 0 }));
    const trailFlat = new Float32Array(TRAIL_COUNT * 3);
    function packTrail() {
      for (let i = 0; i < TRAIL_COUNT; i++) {
        trailFlat[i * 3]     = trailNodes[i].x;
        trailFlat[i * 3 + 1] = trailNodes[i].y;
        trailFlat[i * 3 + 2] = trailNodes[i].e;
      }
    }
    packTrail();

    gl.disable(gl.DEPTH_TEST);

    function resize() {
      if (disposed) return;
      const cw = Math.max(2, canvas.clientWidth);
      const ch = Math.max(2, canvas.clientHeight);
      const pixelBudget = quality === 'card' ? 420000 : 3200000;
      dpr = Math.min(window.devicePixelRatio || 1, 2, Math.sqrt(pixelBudget / (cw * ch)));
      const w = Math.max(2, Math.round(cw * dpr));
      const h = Math.max(2, Math.round(ch * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      aspect = cw / ch;
      visibleMotes = cw < 700 ? Math.min(4800, mesh.moteCount) : mesh.moteCount;
      ensureRenderTargets(w, h);
    }

    function runBlurPass(srcTex, dstRT, dirX, dirY, extract) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, dstRT.fbo);
      gl.viewport(0, 0, dstRT.w, dstRT.h);
      gl.disable(gl.BLEND);
      gl.useProgram(blurProg);

      gl.bindBuffer(gl.ARRAY_BUFFER, quadVBO);
      gl.enableVertexAttribArray(bAttrPos);
      gl.vertexAttribPointer(bAttrPos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, srcTex);
      gl.uniform1i(bU.tex, 0);
      gl.uniform2f(bU.dir, dirX, dirY);
      gl.uniform1f(bU.extract, extract ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disableVertexAttribArray(bAttrPos);
    }

    function drawFrame(dt = 0) {
      if (disposed) return;
      if (!rtScene) return;

      const scrollVal = scrollCur * STORY_END;
      const st = sampleChapterState(scrollCur);
      reprise = advanceReprise(reprise, targetReprise, scrollVal, dt);
      const cruise = swim(scrollVal, simTime);
      const wake = cruise.wake;
      if (reprise) {
        st.bg = st.bg.map((v,i) => lerp(v, CHAPTERS[0].bg[i], reprise));
      }

      gl.bindFramebuffer(gl.FRAMEBUFFER, rtScene.fbo);
      gl.viewport(0, 0, rtScene.w, rtScene.h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.ONE, gl.ONE);

      gl.useProgram(particleProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, sampleVBO);
      gl.enableVertexAttribArray(sampleAttr);
      gl.vertexAttribPointer(sampleAttr, 4, gl.FLOAT, false, 0, 0);
      gl.uniform1f(pU.gallery, quality === 'high' ? 1 : 0);
      gl.uniform4f(pU.cruise, cruise.x, cruise.y, cruise.z, cruise.yaw);
      gl.uniform4f(pU.pass, cruise.approach, cruise.lookUp, cruise.pan, cruise.overhead);
      gl.uniform4f(pU.wake, wake.x, wake.y, wake.roll, wake.age);
      gl.uniform1f(pU.dive, st.dive);
      gl.uniform1f(pU.visibility, cruise.visibility);
      gl.uniform3f(pU.stroke, cruise.beat, cruise.roll, cruise.pitch);
      gl.uniform3f(pU.flex, cruise.bend, cruise.twist, cruise.t-ROLL_START-TAIL_LAG);
      const embedded = quality === 'medium';
      gl.uniform2f(pU.lens, trackingLens(aspect,embedded), embedded ? 0.12 : 0);
      gl.uniform1f(pU.reprise, reprise);
      gl.uniform1f(pU.time, simTime);
      gl.uniform1f(pU.scroll, scrollVal);
      gl.uniform1f(pU.firstRipple, advanceRipple(scrollVal, simTime, running));
      gl.uniform1f(pU.aspect, aspect);
      gl.uniform1f(pU.dpr, dpr);
      gl.uniform3fv(pU.trail, trailFlat);
      gl.uniform2f(pU.pointerVel, velX, velY);
      gl.uniform1f(pU.pulseAge, pulseAge);
      gl.uniform2f(pU.pulseOrigin, pulseOriginX, pulseOriginY);
      gl.uniform3fv(pU.colDeep, st.deep);
      gl.uniform3fv(pU.colMid, st.mid);
      gl.uniform3fv(pU.colWarm, st.warm);

      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      // Draw the plume over the diving whale until the blossom has opened.
      function drawLayer(layer, withMotes) {
        gl.uniform1f(pU.layer, layer);
        gl.uniform1f(pU.motes, 0);
        // Crossfade the luminous threads into a depth-tested surface so the
        // fluke can conceal the body without a pop at either end of the shot.
        const solid = layer === 0 || layer === 3
          ? smooth(clamp((cruise.approach-0.34)/0.5,0,1)) : 0;
        if (solid < 1) gl.drawElements(gl.TRIANGLES, mesh.triangles.length, gl.UNSIGNED_SHORT, 0);
        if (solid > 0) {
          gl.clear(gl.DEPTH_BUFFER_BIT);
          gl.enable(gl.DEPTH_TEST);
          gl.blendColor(0,0,0,solid);
          gl.blendFunc(gl.CONSTANT_ALPHA,gl.ONE_MINUS_CONSTANT_ALPHA);
          gl.drawElements(gl.TRIANGLES, mesh.triangles.length, gl.UNSIGNED_SHORT, 0);
          gl.blendFunc(gl.ONE,gl.ONE);
        }
        if (withMotes) {
          gl.uniform1f(pU.motes, 1);
          gl.drawArrays(gl.POINTS, mesh.moteStart, visibleMotes);
        }
        if (solid > 0) gl.disable(gl.DEPTH_TEST);
      }
      if (cruise.visibility > 0) drawLayer(0, true);
      if (scrollVal > 1.225 && scrollVal < 2.78) drawLayer(1, true);
      if (scrollVal > 2.30) drawLayer(2, false);
      if (st.dive > 0) drawLayer(3, true);
      // Reuse the existing random samples in front of the whale, before bloom.
      if (wake.spray) {
        gl.uniform1f(pU.motes, 2);
        gl.drawArrays(gl.POINTS, mesh.moteStart, Math.floor(visibleMotes*0.045));
      }
      gl.disableVertexAttribArray(sampleAttr);

      // ---- PASS 2..5: Dual-Scale Optical Bloom ----
      runBlurPass(rtScene.tex,  rtTightA, 1.45 / rtTightA.w, 0.0, true);
      runBlurPass(rtTightA.tex, rtTightB, 0.0, 1.45 / rtTightB.h, false);
      runBlurPass(rtTightB.tex, rtWideA,  2.35 / rtWideA.w,  0.0, false);
      runBlurPass(rtWideA.tex,  rtWideB,  0.0, 2.35 / rtWideB.h, false);

      // ---- PASS 6: ACES Filmic Composite ----
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, curW, curH);
      gl.disable(gl.BLEND);
      gl.useProgram(compositeProg);

      gl.bindBuffer(gl.ARRAY_BUFFER, quadVBO);
      gl.enableVertexAttribArray(cAttrPos);
      gl.vertexAttribPointer(cAttrPos, 2, gl.FLOAT, false, 0, 0);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, rtScene.tex);
      gl.uniform1i(cU.scene, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, rtTightB.tex);
      gl.uniform1i(cU.bloomTight, 1);

      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, rtWideB.tex);
      gl.uniform1i(cU.bloomWide, 2);

      gl.uniform3fv(cU.bgTint, st.bg);
      gl.uniform1f(cU.scrollVel, scrollVel);
      const shafts = 0.34*ramp(2.83,3.57,scrollVal);
      gl.uniform1f(cU.dive, lerp(shafts,1,st.dive)*(1-reprise));
      gl.uniform1f(cU.overhead, cruise.overhead);
      gl.uniform1f(cU.breath, ramp(1.02,1.34,scrollVal)*(1-ramp(1.39,1.75,scrollVal)));
      gl.uniform1f(cU.pan, cruise.pan);
      gl.uniform4f(cU.wake, wake.x, wake.y, wake.roll, wake.age);
      gl.uniform1f(cU.aspect, aspect);
      gl.uniform1f(cU.pelagic, smooth(clamp(1-Math.abs(scrollVal-1.11)/0.65,0,1)));
      gl.uniform1f(cU.time, simTime);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disableVertexAttribArray(cAttrPos);

      if (typeof options.onFrame === 'function') {
        st.passing = cruise.passing;
        st.swimTime = cruise.t;
        options.onFrame(scrollCur, st, scrollVel, { x: curPx, y: curPy, vx: velX, vy: velY, active: curActive }, dt);
      }
    }

    function step(now) {
      if (!running || disposed) return;
      const dt = lastNow ? Math.min(0.05, (now - lastNow) / 1000) : 0.016;
      lastNow = now;
      simTime += dt;

      // Dual-stage velvet scroll smoothing
      const prevScroll = scrollCur;
      scrollMid = lerp(scrollMid, scrollTarget, 1 - Math.exp(-dt * 14.0));
      scrollCur = lerp(scrollCur, scrollMid,    1 - Math.exp(-dt * 8.6));
      const instantVel = clamp((scrollCur - prevScroll) / Math.max(dt, 0.008) * 1.2, -1.4, 1.4);
      scrollVel = lerp(scrollVel, instantVel, 1 - Math.exp(-dt * 6.0));

      // Smooth pointer + 6-node liquid brush trail
      const ptrLerp = 1 - Math.exp(-dt * 11.5);
      const prevPx = curPx, prevPy = curPy;
      curPx = lerp(curPx, targetPx, ptrLerp);
      curPy = lerp(curPy, targetPy, ptrLerp);
      const rawVx = clamp((curPx - prevPx) / Math.max(dt, 0.008) * 0.22, -1.5, 1.5);
      const rawVy = clamp((curPy - prevPy) / Math.max(dt, 0.008) * 0.22, -1.5, 1.5);
      velX = lerp(velX, rawVx, 1 - Math.exp(-dt * 10.0));
      velY = lerp(velY, rawVy, 1 - Math.exp(-dt * 10.0));
      curActive = lerp(curActive, targetActive, 1 - Math.exp(-dt * 5.2));

      const moveSpeed = Math.min(1.4, Math.hypot(velX, velY) * 1.6);
      trailNodes[0].x = curPx;
      trailNodes[0].y = curPy;
      trailNodes[0].e = lerp(trailNodes[0].e, curActive * (0.25 + moveSpeed * 0.85), 1 - Math.exp(-dt * 9.0));

      const followK = 1 - Math.exp(-dt * 13.0);
      const decayK  = 1 - Math.exp(-dt * 7.0);
      for (let i = 1; i < TRAIL_COUNT; i++) {
        trailNodes[i].x = lerp(trailNodes[i].x, trailNodes[i - 1].x, followK);
        trailNodes[i].y = lerp(trailNodes[i].y, trailNodes[i - 1].y, followK);
        trailNodes[i].e = lerp(trailNodes[i].e, trailNodes[i - 1].e * 0.84, decayK);
      }
      packTrail();

      if (pulseAge >= 0) {
        pulseAge += dt;
        if (pulseAge > 2.45) pulseAge = -1;
      }

      drawFrame(dt);
      rafId = requestAnimationFrame(step);
    }

    const onContextLost = (e) => {
      e.preventDefault();
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    resize();
    drawFrame();

    return {
      isWebGL: true,
      getScroll() { return scrollCur; },
      setScroll(v, instant = false, returnMix = 0) {
        scrollTarget = clamp(v, 0, 1);
        targetReprise = returnMix;
        if (instant || !running) {
          scrollMid = scrollTarget;
          scrollCur = scrollTarget;
          scrollVel = 0;
          drawFrame();
        }
      },
      setPointer(nx, ny, active) {
        const wasInactive = targetActive < 0.5 && curActive < 0.08;
        targetPx = clamp(nx, -1.15, 1.15);
        targetPy = clamp(ny, -1.15, 1.15);
        targetActive = active ? 1 : 0;
        if (active && wasInactive) {
          curPx = targetPx; curPy = targetPy;
          for (let i = 0; i < TRAIL_COUNT; i++) {
            trailNodes[i].x = targetPx; trailNodes[i].y = targetPy; trailNodes[i].e = 0;
          }
          packTrail();
        }
        if (!running) {
          curPx = targetPx; curPy = targetPy;
          curActive = targetActive * 0.65;
          trailNodes[0].x = curPx; trailNodes[0].y = curPy; trailNodes[0].e = curActive * 0.5;
          packTrail();
          drawFrame();
        }
      },
      triggerPulse(nx, ny) {
        if (typeof nx === 'number' && typeof ny === 'number') {
          pulseOriginX = clamp(nx, -1.15, 1.15);
          pulseOriginY = clamp(ny, -1.15, 1.15);
        } else {
          pulseOriginX = curPx; pulseOriginY = curPy;
        }
        pulseAge = 0;
        if (!running) drawFrame();
      },
      renderOnce() { scrollMid = scrollTarget; scrollCur = scrollTarget; scrollVel = 0; drawFrame(); },
      start() { if (running || disposed) return; running = true; lastNow = 0; rafId = requestAnimationFrame(step); },
      stop() { running = false; if (rafId) cancelAnimationFrame(rafId); rafId = 0; lastNow = 0; },
      resize() { resize(); drawFrame(); },
      destroy() {
        if (disposed) return;
        disposed = true;
        running = false;
        if (rafId) cancelAnimationFrame(rafId);
        canvas.removeEventListener('webglcontextlost', onContextLost);
        destroyRenderTarget(gl, rtScene);
        destroyRenderTarget(gl, rtTightA);
        destroyRenderTarget(gl, rtTightB);
        destroyRenderTarget(gl, rtWideA);
        destroyRenderTarget(gl, rtWideB);
        gl.deleteBuffer(sampleVBO);
        gl.deleteBuffer(indexBuffer);
        gl.deleteBuffer(quadVBO);
        gl.deleteProgram(particleProg);
        gl.deleteProgram(blurProg);
        gl.deleteProgram(compositeProg);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
      }
    };
  }

  window.LightEchoEngine = {
    CHAPTERS, STORY_END, FOLLOW_THROUGH, BLOOM_DURATION, bloomProgress,
    PROMPT: PROMPT_TEXT,
    sampleChapterState,
    create: createEngine
  };

  // ============================================================
  // Motion Lab Registry Integration ('light_echo')
  // ============================================================
  function buildMarkup(isModal) {
    if (!isModal) {
      return `
        <div class="le-stage is-card">
          <canvas class="le-canvas" aria-hidden="true"></canvas>
          <div class="le-halo" aria-hidden="true"></div>
        </div>`;
    }

    const pills = CHAPTERS.map((c, idx) =>
      `<button type="button" class="le-pill" data-chapter="${idx}" aria-pressed="${idx === 0}">${c.index}</button>`
    ).join('');

    return `
      <div class="le-stage is-embedded">
        <canvas class="le-canvas" aria-hidden="true"></canvas>
        <div class="le-halo" aria-hidden="true"></div>
        <div class="le-top-hud">
          <div class="le-badge"><span class="le-badge-dot"></span><span data-le-label>01 / 04</span></div>
          <a class="le-fullscreen-link" href="./light-echo.html">全屏体验 ↗</a>
        </div>
        <div class="le-dock">
          <div class="le-dock-row">
            <div class="le-pills" role="group" aria-label="切换阶段">${pills}</div>
            <button type="button" class="le-toggle-btn" data-le-sync aria-pressed="true">随页滚动</button>
          </div>
          <label class="le-range-wrap">
            <input type="range" class="le-range" min="0" max="100" value="0" aria-label="流变进度" />
            <output class="le-range-val">0%</output>
          </label>
        </div>
      </div>`;
  }

  window.MotionEffects.register('light_echo', {
    card() { return buildMarkup(false); },
    modal() { return buildMarkup(true); },
    init(stageEl, { prefersReducedMotion, isModal }) {
      const root = stageEl.querySelector('.le-stage');
      const canvas = root?.querySelector('.le-canvas');
      if (!root || !canvas) return {};

      const halo = root.querySelector('.le-halo');
      const labelEl = root.querySelector('[data-le-label]');
      const dotEl = root.querySelector('.le-badge-dot');
      const rangeEl = root.querySelector('.le-range');
      const rangeOut = root.querySelector('.le-range-val');
      const syncBtn = root.querySelector('[data-le-sync]');
      const pills = Array.from(root.querySelectorAll('.le-pill'));
      const ac = new AbortController();
      const { signal } = ac;

      let syncWithPageScroll = isModal && !stageEl.closest('.modal-preview');
      let progress = 0;
      let lastChapter = -1, bloomElapsed = 0;
      let isVisible = false;

      function updateHud(val, st) {
        const pct = Math.round(val * 100);
        if (rangeEl && document.activeElement !== rangeEl) rangeEl.value = String(pct);
        if (rangeOut) rangeOut.textContent = pct + '%';
        const chIdx = st ? st.chapterIndex : sampleChapterState(val).chapterIndex;
        if (chIdx !== lastChapter) {
          lastChapter = chIdx;
          const ch = CHAPTERS[chIdx];
          if (labelEl) labelEl.textContent = `${ch.index} / 0${CHAPTERS.length}`;
          if (dotEl) dotEl.style.backgroundColor = ch.accent;
          root.style.setProperty('--le-accent', ch.accent);
          pills.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === chIdx)));
        }
      }

      function syncHalo(el, container, ps) {
        if (!el || !ps) return;
        if (ps.active < 0.015) { el.style.opacity = '0'; return; }
        const px = (ps.x * 0.5 + 0.5) * (container.clientWidth || 1);
        const py = (0.5 - ps.y * 0.5) * (container.clientHeight || 1);
        const spd = Math.min(1, Math.hypot(ps.vx, ps.vy) * 1.15);
        const ang = Math.atan2(-ps.vy, ps.vx);
        el.style.opacity = (ps.active * 0.72).toFixed(3);
        el.style.transform = spd > 0.06
          ? `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) rotate(${ang.toFixed(3)}rad) scale(${(1 + spd * 0.22).toFixed(3)}, ${(1 - spd * 0.1).toFixed(3)})`
          : `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
      }

      function spawnClickRing(container, lx, ly) {
        if (prefersReducedMotion?.matches) return;
        const ring = document.createElement('div');
        ring.className = lastChapter === 3 ? 'le-click-ring is-water' : 'le-click-ring';
        ring.style.setProperty('--rx', lx.toFixed(1) + 'px');
        ring.style.setProperty('--ry', ly.toFixed(1) + 'px');
        container.appendChild(ring);
        window.setTimeout(() => ring.remove(), 980);
      }

      const engine = createEngine(canvas, {
        quality: isModal ? 'medium' : 'card',
        initialScroll: 0,
        onFrame(curScroll, st, _vel, ps, dt) {
          updateHud(curScroll, st);
          syncHalo(halo, root, ps);
          // Let an isolated preview of 02 play through to the open flower.
          if (!dt || syncWithPageScroll || !isModal) return;
          if (bloomElapsed || (progress === 1/STORY_END && st.swimTime >= FOLLOW_THROUGH)) {
            bloomElapsed = Math.min(BLOOM_DURATION,bloomElapsed+dt);
            progress = (1+bloomProgress(bloomElapsed/BLOOM_DURATION))/STORY_END;
            engine.setScroll(progress);
            if (bloomElapsed === BLOOM_DURATION) bloomElapsed = 0;
          }
        }
      });

      function setProgress(v, disableSync = false) {
        bloomElapsed = 0;
        if (disableSync && syncWithPageScroll) {
          syncWithPageScroll = false;
          if (syncBtn) syncBtn.setAttribute('aria-pressed', 'false');
        }
        progress = clamp(v, 0, 1);
        engine?.setScroll(progress, prefersReducedMotion?.matches);
        updateHud(progress);
      }

      function updateFromPageScroll() {
        if (!syncWithPageScroll || !isVisible) return;
        const rect = root.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const raw = (vh * 0.78 - rect.top) / (vh * 0.72 + rect.height * 0.45);
        setProgress(clamp(raw, 0, 1), false);
      }

      if (syncBtn) {
        syncBtn.setAttribute('aria-pressed', String(syncWithPageScroll));
        syncBtn.addEventListener('click', () => {
          syncWithPageScroll = !syncWithPageScroll;
          syncBtn.setAttribute('aria-pressed', String(syncWithPageScroll));
          if (syncWithPageScroll) updateFromPageScroll();
        }, { signal });
      }

      if (rangeEl) {
        rangeEl.addEventListener('input', () => setProgress(Number(rangeEl.value) / 100, true), { signal });
      }

      pills.forEach((btn, i) => {
        btn.addEventListener('click', () => {
          setProgress(CHAPTERS[i].at / STORY_END, true);
          engine?.triggerPulse(0, 0);
        }, { signal });
      });

      if (isModal && stageEl.closest('.modal-preview')) {
        root.addEventListener('wheel', (e) => {
          e.preventDefault();
          setProgress(progress + Math.sign(e.deltaY) * 0.055, true);
        }, { passive: false, signal });
      }

      function pointerCoords(e) {
        const r = root.getBoundingClientRect();
        const lx = e.clientX - r.left;
        const ly = e.clientY - r.top;
        return { lx, ly, nx: (lx / Math.max(1, r.width)) * 2 - 1, ny: -((ly / Math.max(1, r.height)) * 2 - 1) };
      }

      root.addEventListener('pointermove', (e) => {
        if (e.target.closest('.le-dock, .le-top-hud')) { engine?.setPointer(0, 0, false); return; }
        const { nx, ny } = pointerCoords(e);
        engine?.setPointer(nx, ny, true);
      }, { signal });

      root.addEventListener('pointerleave', () => engine?.setPointer(0, 0, false), { signal });

      root.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.le-dock, .le-top-hud')) return;
        const { lx, ly, nx, ny } = pointerCoords(e);
        engine?.triggerPulse(nx, ny);
        spawnClickRing(root, lx, ly);
      }, { signal });

      window.addEventListener('scroll', updateFromPageScroll, { passive: true, signal });
      const ro = 'ResizeObserver' in window ? new ResizeObserver(() => engine?.resize()) : null;
      ro?.observe(root);

      const onReduceChange = () => {
        if (prefersReducedMotion?.matches) engine?.stop();
        else if (isVisible) engine?.start();
      };
      prefersReducedMotion?.addEventListener?.('change', onReduceChange, { signal });

      updateHud(0);

      return {
        start() {
          isVisible = true;
          engine?.resize();
          if (syncWithPageScroll) updateFromPageScroll();
          if (!prefersReducedMotion?.matches) engine?.start();
          else engine?.renderOnce();
        },
        stop() { isVisible = false; engine?.stop(); },
        destroy() { isVisible = false; ac.abort(); ro?.disconnect(); engine?.destroy(); }
      };
    }
  });
})();
