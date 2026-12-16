import * as THREE from "three";
import { sunlightGLSL } from "./sunlight.js";
import { GLTFLoader } from "../vendor/three-0.184.0/GLTFLoader.min.js";

const TAU = Math.PI * 2;
const point = (x, y, z) => new THREE.Vector3(x, y, z);
const treePath = "./assets/seasons/apple-tree.glb";
const loader = new GLTFLoader();

export async function loadTree() {
  const { scene } = await loader.loadAsync(treePath);
  const parts = {};
  for (const name of ["Heartwood", "Boughs", "Fieldstones", "Bloom", "Leaf", "Apple", "Stalk"]) {
    const mesh = scene.getObjectByName(name);
    if (!mesh?.isMesh) throw new Error("Missing Blender mesh: " + name);
    parts[name] = mesh.geometry;
    mesh.material.dispose();
  }
  const { spurs, bearing } = scene.getObjectByName("Boughs").userData;
  if (!spurs?.length || spurs.length % 7 || !bearing?.length) throw new Error("Missing fruiting spurs");
  return { ...parts, spurs, bearing: new Set(bearing) };
}

// Branches, blossom sites and fruit pedicels bend in the same local coordinates.
const wind = `
  uniform float time, gust;
  uniform vec4 season;
  vec3 bend(vec3 p) {
    float reach = smoothstep(.5, 3.2, length(p.xz)) * smoothstep(1.2, 2., p.y);
    float sway = sin(time * 1.7 + p.x + p.y * 1.8) * .018 + gust * (.16 + .06 * sin(time * 9. + p.z));
    p.x += sway * (max(p.y - 1.8, 0.) * .35 + reach);
    p.y += reach * (sway * .38 - season.z * .23 - season.y * .08);
    return p;
  }
`;

const woodVertex =
  wind +
  `
  varying vec3 n, pos, world;
  varying float slope;
  uniform float snowDepth;
  void main() {
    n = normalMatrix * normal;
    pos = position;
    slope = normal.y;
    float cap = smoothstep(.21,.77,normal.y) * season.w * smoothstep(.9,1.5,position.y);
    vec3 p = bend(position) + normal * (snowDepth * cap);
    world = (modelMatrix*vec4(p,1.)).xyz;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
  }
`;
const woodFragment =
  sunlightGLSL +
  `
  varying vec3 n, pos, world;
  varying float slope;
  uniform sampler2D noiseMap;
  uniform vec4 season;
  void main() {
    if(pos.y<-.01) discard;
    vec3 tex = pos*vec3(.21,.05,.21);
    vec2 uv = vec2(tex.x+tex.z*.61,tex.y+tex.z*.028);
    float split = texture2D(noiseMap,uv*.364).r;
    float bark = texture2D(noiseMap,uv*1.06 + .009*split).r;
    float rough = texture2D(noiseMap,uv*3.7+tex.z*.074).r;
    vec3 N = normalize(n);
    float key = dot(N,vec3(.84,.49,.21));
    float shade = .405+.43*key;
    shade += (bark-.5)*.34 + (rough-.5)*.21 + (split-.5)*.28;
    vec3 color = mix(vec3(.089,.053,.047),vec3(.474,.34,.254),shade);
    float flake = texture2D(noiseMap,pos.xy*.053+pos.z*.049).r;
    float patches = texture2D(noiseMap,pos.xy*.019+pos.z*.017).r;
    float lichen = smoothstep(.59,.81,.36*flake+.14*bark+.213*rough+.29*patches);
    float moss = (1.-smoothstep(.24,1.28,pos.y))*smoothstep(.27,.79,patches*.45+flake*.55+slope*.176);
    color = mix(color,vec3(.48,.50,.399)*(.51+.61*shade),lichen*.84);
    color = mix(color,vec3(.29,.343,.096)*(.38+shade+rough*.28),moss);
    color *= .59+.41*smoothstep(.0,1.37,pos.y);
    color += vec3(.283,.158,.075) * pow(max(N.x,0.),5.);
    #ifdef STONE
      color = mix(vec3(.164,.162,.151),vec3(.574,.546,.463),shade*.88+.21*rough);
      color *= .44+.56*smoothstep(0.,.12,pos.y);
      color = mix(color,vec3(.29,.303,.096)*(.4+shade),moss*.65);
    #endif
    float snow = smoothstep(.32,.67,slope + .28*(bark-.5) + season.w*2.26 - 2.26);
    snow = max(snow,smoothstep(.45,.91,season.w)*smoothstep(.0,.13,.145-pos.y)*.91);
    float light = directLight(world,1.32);
    color *= mix(vec3(.79,.84,.89),vec3(1.23,1.15,1.04),light);
    gl_FragColor = vec4(mix(color,vec3(.683,.794,.896)+.14*shade+.08*light,snow),1.);
  }
`;

export function growTree(root, uniforms, model, cast) {
  for (const [geometry, thickness] of [
    [model.Heartwood, 0.027],
    [model.Boughs, 0.009],
    [model.Fieldstones, 0.016],
  ]) {
    const bark = new THREE.ShaderMaterial({
      defines: geometry === model.Fieldstones ? { STONE: 1 } : {},
      uniforms: { ...uniforms, snowDepth: { value: thickness } },
      vertexShader: woodVertex,
      fragmentShader: woodFragment,
      side: THREE.DoubleSide,
    });
    const timber = new THREE.Mesh(geometry, bark);
    root.add(timber);
    cast(timber);
  }
  let seed = 1259;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const buds = [],
    leaves = [],
    fruit = [];
  const { spurs, bearing } = model;
  const sites = [];
  // Blender stores Y-up position, growth direction and vigour in units of 1/10000.
  for (let i = 0; i < spurs.length; i += 7) {
    sites.push({
      p: new THREE.Vector3().fromArray(spurs, i).multiplyScalar(0.0001),
      axis: new THREE.Vector3().fromArray(spurs, i + 3).normalize(),
      vigor: spurs[i + 6] * 0.0001,
    });
  }

  // Project the canopy toward the sun to distinguish sheltered and sunlit spurs.
  const cell = (p) => Math.floor((p.x - 0.56 * p.y) * 2 + 18) + 32 * Math.floor((p.z + 0.29 * p.y) * 2 + 12);
  const top = new Float32Array(1024);
  for (const { p } of sites) top[cell(p)] = Math.max(top[cell(p)], p.y);
  const exposure = (p) => {
    const k = cell(p);
    const depth = (i) => Math.min(1, Math.max(0, top[i] - p.y) * 0.81);
    return 1 - depth(k) * 0.43 - 0.069 * (depth(k - 1) + depth(k + 1) + depth(k - 32) + depth(k + 32));
  };
  sites.forEach(({ p: site, axis, vigor }, index) => {
    const light = Math.min(
      1,
      0.13 + 0.54 * exposure(site) + site.y * 0.045 + Math.hypot(site.x, site.z) * 0.069 + 0.245 * (random() - 0.5)
    );
    const phase = random() * TAU;
    for (let i = 0; i < 5; i++) {
      const a = phase + i * 2.4;
      const dir = point(Math.cos(a), (random() - 0.5) * 1.12 + 0.18, Math.sin(a))
        .addScaledVector(axis, 0.57)
        .normalize();
      leaves.push({ p: site, dir, light, seed: random(), vigor });
    }
    if (bearing.has(index)) fruit.push(site);
    else if (random() < 0.23) return;
    const opening = random();
    const count = 3 + Math.floor(random() * 3);
    for (let k = 0; k < count; k++) {
      const a = phase + (k * TAU) / (count - 1);
      const b = k ? 0.098 : 0;
      const p = site
        .clone()
        .addScaledVector(axis, 0.044)
        .add(point(b * Math.cos(a), 0.055 + (random() - 0.5) * 0.075, b * Math.sin(a)));
      buds.push({ p, site, light, seed: k === 0 ? opening * 0.37 : opening * 0.5 + random() * 0.5, vigor });
    }
  });
  addFlowerStems(root, uniforms, buds);
  const foliage = addFoliage(root, uniforms, buds, leaves, random, model);
  cast(foliage[0]);
  return { buds, foliage, apples: addApples(root, uniforms, fruit, random, exposure, model, cast) };
}

// Carry each bloom back to its spur. Use the same bending and petal-fall phase.
function addFlowerStems(root, uniforms, buds) {
  const geometry = new THREE.BufferGeometry();
  const positions = [],
    phases = [];
  for (const { site, p, seed } of buds) {
    positions.push(...site.toArray(), ...p.toArray());
    phases.push(seed, seed);
  }
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute("phase", new THREE.Float32BufferAttribute(phases, 1));
  root.add(
    new THREE.LineSegments(
      geometry,
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader:
          wind +
          `
      attribute float phase;
      void main(){
        bool bloom = season.x+season.y>.21+phase*.46 && season.y<.28+phase*.52;
        gl_Position = bloom ? projectionMatrix*modelViewMatrix*vec4(bend(position),1.) : vec4(2.,2.,2.,1.);
      }
    `,
        fragmentShader: `
      void main(){ gl_FragColor = vec4(.365,.389,.124,1.); }
    `,
      })
    )
  );
}

function addFoliage(root, uniforms, buds, leaves, random, model) {
  const foliage = [];
  for (const flower of [false, true]) {
    const sites = flower ? buds : leaves;
    const geometry = flower ? model.Bloom : model.Leaf;
    const data = [];
    const mesh = new THREE.InstancedMesh(
      geometry,
      new THREE.ShaderMaterial({
        uniforms,
        defines: flower ? { BLOOM: 1 } : {},
        side: THREE.DoubleSide,
        vertexShader:
          wind +
          `
        attribute vec3 variety;
        varying vec2 vUv;
        varying vec3 tint, world;
        void main() {
          vUv = vec2(uv.x,1.-uv.y);
          float seed = variety.y;
          vec3 face = normalize(normalMatrix*mat3(instanceMatrix)*normal);
          float light = clamp(variety.x*.743 + face.y*.174 + .211*face.x + .131*variety.z,0.,1.);
          float sun = smoothstep(-2.5,2.6,(modelViewMatrix*instanceMatrix[3]).x);
          float breeze = sin(2.1*time + seed*44. + instanceMatrix[3].x);
          vec3 q = position;
          #ifdef BLOOM
            // Open the last buds before petal fall as spring gives way to summer.
            float open = smoothstep(.18+seed*.9,.56+seed*.97,season.x+1.96*season.y);
            float shed = smoothstep(.086+seed*.436,.29+seed*.52,season.y);
            float size = (1.-shed)*smoothstep(.1+seed*.46,.43+seed*.45,season.x+season.y) * (.42+.58*open);
            q.z += dot(q.xy,q.xy) * (2.21 * (1.-open));
            q.xy *= .54+.46*open;
            tint = mix(vec3(.926,.336,.44),vec3(1.06,1.02,1.),open);
            tint *= .551+.49*light+.116*sun;
          #else
            float coverage = 1. - season.w - .43*season.x - .055*season.z;
            float size = smoothstep(seed * .69,seed * .69 + .31,coverage);
            float fall = 0.;
            if(season.z>0. && season.w>0.) {
              // Let individual leaves turn and drift free at different times.
              float autumn = season.w/(season.w+season.z);
              float start = .135+seed*.53;
              float loose = step(.91,fract(variety.z*52.));
              float strength = smoothstep(.02,.99,season.z+season.w);
              fall = clamp((autumn-start)/.3,0.,1.)*loose*strength;
              float attached = 1.-smoothstep(start,start+.12+.18*loose,autumn);
              size = mix(size, attached*smoothstep(seed*.69,seed*.69+.31,.945),strength);
            }
            size *= 1. - .06*season.z - .26*season.x;
            float vein = (position.x+.5)*.086;
            vec3 green = mix(vec3(.058,.181,.131),vec3(.481,.625,.174),light*light);
            vec3 amber = mix(vec3(.265,.144,.071),vec3(1.26,.913,.242),clamp(.72*light+.6*variety.z-.32,0.,1.));
            float age = season.z / max(.001,season.y+season.z) + season.w*1.19;
            float yellow = smoothstep(.354 + variety.z*.71,.931+variety.z*.73,age);
            green = mix(green,green*vec3(1.11,.936,.826),season.z);
            tint = mix(green,amber,yellow);
            tint += vec3(.121,.094,.014)*season.x;
            tint *= .768+.24*light+vein+.092*q.y;
            tint += vec3(.136,.105,.028)*sun*light*light;
          #endif
          q.x += (breeze*.08 + gust*.4)*q.y;
          q.z += breeze*.12*q.y;
          vec3 p = bend(instanceMatrix[3].xyz) + mat3(instanceMatrix)*q*size;
          #ifndef BLOOM
            p.y *= 1.-fall*fall;
            p.x += fall*(.89+.4*sin(13.*fall + seed*31.));
            p.z += fall*.45*cos(11.*fall+seed*14.);
          #endif
          world=(modelMatrix*vec4(p,1.)).xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.);
        }
      `,
        fragmentShader:
          sunlightGLSL +
          `
        varying vec2 vUv;
        varying vec3 tint, world;
      void main(){
        float rib=abs(vUv.x-.5)*2.;
        float u=vUv.y;
        float light = directLight(world,1.65);
        vec3 color=tint;
        #ifdef BLOOM
          color *= mix(vec3(.767,.739,.756),vec3(1.04,.99,.962),light);
          if(vUv.x>1.1) color = mix(vec3(1.,.89,.543),vec3(.98,.55,.079),u);
          else {
            color *= mix(vec3(1.,.728,.484),vec3(1.,.991,.947),smoothstep(.03,.44,u));
            color *= 1.-.094*pow(rib,3.)+.028*cos(19.*rib);
          }
        #else
          float central = 1.-smoothstep(.014,.047,rib);
          float side = abs(fract((u-.205*rib)*9.)-.5);
          float vein = 1.-smoothstep(.012,.098,side);
          color *= .916+.088*u+.069*vein*(1.-rib);
          color += vec3(.11,.105,.034)*central;
          color *= mix(vec3(.608,.641,.684),vec3(1.062,.98,.845),light);
        #endif
        gl_FragColor=vec4(color,1.);
      }
      `,
      }),
      sites.length
    );
    const item = new THREE.Object3D();
    sites.forEach(({ p, light, seed, dir, vigor }, i) => {
      item.position.copy(p);
      if (flower) {
        item.rotation.set(-0.52 + 1.36 * (random() - 0.5), TAU * random(), TAU * random(), "YXZ");
      } else {
        // Most blades present the broad side toward the sky.
        const side = dir.clone().cross(THREE.Object3D.DEFAULT_UP).normalize();
        item.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(side, dir, side.clone().cross(dir)));
        item.rotateY((random() - 0.5) * 2.32);
      }
      item.scale.setScalar(vigor * (flower ? 0.112 + 0.076 * random() : 0.207 + 0.137 * random()));
      item.updateMatrix();
      mesh.setMatrixAt(i, item.matrix);
      data.push(light, seed, random());
    });
    geometry.setAttribute("variety", new THREE.InstancedBufferAttribute(new Float32Array(data), 3));
    root.add(mesh);
    foliage.push(mesh);
  }
  return foliage;
}

// The stem pivots at the original flower. Fruit colour and weight follow ripening.
function addApples(root, uniforms, sites, random, exposure, model, cast) {
  const skin = model.Apple;
  const stalk = model.Stalk;
  const lightAtSpur = { value: new THREE.Vector2() };
  const material = new THREE.ShaderMaterial({
    uniforms: { ...uniforms, lightAtSpur },
    vertexShader: `
      varying vec3 n;
      varying vec3 fruitWorld;
      varying vec2 vUv;
      void main() {
        n = normalMatrix * normal;
        vUv = vec2(uv.x,1.-uv.y);
        vec3 p = position;
        fruitWorld = (modelMatrix * vec4(p,1.)).xyz;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
      }
    `,
    fragmentShader:
      sunlightGLSL +
      `
      uniform vec4 season;
      uniform sampler2D noiseMap;
      varying vec3 n;
      varying vec3 fruitWorld;
      varying vec2 vUv;
      uniform vec2 lightAtSpur;
      void main() {
        if (fruitWorld.y < 0.) discard;
        vec3 N = normalize(n);
        float light = .5 + dot(N, normalize(vec3(.85,.95,.6))) * .5;
        float exposure = lightAtSpur.x;
        float seed = lightAtSpur.y;
        vec2 peel = vUv + vec2(seed,.3*seed);
        float stripe = texture2D(noiseMap,peel*vec2(.54,.054)).r;
        stripe += .63*texture2D(noiseMap,peel*vec2(.115,.025)).r;
        float fleck = smoothstep(.827,.952,texture2D(noiseMap,peel*vec2(.38,.173)).r);
        float ripeness = season.z / max(.001,season.y + season.z);
        float flush = .119*stripe + .134*N.x + .16*vUv.y + .091 + .12*exposure + .086*seed;
        float blush = smoothstep(.09,.49,flush);
        vec3 yellow = vec3(.978,.677,.229);
        vec3 red = mix(yellow,vec3(.89+.106*seed,.071,.092),blush);
        vec3 green = mix(vec3(.32,.53,.115),vec3(.79,.87,.257),light);
        vec3 color = mix(green,red,smoothstep(.11+seed*.22,.79+seed*.27,ripeness));
        color *= vec3(.31,.215,.244)+.713*light + .071*stripe;
        color += vec3(.41,.3,.183)*fleck;
        color += vec3(1.,.92,.84)*pow(max(dot(N,normalize(vec3(.48,.47,.77))),0.),26.)*.44;
        color += vec3(.19,.096,.047)*pow(1.-abs(N.z),3.);
        color *= (.8+.303*exposure)*(.846+.244*directLight(fruitWorld,1.8));
        gl_FragColor = vec4(color,1.);
      }
    `,
  });
  const stem = new THREE.MeshBasicMaterial({ color: "#4e2916" });
  const apples = sites.map((site, index) => {
    const apple = new THREE.Mesh(skin, material);
    apple.add(new THREE.Mesh(stalk, stem));
    root.add(apple);
    cast(apple);
    const tilt = Math.sin(index * 42) * 0.19;
    apple.rotation.z = tilt;
    const sun = exposure(site);
    apple.onBeforeRender = (renderer, scene, camera, geometry, active) => {
      if (active !== material) return;
      lightAtSpur.value.set(sun, (index * 0.618) % 1);
      material.uniformsNeedUpdate = true;
    };
    return { apple, site, tilt, harvest: (index * 0.732) % 1, radius: 0.102 + random() * 0.047, fall: null };
  });
  const hit = new THREE.Raycaster();
  function target(pointer, camera, tolerance = 0) {
    if (uniforms.season.value.z < 0.5) return;
    const ripe = apples.filter((f) => f.apple.visible && !f.fall);
    if (!pointer) return ripe[0];
    hit.setFromCamera(pointer, camera);
    const [result] = hit.intersectObjects(
      ripe.map((f) => f.apple),
      false
    );
    if (result) return ripe.find((f) => f.apple === result.object);
    // Small fruit can be smaller than a fingertip on narrow screens.
    if (!tolerance) return;
    let closest;
    const center = new THREE.Vector3();
    for (const fruit of ripe) {
      fruit.apple.localToWorld(center.set(0, -1.52, 0));
      const d = hit.ray.distanceToPoint(center);
      if (d < tolerance) {
        closest = fruit;
        tolerance = d;
      }
    }
    return closest;
  }

  const shade = new THREE.PlaneGeometry(2, 2);
  const contactShadow = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 corner;
      void main(){
        corner = position.xy;
        gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.);
      }
    `,
    fragmentShader: `
      varying vec2 corner;
      void main(){
        gl_FragColor = vec4(.063,.031,.024,.72*(1.-smoothstep(.1,1.,length(corner))));
      }
    `,
  });
  function drop(f) {
    const { apple } = f;
    root.parent.attach(apple);
    const origin = apple.localToWorld(point(0, -1.52, 0));
    const size = apple.scale.x;
    const drift = point(origin.x, 0, origin.z)
      .normalize()
      .multiplyScalar(0.13 + random() * 0.24);
    const axis = point(drift.z, 0, -drift.x).normalize();
    const contact = Math.sqrt((origin.y - 0.84 * size) / 7.8);
    const shadow = new THREE.Mesh(shade, contactShadow);
    shadow.rotation.x = -Math.PI / 2;
    shadow.renderOrder = -1;
    root.parent.add(shadow);
    f.fall = { origin, drift, axis, contact, age: 0, size, orientation: apple.quaternion.clone(), shadow };
  }

  const pivot = new THREE.Vector3();
  function falling(f, dt, impact) {
    const { apple, fall } = f;
    const { origin, drift, axis, contact, size, shadow } = fall;
    fall.age += dt;
    const t = fall.age - contact;
    const radius = size * THREE.MathUtils.smoothstep(uniforms.season.value.z, 0.05, 0.65);
    apple.scale.setScalar(radius);
    apple.position.copy(origin).addScaledVector(drift, Math.min(1, fall.age / contact));
    if (t < 0) {
      apple.position.y -= 7.8 * fall.age ** 2;
    } else {
      if (!fall.landed) {
        impact();
        fall.landed = true;
      }
      // Roll about the centre of the apple, even though it hangs from its stem.
      const roll = 1 - Math.exp(-t * 4.8);
      const tilt = roll * 1.26;
      const bounce = Math.max(0, t * (2.18 - 8.8 * t)) + Math.max(0, (t - 0.25) * (0.74 - 8.8 * (t - 0.25)));
      apple.position.addScaledVector(drift, (tilt * size) / drift.length());
      apple.position.y = radius * (0.84 + 0.14 * roll) + bounce;
      apple.quaternion.setFromAxisAngle(axis, tilt).multiply(fall.orientation);
    }
    const contactSize = radius * 2.1 * Math.exp(-Math.max(0, apple.position.y - radius) * 2.7);
    shadow.visible = contactSize > 0.02;
    shadow.scale.set(contactSize, contactSize * 1.62, 1);
    shadow.position.set(apple.position.x - radius * 0.44, 0.005, apple.position.z);
    apple.position.add(pivot.set(0, 1.52 * radius, 0).applyQuaternion(apple.quaternion));
  }

  return {
    target,
    pick(pointer, camera, tolerance) {
      const f = target(pointer, camera, tolerance);
      if (f) drop(f);
      return Boolean(f);
    },
    update(dt, impact) {
      const { value: s } = uniforms.season;
      const t = uniforms.time.value;
      for (const f of apples) {
        const { apple, site, radius } = f;
        if (f.fall && s.z < 0.05) {
          f.fall.shadow.removeFromParent();
          root.add(apple);
          apple.rotation.set(0, 0, f.tilt);
          f.fall = null;
        }
        if (f.fall) {
          falling(f, dt, impact);
          continue;
        }
        // Fruit sets in early summer and is picked in stages before the first snow.
        const { harvest } = f;
        const ripe = s.z / Math.max(0.001, s.y + s.z);
        const crop = 1 - THREE.MathUtils.smoothstep(s.w, 0.062 + harvest * 0.42, 0.188 + harvest * 0.42);
        const fruitSet = THREE.MathUtils.smoothstep(s.y + s.z, 0.16, 0.84);
        const scale = radius * (0.57 + 0.43 * ripe) * fruitSet * crop;
        apple.visible = scale > 0.02;
        if (!apple.visible) continue;
        apple.scale.setScalar(scale);
        const reach = THREE.MathUtils.smoothstep(Math.hypot(site.x, site.z), 0.5, 3.2);
        const sway =
          Math.sin(t * 1.7 + site.x + site.y * 1.8) * 0.018 +
          uniforms.gust.value * (0.16 + 0.06 * Math.sin(t * 9 + site.z));
        apple.position.copy(site);
        apple.position.x += sway * (Math.max(0, site.y - 1.8) * 0.35 + reach);
        apple.position.y += reach * (sway * 0.38 - s.z * 0.23 - s.y * 0.08);
        apple.rotation.x = 0.09 * Math.sin(site.x + t * 2) + sway * 1.9;
      }
    },
  };
}
