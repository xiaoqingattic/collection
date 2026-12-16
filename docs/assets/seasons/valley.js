import * as THREE from "three";

// Store depth as tone. The same ridgelines catch four different skies behind the orchard.
function mountains() {
  const canvas = document.createElement("canvas");
  const w = (canvas.width = 2460),
    h = (canvas.height = 880);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, w, h);
  const random = THREE.MathUtils.seededRandom;
  random(464);

  function pine(x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    for (let side of [1, -1]) {
      ctx.moveTo(x, y - size);
      for (let i = 1; i <= 10; i++) {
        const r = size * (0.08 + (0.19 * i) / 10) * side * (0.44 + random() * 0.56);
        ctx.lineTo(x + r, y - size * (1 - i / 10));
        ctx.lineTo(x + r * 0.27, y - size * (1 - i / 10) - size * 0.065);
      }
      ctx.lineTo(x, y);
    }
    ctx.fill();
  }
  const layers = [
    [0.55, 0.38, 0.52, 0.48, 0.67, 0.42, 0.53, 0.59, 0.48, 0.69, 0.58, 0.38, 0.45, 0.49, 0.25, 0.42],
    [0.57, 0.49, 0.37, 0.41, 0.32, 0.51, 0.35, 0.33, 0.42, 0.31, 0.23, 0.35, 0.39, 0.28, 0.35, 0.51],
    [0.46, 0.29, 0.34, 0.25, 0.21, 0.35, 0.28, 0.22, 0.31, 0.37, 0.25, 0.16, 0.22, 0.33, 0.53, 0.44],
    [0.39, 0.33, 0.19, 0.22, 0.13, 0.12, 0.16, 0.12, 0.23, 0.17, 0.15, 0.11, 0.17, 0.24, 0.28, 0.34],
    [0.19, 0.14, 0.11, 0.052, 0.03, 0, 0, 0, 0.04, 0, 0, 0.04, 0.079, 0.118, 0.14, 0.2],
    [0.098, 0.067, 0.024, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0.02, 0.058, 0.13],
  ];
  layers.forEach((row, i) => {
    const grey = [37, 58, 86, 120, 159, 219][i];
    const fog = ctx.createLinearGradient(0, h * (0.39 + 0.103 * i), 0, h);
    fog.addColorStop(0, `rgb(${grey} ${grey} ${grey})`);
    const foot = grey * (i < 4 ? 0.24 : 0.74);
    fog.addColorStop(1, `rgb(${foot} ${foot} ${foot})`);
    ctx.fillStyle = fog;
    const octaves = Array.from({ length: 9 }, (_, j) =>
      Array.from({ length: 2 ** j * 15 + 2 }, () => random() - 0.5)
    );
    for (let x = 0; x < w; x++) {
      const t = (x / w) * (row.length - 1),
        k = Math.floor(t);
      let altitude = THREE.MathUtils.lerp(row[k], row[k + 1], t - k);
      if (altitude <= 0) continue;
      octaves.forEach((noise, j) => {
        const f = t * 2 ** j,
          l = Math.floor(f);
        altitude += THREE.MathUtils.lerp(noise[l], noise[l + 1], f - l) * 0.108 * 0.6 ** j * (1 - i * 0.152);
      });
      const y = Math.floor(h * (1 - altitude));
      ctx.fillRect(x, y, 1, h - y);
      if (i >= 3 && random() < 0.36 && altitude > 0.006) pine(x, y + 4, random() ** 3 * (i - 2) * 17 + 7);
    }
  });
  ctx.strokeStyle = "#aaa";
  ctx.lineCap = "round";
  [
    [0.824, 0.39, 14],
    [0.855, 0.34, 10],
    [0.844, 0.44, 7],
    [0.873, 0.36, 6],
    [0.802, 0.41, 8],
  ].forEach(([u, v, r]) => {
    ctx.lineWidth = r * 0.21;
    const x = u * w,
      y = h * v;
    ctx.beginPath();
    ctx.moveTo(x - r, y - r * 0.6);
    ctx.quadraticCurveTo(x - r * 0.25, y - r * 0.55, x, y);
    ctx.quadraticCurveTo(x + r * 0.27, y - r * 0.65, x + r, y - r * 0.87);
    ctx.stroke();
  });
  return new THREE.CanvasTexture(canvas);
}

export function noiseTexture() {
  const data = new Uint8Array(256 * 256);
  for (let i = 0; i < data.length; i++) data[i] = Math.floor(Math.random() * 256);
  const noise = new THREE.DataTexture(data, 256, 256, THREE.RedFormat);
  noise.wrapS = noise.wrapT = THREE.RepeatWrapping;
  noise.magFilter = noise.minFilter = THREE.LinearFilter;
  noise.needsUpdate = true;
  return noise;
}

// Fade from bare wood to foliage without moving the trees between seasons.
// Red stores the branches, green is leaf cover and blue stores the sunlit tips.
function orchardRows() {
  const canvas = document.createElement("canvas");
  const width = (canvas.width = 3072),
    height = (canvas.height = 640);
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, width, height);
  const rand = THREE.MathUtils.seededRandom;
  rand(1029);
  ctx.lineCap = "round";
  ctx.globalCompositeOperation = "lighten";

  function tree(x, y, size) {
    function fork(a, b, angle, length, level) {
      const endX = a + Math.sin(angle) * length;
      const endY = b - Math.cos(angle) * length;
      ctx.beginPath();
      ctx.lineWidth = Math.max(0.74, length * (level === 3 ? 0.126 : 0.081));
      ctx.strokeStyle = "#ff0000";
      ctx.moveTo(a, b);
      ctx.quadraticCurveTo((a + endX) * 0.5 + length * (rand() - 0.5) * 0.29, (b + endY) * 0.5, endX, endY);
      ctx.stroke();
      if (level > 0) {
        const count = level === 3 ? 5 : 3;
        for (let i = 0; i < count; i++) {
          const t = i === 0 ? 1 : (level === 3 ? 0.78 : 0.46) + rand() * (level === 3 ? 0.22 : 0.54);
          const spread = i === 0 ? (rand() - 0.5) * 0.51 : (i % 2 ? 1 : -1) * (0.38 + rand() * 0.88);
          fork(
            a + (endX - a) * t,
            b + (endY - b) * t,
            angle * 0.68 + spread,
            length * (0.525 + rand() * 0.394),
            level - 1
          );
        }
      } else {
        for (let j = 0; j < 32; j++) {
          const u = rand() - 0.5,
            v = rand() - 0.5;
          const value = Math.floor(28 + 130 * rand() + u * 72 - v * 87);
          ctx.fillStyle = "rgb(0 255 " + value + ")";
          ctx.beginPath();
          ctx.arc(
            endX + u * length * 1.66,
            Math.min(y - 0.23 * size, endY + v * length * 1.44),
            Math.max(0.75, length * (0.06 + rand() * 0.21)),
            0,
            Math.PI * 2
          );
          ctx.fill();
        }
      }
    }
    fork(x, y, (rand() - 0.5) * 0.52, size * (0.35 + rand() * 0.09), 3);
  }
  for (const sign of [-1, 1]) {
    for (let row = 0; row < 2; row++) {
      for (let i = 0; i < 12; i++) {
        const t = i / 11;
        const u = (0.095 + 0.44 * t * t + row * 0.047 + rand() * 0.024) * sign;
        const x = width * (0.5 + u);
        const y = 382 + row * 91 + t * t * 109 - sign * 17 * t;
        tree(x, y, (63 + row * 24 + t * t * 244) * (0.83 + rand() * 0.32));
      }
    }
  }
  return new THREE.CanvasTexture(canvas);
}

export function valley(uniforms, tree) {
  const scene = new THREE.Scene();
  const shader = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, ridges: { value: mountains() }, rows: { value: orchardRows() }, tree: { value: tree } },
    vertexShader: `
      varying vec2 screen;
      void main(){
        screen = uv;
        gl_Position = vec4(position.xy,0.,1.);
      }
    `,
    fragmentShader: `
      varying vec2 screen;
      uniform sampler2D tree, noiseMap, ridges, rows;
      uniform float time, aspect, baseline, span, horizon;
      uniform vec4 season;
      float noise(vec2 p) { return texture2D(noiseMap,p).r; }
      vec3 palette(vec3 spring,vec3 summer,vec3 autumn,vec3 winter) {
        return spring*season.x + summer*season.y + autumn*season.z + winter*season.w;
      }
      void main(){
        vec2 uv = screen;
        vec2 sun = vec2(.808, .707);
        if(aspect < 1.54) sun = vec2(.847,.764);
        if(aspect < .94) sun = vec2(.77,.814);
        vec2 skyUV = uv;
        vec2 toSun = (skyUV - sun)*vec2(aspect,1.);
        float dist = length(toSun);
        vec3 high = palette(vec3(.465,.684,.807),vec3(.17,.39,.54),vec3(.857,.51,.37),vec3(.366,.52,.69));
        vec3 low = palette(vec3(1.,.894,.738),vec3(.926,.902,.651),vec3(1.,.797,.493),vec3(.89,.94,.97));
        vec3 ink = palette(vec3(.19,.298,.304),vec3(.012,.17,.194),vec3(.284,.196,.15),vec3(.113,.192,.30));
        vec3 sky = mix(low,high,smoothstep(horizon+.03,1.17,skyUV.y));
        vec2 cloud = skyUV*vec2(aspect*.012,.078)+vec2(time*.00019,0.);
        float mist = noise(cloud)+noise(2.2*cloud)*.6+noise(cloud*5.)*.25+noise(cloud*11.)*.12;
        sky += vec3(.135,.14,.14)*(mist-.78);
        float radius = min(.048,.081*aspect);
        vec3 glow = mix(vec3(1.,.61,.28),vec3(.52,.71,.98),season.w);
        sky += glow*(.29*exp(-dist*6.)+.097*exp(-abs(dist-radius)*37.));
        sky = mix(sky,vec3(1.08,1.059,.965)+vec3(0.,0.,.115)*season.w,1.-smoothstep(radius-.0013,radius+.0013,dist));
        vec2 hills = vec2(skyUV.x,clamp((skyUV.y-horizon)/min(.48,.32+.13*aspect),.001,.999));
        float mountains = texture2D(ridges,hills).x;
        mountains *= smoothstep(.0,.072,skyUV.y-horizon);
        sky = mix(sky,ink,mountains*(1.09-.24*exp(-dist*5.)));
        vec3 color = sky;
        float sunlit = exp(-1.95*dist);
        float hillside = horizon + .026 + .012*sin(uv.x*6.4-1.8) + .007*sin(uv.x*10.1);
        vec3 grass = palette(vec3(.54,.654,.235),vec3(.332,.48,.124),vec3(.72,.498,.18),vec3(.794,.856,.9));
        if(uv.y < hillside){
          float k = clamp((hillside-uv.y)*5.,0.,1.);
          float stripes = noise(uv*vec2(.14,.63))*.045 + noise(uv*vec2(.031,.133))*.107;
          color = mix(grass*1.08+stripes,grass*.65+stripes,k);
          color = mix(color,sky,.43*(1.-k));
        }
        float scale = clamp(aspect,1.05,1.9);
        vec2 orchard = vec2(.5+(uv.x-.5)*min(1.,aspect/.92),.425+(uv.y-horizon)/(.211*scale));
        if(orchard.y>0. && orchard.y<1.) {
          vec3 mask = texture2D(rows,orchard,1.45).rgb * (1.-smoothstep(.86,1.,orchard.y));
          float light = mask.b;
          vec3 base = palette(vec3(.28,.348,.155),vec3(.14,.229,.085),vec3(.494,.264,.061),vec3(.43,.436,.491));
          vec3 tip = palette(vec3(.94,.852,.726),vec3(.428,.57,.186),vec3(.91,.6,.218),vec3(.76,.806,.87));
          vec3 orchardColor = mix(base,tip,light*light);
          float haze = clamp(.32+sunlit*.49-.33*abs(uv.x-.5),.11,.79);
          color = mix(color,mix(ink,low,haze),mask.r*.74);
          color = mix(color,mix(orchardColor,low,haze),mask.g*(1.-season.w*.97));
        }
        color += glow*.135*sunlit;
        // Focus on the near tree. Soften seed heads in front and the distant grass edge.
        float fore = smoothstep(.016,.21,baseline-uv.y);
        float ground = max(0.,(uv.y-baseline)*span);
        float farBlur = smoothstep(.51,1.56,ground)*(1.-smoothstep(1.57,2.1,ground));
        farBlur *= smoothstep(3.34,4.06,abs(uv.x-.5)*aspect*span);
        float focus = max(3.05*fore,1.21*farBlur);
        vec4 plant = textureLod(tree,uv,focus);
        color = color*(1.-plant.a)+plant.rgb;
        color *= 1. - .19*dot(uv-.5,uv-.5);
        color = mix(color,vec3(.018,.032,.052),(.77+.14*season.w)*(1.-smoothstep(.057,.213,uv.y)));
        color += (noise(gl_FragCoord.xy/256.)-.5)*.028;
        gl_FragColor = vec4(color,1.);
      }
    `,
  });
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), shader));
  return scene;
}
