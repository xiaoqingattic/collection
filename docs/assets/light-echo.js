/* Light Echo · woven surfaces and drifting light, rendered in WebGL 1. */
(function () {
  window.MotionEffects = window.MotionEffects || {
    _entries: new Map(),
    register(name, def) { this._entries.set(name, def); },
    get(name) { return this._entries.get(name); },
    has(name) { return this._entries.has(name); }
  };

  const PROMPT_TEXT = '滚动进入靛蓝色的初潮，浪脊压低成鲸背。鲸浮上来换气，背上的喷口吐出细雾，鲸和水雾在斜照的金光里同框。鲸慢慢沉下，半空的水珠向外舒展成一朵花。最后一瓣垂落，金光沿瓣脉收拢成一滴，触水后从落点推开几圈涟漪，把倒影切成碎金。停在水面，波纹继续荡漾。再往下滚，水面升到头顶，深蓝里同一头鲸缓缓游过，背上掠过一线金光。';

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
  const DIVE_START = 3.75;

  // After contact the wave can run out by itself. Only scroll moves the camera.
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
    const dive = smooth(clamp((story - DIVE_START) / (STORY_END - DIVE_START), 0, 1));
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
    uniform float uTime, uScroll, uAspect, uDpr, uMotes, uGallery, uLayer, uFirstRipple;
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

    vec3 whale(float u, float v, float patch, float time) {
      float beat = time * 1.05;
      vec3 p;
      if (patch < 16.0) {
        float theta = (patch + v) / 16.0 * TAU;
        float profile = pow(max(0.0, sin(pow(u, 0.64) * PI)), 0.51);
        float girth = profile * (0.65 - 0.54*smoothstep(0.28, 0.86, u));
        float dorsal = 0.17 * exp(-pow(abs(u-0.58)/0.049, 2.0)) * pow(max(0.0, cos(theta)), 9.0);
        p = vec3(-2.14+3.78*u, cos(theta)*girth + dorsal, sin(theta)*girth*0.89);
        p.y += 0.19*sin(u*PI) + 0.26*u*u*sin(5.0*u-beat);
      } else if (patch < 22.0) {
        float side = patch < 19.0 ? -1.0 : 1.0;
        float chord = (mod(patch-16.0,3.0)+v)/3.0*2.0-1.0;
        p = vec3(-0.96 + u*0.98 + chord*(0.13+0.19*sin(u*PI))*(1.0-u*u),
          -0.12 - 0.70*u + 0.12*u*sin(beat-u*2.0) + 0.14*chord*(1.0-u),
          side*(0.45 + 1.14*u));
      } else {
        float side = patch < 23.0 ? -1.0 : 1.0;
        float chord = (v-0.5)*(0.28+0.30*sin(PI*u))*(1.0-u);
        p = vec3(1.47 + 0.64*u*u + chord, 0.12*u*u + 0.26*sin(5.0-beat) + 0.5*chord,
          side * u * 0.97);
      }
      p.yz = rot2(0.68) * p.yz;
      p.xy = rot2(0.22 + 0.04*sin(beat*0.47)) * p.xy;
      return p;
    }

    vec3 flower(float u, float v, float patch, float time) {
      float tier = patch < 6.0 ? 0.0 : (patch < 14.0 ? 1.0 : 2.0);
      float slot = tier < 0.5 ? patch : (tier < 1.5 ? patch-6.0 : patch-14.0);
      float count = 6.0 + 2.0*tier;
      float azimuth = slot/count*TAU + (tier == 1.0 ? 0.39 : 0.08*tier) + time*0.055;
      float elevation = mix(1.05,0.17,tier*0.5) + 0.075*sin(time*0.51 + tier*0.6);
      float width = sin(pow(u,0.82)*PI)*(1.0-0.22*u);
      float len = (0.10 + u*(0.78 + 0.38*tier))*(1.0+0.035*sin(time*0.51));
      float side = (v*2.0-1.0)*(0.28+0.085*tier)*width;
      float height = len*sin(elevation) + sin(u*PI*0.82)*(0.64-0.18*tier)
        - 0.16*pow(u,2.6)*(0.4+0.3*tier) + pow(abs(2.0*v-1.0),1.85)*0.15*width - 0.34;
      float radial = len*cos(elevation);
      vec3 p = vec3(cos(azimuth)*radial - sin(azimuth)*side, height,
        sin(azimuth)*radial + cos(azimuth)*side);
      p.yz = rot2(-0.62 + 0.05*sin(time*0.3))*p.yz;
      p.xy = rot2(-0.08)*p.xy;
      return (p - vec3(0.0,-0.06,0.0))*1.29;
    }

    vec3 surfacingWhale(float u, float v, float patch, float t, float s) {
      float rise = smoothstep(1.0, 1.21, s);
      float follow = smoothstep(1.18, 1.53, s);
      float leave = smoothstep(1.45, 1.88, s);
      vec3 p = whale(u, v, patch, t);
      // The eye, nose, dorsal ridge and flukes retain their material coordinates.
      p.xy = rot2(-0.10 * rise + 0.06 * leave) * p.xy;
      p *= 1.0 - 0.17 * follow - 0.13 * leave;
      p += vec3(-0.09 * rise + 0.31 * follow - 0.82 * leave,
                 0.31 * rise - 0.77 * follow - 0.60 * leave,
                -0.11 * follow - 0.75 * leave);
      return p;
    }

    vec3 breathBloom(float u, float v, float patch, float seed, float t, float s) {
      vec3 petal = flower(u, v, patch, t);
      if (s >= 1.96) return petal;

      // This sample lies on the dorsal silhouette just behind the eye. The
      // exhaust remains attached until the last parcel is clear of the whale.
      vec3 vent = surfacingWhale(0.267, 0.47, 1.0, t, min(s, 1.48));
      float jet = smoothstep(1.165, 1.47, s);
      float release = smoothstep(1.44, 1.77, s);
      float unfold = smoothstep(1.49 + 0.047 * (1.0 - u),
                                1.92 + 0.038 * (1.0 - u), s);
      float tier = patch < 6.0 ? 0.0 : (patch < 14.0 ? 1.0 : 2.0);
      float slot = patch - (tier < 0.5 ? 0.0 : (tier < 1.5 ? 6.0 : 14.0));
      float azimuth = TAU * slot / (6.0 + 2.0 * tier)
                    + (tier == 1.0 ? 0.39 : 0.08 * tier) + t * 0.055;
      float mist = max(seed, 0.0);
      float curl = sin(8.3 * u - t * 1.2 + 0.77 * patch);
      float angle = azimuth + 0.27 * curl * u + 0.24 * (2.0 * v - 1.0) + 1.15 * mist;
      float width = (0.018 + (0.40 + 0.23 * release) * pow(u, 1.51))
                  * (0.68 + 0.32 * v + 0.22 * mist) * (0.90 + 0.10 * curl);
      float height = u * (1.33 + 0.13 * sin(patch * 2.4) + 0.065 * mist);
      vec3 filament = vec3(width * cos(angle) + 0.34 * u * u,
                          height * (1.0 - 0.50 * release) + 0.035 * curl * u,
                          width * sin(angle));
      vec3 cloud = mix(vent, vec3(-0.21, 0.37, 0.0), release) + jet * filament;
      // The crown carries outward before the broad, veined petal faces appear.
      cloud.xz += 0.21 * sin(PI * unfold) * u * vec2(cos(azimuth), sin(azimuth));
      return mix(cloud, petal, unfold);
    }

// The last, outermost petal and the water share this point in object space.
const vec3 dropContact = vec3(0.10, -0.30, 0.0);

vec3 petalToDrop(float u, float v, float patch, float t, float s) {
  vec3 p = flower(u, v, patch, t);
  if (patch < 22.5) {
    float drift = smoothstep(2.025, 2.46, s);
    float yaw = patch * 2.39996;
    p.xz *= 1.0 + 0.17 * drift;
    p += drift * vec3(0.17*cos(yaw), 0.25 + 0.13*sin(yaw), 0.16*sin(yaw));
    return p;
  }

  float detach = smoothstep(2.015, 2.30, s);
  float fold = smoothstep(2.39, 2.55, s);
  // The old fourth chapter's suspended petal keeps its veins and downturned tip.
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

vec3 storyWater(float u, float v, float patch, float t, float s) {
  float r = (patch+v)/24.0;
  float a = TAU*u;
  float dive = smoothstep(3.75,4.50,s);
  float radius = 2.85*r*(1.0+0.011*sin(3.0*a+7.2*r-0.27*t))*(1.0+0.11*dive);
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

vec3 returningWhale(float u, float v, float patch, float t, float s) {
  float dive = smoothstep(3.75,4.50,s);
  vec3 p = whale(u,v,patch,t);
  p *= mix(0.63,0.87,dive);
  p += vec3(mix(0.65,-0.20,dive)+0.055*sin(t*0.21),
            mix(-1.93,-0.62,dive),mix(-1.25,-0.73,dive));
  return p;
}

    void main() {
      float seed = aSample.w;
      float u = aSample.x;
      float v = aSample.y;
      float patch = aSample.z;
      float lane = (patch+v)/24.0;
      float tide = 1.0-smoothstep(0.0,0.96,uScroll);
      float dusk = smoothstep(2.24,2.97,uScroll);
      if (uMotes > 0.5) {
        u = fract(u + uTime*(0.014 + seed*0.009));
        float toLip = 2.0*u-1.0;
        u = mix(u,0.50 + 0.5*toLip*abs(toLip),0.92*tide);
      }
      float fiber = max(0.0,-seed);
      if (fiber > 0.0 && uScroll >= 0.68) {
        gl_Position = vec4(2.0,2.0,0.0,1.0);
        return;
      }
      vec3 p;
      if (uLayer == 0.0 && uScroll < 1.0) {
        float across = 2.0*lane-1.0;
        if (fiber > 0.0) {
          float spread = 0.043 + 0.12*(0.5+0.5*sin(u*TAU+fiber*0.11+uTime*0.18));
          across = (patch < 1.0 ? -1.0 : 1.0)*(1.0+spread*fiber+(v-0.5)*0.017);
        }
        float delay = 0.10*u+0.08*lane;
        float morph = smoothstep(delay,0.82+delay,uScroll);
        float back = sin(u*PI);
        vec3 ridge = vec3(-2.13+4.18*u,(0.62+0.18*cos(lane*TAU))*back-0.18*u,0.48*back*sin(lane*TAU));
        p = mix(breakingWave(u,across,uTime),ridge,smoothstep(0.0,0.76,morph));
        p = mix(p,whale(u,v,patch,uTime),smoothstep(0.33,1.0,morph));
      } else if (uLayer == 0.0) {
        p = surfacingWhale(u,v,patch,uTime,uScroll);
      } else if (uLayer == 1.0) {
        p = uScroll < 2.0 ? breathBloom(u,v,patch,seed,uTime,uScroll) : petalToDrop(u,v,patch,uTime,uScroll);
      } else if (uLayer == 2.0) {
        p = storyWater(u,v,patch,uTime,uScroll);
      } else {
        p = returningWhale(u,v,patch,uTime,uScroll);
      }
      if (uMotes > 0.5) {
        // A few motes detach from the weave. Most skim its surface.
        float orbit = 0.008 + pow(seed, 4.0)*0.82;
        orbit *= mix(1.0,0.08 + 0.68*exp(-pow(abs(u-0.48)*8.0,2.0)),tide);
        orbit *= mix(1.0,0.065,dusk);
        if (uLayer == 1.0) {
          orbit *= mix(0.025,1.0,smoothstep(1.48,1.87,uScroll))*(1.0-smoothstep(2.03,2.28,uScroll));
        }
        float phase = aSample.x*113.7 + patch*5.47 + seed*17.9 + uTime*0.16;
        p += orbit * vec3(cos(phase), sin(phase*1.13), cos(phase*0.81));
      }
      float portrait = 1.0-smoothstep(0.62,1.27,uAspect);
      p.xy = rot2(-portrait*mix(0.71,0.18,tide)*(1.0-dusk) + 0.043*sin(uTime*0.19)*(1.0-dusk)) * p.xy;
      p.xz = rot2(0.10*sin(uTime*0.21)*(1.0-dusk) + 0.095*uTrail[0].x*uTrail[0].z) * p.xz;
      p.yz = rot2(0.06*cos(uTime*0.17)*(1.0-dusk) - 0.085*uTrail[0].y*uTrail[0].z) * p.yz;
      vEye = p;
      float heightFit = mix(0.389, 0.346, smoothstep(1.86,2.28,uAspect));
      float widthFit = mix(0.398,0.316,max(tide,dusk));
      float scale = min(heightFit, uAspect * mix(0.327,widthFit,portrait));
      vec2 offset = uGallery * vec2(0.15*(1.0-portrait), mix(0.085,0.06,portrait));
      vec2 metric = vec2(uAspect,1.0);
      vec2 pos = p.xy * scale * (5.6 / (5.6-p.z)) + offset*metric;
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
      gl_Position = vec4(pos/metric, clamp(-p.z*0.22,-0.9,0.9), 1.0);
      vSilk = vec4(u, lane, patch + v, glow);
      vLight = seed;
      gl_PointSize = clamp(uDpr*(0.82 + 1.32*seed + 3.0*pow(max(seed,0.0),18.0))*(1.0+glow*0.23),1.0,15.0);
    }
  `;

  const SCULPTURE_FRAG = `
    #ifdef GL_OES_standard_derivatives
    #extension GL_OES_standard_derivatives : enable
    #endif
    precision highp float;
    uniform vec3 uColDeep, uColMid, uColWarm;
    uniform float uMotes, uTime, uScroll, uLayer, uFirstRipple;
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
      float phase = radius*3.2 - time*0.129 + 0.012*sin(5.0*angle+radius*11.0-time*0.34);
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
      vec3 water = silver*(ring+0.27*wake)*(0.036+0.59*facing*facing)*(0.26+0.74*breakUp)*shimmer;
      float farSide = max(0.0,-sin(angle));
      water += vec3(0.18,0.27,0.39)*wake*0.12*farSide;
      water += vec3(1.0,0.52,0.21)*streak*(0.05+0.84*flecks)*(0.72+0.28*breakUp)*exp(-1.8*radius);
      water += vec3(1.0,0.67,0.34)*glow*glow*(0.12 + 0.69*ring + 0.19*flecks);
      return water*edge;
    }

// base is the flower material for the outgoing blossom, also on star sprites.
vec3 petalLight(float u, float pv, float t, float s, vec3 base) {
  if (pv < 23.0) {
    float tierDelay = min(0.055,0.0024*pv);
    float away = smoothstep(2.035+tierDelay,2.30+tierDelay,s);
    return mix(base,base*vec3(0.65,0.81,1.03),away)*(1.0-away);
  }
  float v = clamp(pv-23.0,0.0,1.0);
  float fold = smoothstep(2.39,2.55,s);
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
  float dive = smoothstep(3.75,4.50,s);
  vec3 surface = mix(still,active,reveal) + ring*(1.0-smoothstep(0.66,1.0,first));
  return mix(surface,surface*vec3(0.36,0.52,0.61),dive);
}

vec3 returnWhaleLight(float u, float pv, float t, float s, vec3 base) {
  float reveal = smoothstep(3.815,4.34,s);
  float angle = pv*6.28318531/16.0;
  float back = exp(-pow(abs((cos(angle)-0.91-0.045*sin(u*4.1))/0.081),2.0));
  float lengthMask = smoothstep(0.055,0.19,u)*(1.0-smoothstep(0.72,0.90,u));
  float caustic = back*smoothstep(-0.08,0.28,sin(angle))*lengthMask*(1.0-step(16.0,pv))
    * (0.58+0.42*exp(-pow(abs((u-0.41-0.13*sin(t*0.33))/0.22),2.0)));
  float strength = dot(base,vec3(0.24,0.65,0.11));
  vec3 body = vec3(0.24,0.47,0.60)*strength + base*vec3(0.065,0.105,0.13);
  return reveal*(body + vec3(0.92,0.66,0.32)*0.66*caustic);
}

    vec3 storyLight(vec3 light) {
      if (uLayer == 0.0) return light*(1.0-smoothstep(1.46,1.88,uScroll));
      if (uLayer == 1.0 && uScroll < 2.0) {
        float open = smoothstep(1.49,1.88,uScroll);
        vec3 mist = mix(vec3(0.35,0.69,0.81),vec3(1.0,0.78,0.45),smoothstep(0.42,0.92,vSilk.x));
        float luminosity = dot(light,vec3(0.24,0.62,0.14));
        float weight = uMotes > 0.5 ? 0.16 + 0.65*pow(vLight,4.0) : 0.035;
        return mix(mist*luminosity*weight*1.9,light,open)*smoothstep(1.18,1.32,uScroll);
      }
      if (uLayer == 1.0) return petalLight(vSilk.x,vSilk.z,uTime,uScroll,light);
      return returnWhaleLight(vSilk.x,vSilk.z,uTime,uScroll,light);
    }
    void main() {
      float u = vSilk.x, lane = vSilk.y;
      if (uLayer == 2.0) {
        vec3 water = storyWaterLight(u,vSilk.z/24.0,vSilk.w,uTime,uScroll);
        gl_FragColor = vec4(water,1.0);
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
      float tide = 1.0-smoothstep(0.0,0.96,uScroll);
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

        vec3 mote = mix(col, vec3(1.0,0.86,0.68), 0.16+0.34*vLight);
        gl_FragColor = vec4(storyLight(mote*shine*fade*(0.52+vSilk.w))*(core+flare)*(1.0-smoothstep(0.65,1.0,r)),1.0);
        return;
      }
      if (vLight < 0.0) {
        float show = (1.0-smoothstep(0.0,0.68,uScroll))*exp(-pow(abs(u-0.45)*9.0,2.0))*0.43;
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
      float flower = 1.0-smoothstep(0.0,1.0,abs(uScroll-2.0));
      float phase = vSilk.z*mix(2.75,14.0,flower) + 0.09*sin(u*18.0 + lane*9.0);
      phase += tide*(0.53*sin(8.0*u+5.0*lane-uTime*0.44)+0.21*sin(19.0*u-8.0*lane+uTime*0.28));
      float warp = thread(phase, 0.072);
      float selvedge = pow(abs(2.0*lane-1.0),16.0);
      float rim = grazing*grazing;
      float slowLight = 0.5+0.5*cos(9.0*u-0.43*uTime + 2.0*lane);
      float current = pow(slowLight,5.0);
      float intensity = 0.055 + 0.23*sheen + 0.24*rim;
      intensity += warp*(0.30+0.95*sheen+0.56*current+0.63*rim+0.65*selvedge);
      col = mix(col, vec3(1.0,0.87,0.74), 0.19*sheen + 0.19*rim + 0.24*vSilk.w);
      float specular = pow(sheen,3.0) * (0.20+0.80*current);
      col += vec3(0.58,0.47,0.38) * specular;
      float cetacean = uLayer == 3.0 ? 1.0 : (uLayer == 0.0 ? smoothstep(0.68,1.0,uScroll) : 0.0);
      float cheek = abs(abs(vSilk.z-8.0)-3.53);
      float eye = exp(-pow(abs(u-0.245)*126.0,2.0) - cheek*cheek*62.0);
      float jaw = exp(-pow(abs(cheek-0.10 - (0.24-u)*2.9)*16.0,2.0))
        * (1.0-smoothstep(0.17,0.245,u));
      col += vec3(0.72,0.89,0.81) * cetacean * (3.8*eye + 0.30*jaw);
      float opacity = smoothstep(0.0,0.042,u)*(1.0-smoothstep(0.955,1.0,u));
      float caustic = pow(0.5+0.5*cos(16.0*u-9.0*lane+2.4*sin(6.0*lane+4.0*u)-uTime*0.46),5.0);
      col += tide*vec3(0.02,0.22,0.24)*caustic;
      float crest = exp(-pow(abs(u-0.436)*11.0,2.0));
      intensity += tide*((0.09+0.43*warp)*crest + 0.10*caustic);
      vec3 light = col * intensity * (1.0-0.19*flower) * (0.45+0.72*depth) * (1.0+vSilk.w) * opacity;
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
    uniform float uScrollVel, uDive, uTime;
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
      if (uDive > 0.0) {
        float h = 1.0-vUv.y;
        float x = (vUv.x-0.59)/(0.53+0.80*h);
        float rays = pow(0.5+0.5*cos(19.0*x+sin(8.0*x+uTime*0.12)),6.0);
        float cone = exp(-6.4*x*x-2.2*h);
        bg += uDive*cone*(vec3(0.013,0.047,0.064)+rays*vec3(0.018,0.033,0.036));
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

  function createRenderTarget(gl, w, h) {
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
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.bindTexture(gl.TEXTURE_2D, null);
    return { fbo, tex, w, h };
  }

  function destroyRenderTarget(gl, rt) {
    if (!rt) return;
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
    let impact = 0;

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
      if (lane < 2/3) {
        const theta = lane*1.5*tau;
        const girth = Math.max(0,Math.sin(u**0.64*pi))**0.51*(0.65-0.54*ramp(.28,.86,u));
        x = -2.14+3.78*u;
        y = Math.cos(theta)*girth+0.17*Math.exp(-(((u-.58)/.049)**2))*Math.max(0,Math.cos(theta))**9;
        y += .19*Math.sin(u*pi)+.26*u*u*Math.sin(5*u-time*1.05);
        z = Math.sin(theta)*girth*.89;
      } else if (lane < 22/24) {
        const side=lane<19/24?-1:1, chord=((lane*24-16)%3)/3*2-1;
        x=-.96+.98*u+chord*(.13+.19*Math.sin(u*pi))*(1-u*u);
        y=-.12-.70*u+.12*u*Math.sin(time*1.05-u*2)+.14*chord*(1-u);
        z=side*(.45+1.14*u);
      } else {
        const side=lane<23/24?-1:1, chord=((lane*24)%1-.5)*(.28+.30*Math.sin(pi*u))*(1-u);
        x=1.47+.64*u*u+chord;
        y=.12*u*u+.26*Math.sin(5-time*1.05)+.5*chord;
        z=side*u*.97;
      }
      const sideY=y*Math.cos(.68)+z*Math.sin(.68), pitch=.22+.04*Math.sin(time*.4935);
      return [x*Math.cos(pitch)+sideY*Math.sin(pitch),sideY*Math.cos(pitch)-x*Math.sin(pitch)];
    }

    function whalePose(s,deep) {
      if (deep) {
        const arrival=ramp(3.75,4.5,s);
        return {x:lerp(1.49,.10,arrival),y:lerp(-1.62,-.24,arrival),k:lerp(.49,.76,arrival)};
      }
      const rise=ramp(1,1.35,s),leave=ramp(1.39,1.95,s);
      return {x:.26*rise-1.12*leave,y:.23*rise-1.55*leave,k:1-.11*rise-.20*leave};
    }

    function drawWhale(s,deep,ink) {
      const pose=whalePose(s,deep);
      const opacity=deep?ramp(3.78,4.32,s):1-ramp(1.43,1.90,s);
      if (opacity<=0) return;
      const morph=deep?1:ramp(0,.95,s);
      ctx.save();
      ctx.translate(pose.x,pose.y);ctx.scale(pose.k,pose.k);
      ctx.strokeStyle=ink;
      for(let row=0;row<strands;row++){
        const lane=(row+.15)/strands;
        ctx.lineWidth=(deep?1.1:.92)/size;
        ctx.globalAlpha=opacity*(.32+.21*Math.cos(row*.17-time*.36));
        ctx.beginPath();
        for(let j=0;j<=steps;j++){
          const q=whale(j/steps,lane),p=opening[row][j];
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
      if(deep){
        // The surviving surface glint runs along the same animal's ridge.
        const rim=ctx.createLinearGradient(-1.72,0,.80,0);
        rim.addColorStop(0,'rgba(187,160,105,0)');rim.addColorStop(.47,'#f7d498');rim.addColorStop(1,'rgba(187,160,105,0)');
        ctx.globalAlpha=opacity*.83;ctx.strokeStyle=rim;ctx.lineWidth=1.35/size;ctx.beginPath();
        for(let j=0;j<=steps;j++){const q=whale(.08+.69*j/steps,.066);if(j)ctx.lineTo(...q);else ctx.moveTo(...q);}
        ctx.stroke();
      }
      ctx.restore();
    }

    function sprayPoint(u,side,slot,s) {
      const at=whalePose(Math.min(s,1.39),false),hole=whale(.235,.064);
      const h=ramp(1.16,1.55,s), spread=.23+.32*h;
      const az=slot*2.399963, drift=(.22*Math.sin(az+u*3.9)+.09*Math.sin(7*u+time*.47+az))*u*u;
      return [at.x+hole[0]*at.k+h*(.60*u+spread*side*u**1.45+drift),
        at.y+hole[1]*at.k+h*(1.08*u+.11*Math.sin(az+side)*u*u)];
    }

    function petalPoint(u,side,slot) {
      const tier=slot<6?0:slot<14?1:2,idx=tier===0?slot:tier===1?slot-6:slot-14;
      const az=idx/(6+2*tier)*tau+(tier===1?.39:.08*tier)+time*.055;
      const el=lerp(1.05,.17,tier*.5)+.075*Math.sin(time*.51+tier*.6);
      const w=Math.sin(u**.82*pi)*(1-.22*u),len=(.10+u*(.78+.38*tier))*(1+.035*Math.sin(time*.51));
      const width=side*(.28+.085*tier)*w,rad=len*Math.cos(el);
      const x=Math.cos(az)*rad-Math.sin(az)*width,z=Math.sin(az)*rad+Math.cos(az)*width;
      const y=len*Math.sin(el)+Math.sin(u*pi*.82)*(.64-.18*tier)-.16*u**2.6*(.4+.3*tier)+Math.abs(side)**1.85*.15*w-.34;
      const view=-.62+.05*Math.sin(time*.3);
      const py=y*Math.cos(view)+z*Math.sin(view);
      return [1.29*(x*Math.cos(-.08)+py*Math.sin(-.08)),1.29*(py*Math.cos(-.08)-x*Math.sin(-.08)+.06)];
    }

    function drawBloom(s) {
      const vapor=ramp(1.17,1.32,s),bloom=ramp(1.43,1.98,s), collect=ramp(2.24,2.50,s);
      if(vapor<=0 || s>=2.77) return;
      const detached=ramp(2.03,2.34,s),fall=ramp(2.50,2.70,s);
      const dropBase=lerp(.77,waterY,fall*fall),merge=1-ramp(0,.163,impact);
      ctx.save();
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
          ctx.globalAlpha=vapor*visibility*(.18+.48*rim+.31*mid)*(.42+.58*bloom);
          ctx.lineWidth=(.70+.55*rim+.44*mid)/size;
          ctx.beginPath();
          for(let j=0;j<=segments;j++){
            const u=j/segments;
            const jet=sprayPoint(u,side,slot,s),flower=petalPoint(u,side,slot);
            let x=lerp(jet[0],flower[0],bloom),y=lerp(jet[1],flower[1],bloom);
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
      // Droplets retain the direction of the lifting jet as its rim fans open.
      if(bloom<1){
        for(const [u,v,slot,light] of particles){
          const jet=sprayPoint(u,2*v-1,slot*24,s),flower=petalPoint(u,2*v-1,Math.floor(slot*24));
          ctx.fillStyle=light>.78?'#f5d19e':'#a1d1e3';ctx.globalAlpha=vapor*(1-bloom)*(.21+.65*light);
          ctx.beginPath();ctx.arc(lerp(jet[0],flower[0],bloom),lerp(jet[1],flower[1],bloom),(.40+.95*light)/size,0,tau);ctx.fill();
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
      const surface=ramp(2.29,2.65,s),spread=smooth(impact);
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
        const radius=advance*(2.60-ring*.49)*(1+.026*Math.sin(time*.56+ring))*(1+.39*dive);
        if(radius<=.001)continue;
        for(let seg=0;seg<11;seg++){
          const a0=seg/11*tau+.067*ring+.027*Math.sin(seg*3),len=tau/11-.028-.022*Math.sin(seg);
          ctx.globalAlpha=(.24+.68*(.5+.5*Math.sin(a0+.68))**2)*Math.min(1,advance*8)*(1-.68*dive);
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
      for(const [x,y,z,a] of particles){
        const px=(x-.5)*7+.05*Math.sin(time*.19+y*11);
        const py=lerp(-2.25,(y-.5)*4.55,dive)+.037*Math.sin(time*.47+13*x);
        ctx.globalAlpha=dive*(.06+.33*a);ctx.fillStyle=z>.94?'#d4c59e':'#7199a6';
        ctx.fillRect(px,py,(.44+.75*z)/size,(.44+.75*z)/size);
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

    function resize() {
      const dpr=Math.min(window.devicePixelRatio||1,1.5);
      width=Math.max(1,canvas.clientWidth);height=Math.max(1,canvas.clientHeight);
      canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);
      size=Math.min(width*.158,height*.21);
    }
    function draw(){
      const s=progress*STORY_END,dive=ramp(3.75,STORY_END,s),st=sampleChapterState(progress);
      impact=advanceRipple(s,time,running);
      ctx.fillStyle='rgb('+[lerp(9,5,dive),lerp(10,21,dive),lerp(17,30,dive)].map(Math.round).join(',')+')';
      ctx.fillRect(0,0,width,height);
      ctx.save();ctx.translate(width*(opts.quality==='high'&&width>height?.565:.5),height*.46);
      ctx.rotate((width<height?-.38:-.08)*(1-ramp(.97,1.55,s)));
      ctx.scale(size,-size);
      const rgb=v=>'rgb('+v.map(x=>Math.round(x*255)).join(',')+')';
      const ink=ctx.createLinearGradient(-1.6,.8,1.6,-.8);
      ink.addColorStop(0,rgb(st.warm));ink.addColorStop(.46,rgb(st.mid));ink.addColorStop(1,rgb(st.warm));
      drawDeep(dive);
      if(s<1.91)drawWhale(s,false,ink);
      if(dive>0)drawWhale(s,true,'#78a7b2');
      drawWater(s,dive);
      drawBloom(s);
      ctx.restore();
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
      opts.onFrame?.(progress,st,0,null);
    }
    function loop(now){
      if(!running)return;
      const dt=last?Math.min(.05,(now-last)/1000):0;last=now;time+=dt;
      progress=lerp(progress,target,1-Math.exp(-dt*8.6));
      draw();raf=requestAnimationFrame(loop);
    }
    function stop(){running=false;if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    resize();draw();
    return {
      isWebGL:false,getScroll(){return progress;},
      setScroll(v,instant=false){target=clamp(v,0,1);if(!running||instant){progress=target;draw();}},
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

      rtScene  = createRenderTarget(gl, w, h);
      rtTightA = createRenderTarget(gl, hw, hh);
      rtTightB = createRenderTarget(gl, hw, hh);
      rtWideA  = createRenderTarget(gl, qw, qh);
      rtWideB  = createRenderTarget(gl, qw, qh);
    }

    let running = false, disposed = false, rafId = 0, lastNow = 0;
    const advanceRipple = firstRippleClock();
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

    function drawFrame() {
      if (disposed) return;
      if (!rtScene) return;

      const scrollVal = scrollCur * STORY_END;
      const st = sampleChapterState(scrollCur);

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
      // The whale, its exhalation and the surface can occupy the frame together.
      function drawLayer(layer, withMotes) {
        gl.uniform1f(pU.layer, layer);
        gl.uniform1f(pU.motes, 0);
        gl.drawElements(gl.TRIANGLES, mesh.triangles.length, gl.UNSIGNED_SHORT, 0);
        if (withMotes) {
          gl.uniform1f(pU.motes, 1);
          gl.drawArrays(gl.POINTS, mesh.moteStart, visibleMotes);
        }
      }
      if (scrollVal < 1.88) drawLayer(0, true);
      if (scrollVal > 1.18 && scrollVal < 2.78) drawLayer(1, true);
      if (scrollVal > 2.30) drawLayer(2, false);
      if (scrollVal > 3.82) drawLayer(3, false);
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
      gl.uniform1f(cU.dive, st.dive);
      gl.uniform1f(cU.time, simTime);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.disableVertexAttribArray(cAttrPos);

      if (typeof options.onFrame === 'function') {
        options.onFrame(scrollCur, st, scrollVel, { x: curPx, y: curPy, vx: velX, vy: velY, active: curActive });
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

      drawFrame();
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
      setScroll(v, instant = false) {
        scrollTarget = clamp(v, 0, 1);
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
    CHAPTERS, STORY_END,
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
      let lastChapter = -1;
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
        onFrame(curScroll, st, _vel, ps) {
          updateHud(curScroll, st);
          syncHalo(halo, root, ps);
        }
      });

      function setProgress(v, disableSync = false) {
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
