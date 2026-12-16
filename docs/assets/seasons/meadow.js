import * as THREE from "three";

import { sunlightGLSL } from "./sunlight.js";

const light =
  sunlightGLSL +
  `
  uniform vec4 season;
  uniform float time, gust;
  uniform sampler2D noiseMap;
  float noise(vec2 p) { return texture2D(noiseMap,p).r; }
  vec3 field(vec2 p){
    float cloud = noise(p*.0029)*.47 + noise(p*.0061)*.28 + noise(p*.022)*.19 + noise(p*.094)*.12;
    float shade = 1.-directLight(vec3(p.x,.018,p.y),3.4);
    float leaf = noise(p*.036+vec2(sin(time*.73)*.002,0.));
    shade *= .68+.29*leaf;
    float d = length(p);
    float shadow = shade*(1.-season.w*.38);
    float gold = smoothstep(.1,.85,cloud);
    vec3 grass = season.x*mix(vec3(.135,.259,.118),vec3(.65,.697,.291),gold)
       + season.y*mix(vec3(.051,.166,.129),vec3(.452,.562,.164),gold)
       + season.z*mix(vec3(.218,.175,.094),vec3(.745,.563,.236),gold);
    vec3 soil = vec3(.28,.171,.101)*(.45+cloud);
    vec3 snow = vec3(.67,.756,.839)+vec3(.259,.218,.136)*cloud;
    grass = mix(soil,grass/max(.001,1.-season.w),smoothstep(.59,1.17,d + .64*(leaf-.5)));
    vec3 color = mix(grass,snow,smoothstep(.33,.95,season.w));
    color *= 1.-shadow*mix(vec3(.69,.625,.373),vec3(.37,.25,.128),season.w);
    color *= 1.-.56*exp(-d*d*3.);
    return color;
  }
`;

export function meadow(scene, uniforms) {
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(90, 72),
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
      varying vec2 world;
      void main() {
        vec4 pos = modelMatrix * vec4(position,1.);
        world = pos.xz;
        gl_Position = projectionMatrix * viewMatrix * pos;
      }
    `,
      fragmentShader:
        light +
        `
      varying vec2 world;
      void main() {
        float fleck = noise(world*.152)*.17;
        vec3 color = field(world)*(.863+fleck*(1.-season.w)+season.w*.126);
        color += vec3(.34,.285,.16)*(1.-smoothstep(-7.,-2.,world.y))*(1.-season.w);
        float a = smoothstep(-8.15,-3.6,world.y);
        gl_FragColor = vec4(color,a);
      }
    `,
      transparent: true,
      depthWrite: false,
    })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.z = 27.8;
  ground.renderOrder = -2;
  scene.add(ground);

  const rand = THREE.MathUtils.seededRandom;
  rand(815);
  const blades = [];
  const flowers = [];
  // Uneven swaths of grass leave a patch of open soil around the root collar.
  for (let i = 0; i < 17500; i++) {
    const foreground = i > 12000;
    const x = (rand() - 0.5) * (foreground ? 13 : 24),
      z = foreground ? 10 + rand() * 43 : rand() * 19 - 7.7;
    if (Math.hypot(x, z) < 0.52 + 0.5 * rand()) continue;
    const height =
      (foreground ? 1.65 : 1) * (0.28 + 0.72 * rand()) * (0.74 + 0.26 * Math.sin(x * 2 + z) * Math.cos(z * 2.8));
    for (let j = 0; j < 5; j++) {
      const px = x + rand() * 0.176,
        pz = z + rand() * 0.18;
      blades.push(px, pz, rand(), 0.036 + height * (0.041 + 0.264 * rand()));
    }
    if (rand() < 0.053 && z > -6 && Math.cos(x * 3 + z) * Math.sin(z * 3.4) > 0.05) {
      const hue = rand();
      for (let j = 0; j < 4; j++)
        flowers.push(x + rand() * 0.44, z + rand() * 0.4, hue, 0.108 + height * (0.085 + rand() * 0.19));
    }
  }

  function scatter(items, bloom) {
    const geo = new THREE.InstancedBufferGeometry();
    geo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(
        bloom ? [-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0] : [-1, 0, 0, 1, 0, 0, 0, 1, 0],
        3
      )
    );
    geo.setIndex(bloom ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]);
    geo.setAttribute("plant", new THREE.InstancedBufferAttribute(new Float32Array(items), 4));
    geo.instanceCount = items.length / 4;
    const material = new THREE.ShaderMaterial({
      uniforms,
      defines: bloom ? { BLOOM: 1 } : {},
      vertexShader:
        light +
        `
        attribute vec4 plant;
        varying vec2 local;
        varying vec3 color;
        void main(){
          vec2 p = plant.xy;
          float seed = plant.z;
          float h = plant.w;
          float wave = sin(time*1.84 + p.x*1.55+p.y*.78)*.18 + .04 + gust*.63;
          float scale = smoothstep(-7.45,-3.62,p.y);
          vec3 pos = vec3(p.x,0.,p.y);
          local = position.xy;
          vec3 grass = field(p);
          #ifdef BLOOM
            float growth = season.x + season.y*.52;
            float size = (.016+.038*seed)*growth*scale;
            pos.y = h*growth;
            pos.x += wave*pos.y;
            pos.xy += position.xy*size*vec2(1.,.52+.43*sin(44.*h));
            color = mix(vec3(1.,.744,.125),vec3(1.,.981,.825),step(.51,seed));
            color *= .61+.81*grass.g;
          #else
            float y = position.y;
            float height = h * scale * (1.-.38*season.z)*(1.-season.w);
            pos.y = height*y;
            pos.x += position.x*(.013+.012*seed) + height*y*(1.22*seed-.61+wave);
            color = grass*(.55+.52*y+.43*fract(29.*seed));
            color += vec3(.091,.06,.015)*seed*y;
            color = mix(color,vec3(.89,.771,.455),.52*(1.-scale));
            color = mix(color,vec3(.811,.86,.914),smoothstep(.46,.93,season.w)*.83);
          #endif
          gl_Position = projectionMatrix*viewMatrix*vec4(pos,1.);
        }
      `,
      fragmentShader: `
        varying vec2 local;
        varying vec3 color;
        void main(){
          vec3 tint=color;
          #ifdef BLOOM
            float d=length(local);
            if(d>.78+.19*cos(6.*atan(local.y,local.x))) discard;
            tint=mix(vec3(.99,.58,.058),color,smoothstep(.22,.35,d));
          #endif
          gl_FragColor=vec4(tint,1.);
        }
      `,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, material);
    mesh.frustumCulled = false;
    scene.add(mesh);
  }
  scatter(blades, false);
  scatter(flowers, true);
}
