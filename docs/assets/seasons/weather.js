import * as THREE from "three";

// A particle leaves its own spur. Keep it in world space once released, even as the view turns.
export function weather(scene, root, sites, uniforms) {
  const types = [
    { amount: 104, size: 0.61, color: [1, 0.79, 0.81] },
    { amount: 45, size: 2.15, color: [1, 0.99, 0.32] },
    { amount: 34, size: 1.43, color: [1, 0.46, 0.045] },
    { amount: 340, size: 1.55, color: [1, 0.99, 1] },
  ];
  const count = types.reduce((n, t) => n + t.amount, 0);
  const geo = new THREE.PlaneGeometry(1, 1);
  const shape = new Float32Array(count * 4);
  const objects = [];
  const random = THREE.MathUtils.seededRandom;
  random(605);
  const mesh = new THREE.InstancedMesh(
    geo,
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      vertexShader: `
      attribute vec4 tint;
      varying vec2 v;
      varying vec4 color;
      void main(){
        color = tint;
        v = 2.*uv-1.;
        gl_Position = projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }
    `,
      fragmentShader: `
      varying vec2 v;
      varying vec4 color;
      void main(){
        float r = length(v);
        float a = 1.-smoothstep(.75,1.,r);
        if (color.b < .2) {
          // An autumn leaf, folded along the midrib.
          a = 1.-smoothstep(.78,.96,abs(v.x)+v.y*v.y);
          gl_FragColor = vec4(color.rgb * (.82+.18*step(0.,v.x)),a*color.a);
        } else if (color.g > .94) {
          // Diffuse haloes around fireflies and far snow.
          gl_FragColor = vec4(color.rgb, color.a*(exp(-5.*r*r)*.56 + .91*exp(-62.*r*r)));
        } else {
          a = 1.-smoothstep(.72,.95,r-.17*v.y);
          gl_FragColor = vec4(mix(color.rgb,vec3(1.,.94,.86),smoothstep(-.8,1.,v.y)),a*color.a);
        }
      }
    `,
    }),
    count
  );
  mesh.frustumCulled = false;
  const tint = new THREE.InstancedBufferAttribute(shape, 4).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute("tint", tint);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(mesh);
  const item = new THREE.Object3D();
  const W = uniforms.season.value;
  const visitFlowers = pollinators(root, sites);
  const width = () => uniforms.span.value * uniforms.aspect.value;

  function release(p, gust = 0) {
    p.age = 0;
    p.velocity = 0.15 + random() * 0.46 + gust * (1 + random() * 2);
    p.rotation = random() * 6;
    p.size = 0.055 + random() * 0.105;
    p.speed = 0.46 + random() * 0.54;
    p.position
      .copy(sites[Math.floor(random() * sites.length)].p)
      .applyAxisAngle(THREE.Object3D.DEFAULT_UP, root.rotation.y);
    if (p.type === 3 && !gust) {
      p.position.set(
        (random() - 0.5) * width() * 1.4,
        (1 - uniforms.baseline.value) * uniforms.span.value + 1,
        (random() - 0.5) * 9
      );
      p.size *= 0.26 + random() ** 3;
    }
    p.startY = p.position.y;
    p.gust = gust;
  }

  types.forEach(({ amount }, type) => {
    for (let i = 0; i < amount; i++) {
      const p = { type, i, position: new THREE.Vector3(), phase: random() * 62 };
      objects.push(p);
      release(p);
      p.age = (random() * p.startY) / p.speed;
      p.position.x += p.age * p.velocity;
    }
  });

  function blow(direction) {
    for (const p of objects) {
      if (p.i < 42 && W.getComponent(p.type) > 0.05) release(p, direction);
    }
  }

  function update(dt) {
    const time = uniforms.time.value;
    const gust = uniforms.gust.value;
    visitFlowers(time, W.x, gust);
    let active = 0;
    for (const p of objects) {
      let weight = W.getComponent(p.type);
      if (p.type === 3) weight = THREE.MathUtils.smoothstep(W.w, 0.42, 0.98);
      if (p.type === 0) weight *= 1 + 2.5 * W.y;
      if (weight <= 0) continue;
      p.age += dt;
      if (p.startY - p.age * p.speed < -1.7) release(p);
      const fall = p.startY - p.age * p.speed;
      const flutter = time * 1.7 + p.phase;
      p.position.x += dt * (p.velocity + gust * 0.73 + 0.24 * Math.sin(flutter));
      if (p.gust) p.velocity *= Math.exp(-dt * 0.51);

      const fly = p.type === 1;
      const { size, color } = types[p.type];
      const y = Math.max(0, fall) + THREE.MathUtils.clamp(fall, 0, 1) * 0.13 * Math.sin(flutter * 1.4);
      const height = fly ? y + 0.9 + 0.63 * Math.sin(flutter * 0.58) : y;
      item.position.set(p.position.x, height, p.position.z + 0.23 * Math.cos(flutter));
      item.rotation.set(
        fly ? 0 : 0.95 * Math.cos(flutter),
        0.83 * Math.sin(p.phase + time * 2),
        p.rotation + time * 0.86
      );
      if (!fly) item.rotation.x += THREE.MathUtils.smoothstep(-fall, 0, 0.15) * (Math.PI / 2 - item.rotation.x);
      const scale = p.size * size;
      item.scale.set(fly || p.type === 3 ? scale : scale * 0.73, scale, 1);
      item.updateMatrix();
      mesh.setMatrixAt(active, item.matrix);
      const fade = Math.min(1, p.age * 1.65) * THREE.MathUtils.clamp(fall + 1.64, 0, 1);
      const glow = fly ? 0.42 + 0.58 * Math.sin(flutter) ** 4 : 1;
      const shade = p.type === 2 ? 1 + 0.41 * Math.sin(p.phase) : 1;
      tint.setXYZW(active++, color[0], color[1] * shade, color[2], fade * weight * glow);
    }
    mesh.count = active;
    mesh.instanceMatrix.needsUpdate = true;
    tint.needsUpdate = true;
  }
  return { blow, update };
}

// Visit open flowers on the outside of the crown, pausing between short flights.
function pollinators(root, sites) {
  const blossoms = sites.filter(({ light, seed }) => light > 0.77 && seed < 0.31);
  const bees = Array.from({ length: 5 }, (_, i) => {
    const start = Math.floor((blossoms.length * (i + 0.32)) / 5);
    const route = [blossoms[start].p];
    for (let j = 0; j < 8; j++) {
      const options = blossoms.filter(({ p }) => {
        const d = p.distanceToSquared(route.at(-1));
        return d > 0.58 && d < 4.2 && p.z * route[0].z >= 0;
      });
      if (options.length) route.push(options[(j * 47 + 93 * i) % options.length].p);
    }
    return route;
  });
  const body = new THREE.InstancedMesh(
    new THREE.SphereGeometry(1, 10, 6),
    new THREE.MeshBasicMaterial(),
    bees.length * 5
  );
  const wings = new THREE.InstancedMesh(
    body.geometry,
    new THREE.MeshBasicMaterial({
      color: 0xfffbdd,
      transparent: true,
      opacity: 0.76,
      depthWrite: false,
    }),
    bees.length * 2
  );
  body.frustumCulled = wings.frustumCulled = false;
  root.add(body, wings);
  const part = new THREE.Object3D();
  const frame = new THREE.Object3D();
  const colors = [0xefa632, 0x38201b, 0xffba3c, 0x41221b, 0x281815].map((c) => new THREE.Color(c));
  const pieces = [
    [-0.029, 0.024, 0.018],
    [-0.02, 0.016, 0.02],
    [-0.009, 0.013, 0.019],
    [0.013, 0.021, 0.021],
    [0.034, 0.012, 0.013],
  ];
  bees.forEach((_, i) => colors.forEach((c, j) => body.setColorAt(i * 5 + j, c)));
  const direction = new THREE.Vector3();
  return (time, spring, gust) => {
    body.visible = wings.visible = spring > 0.44;
    if (!body.visible) return;
    bees.forEach((route, i) => {
      const phase = time / (3.28 + i * 0.23) + i * 0.83;
      const k = Math.floor(phase);
      const a = route[k % route.length],
        b = route[(k + 1) % route.length];
      const t = THREE.MathUtils.smoothstep(phase - k, 0.24, 0.96);
      const flight = Math.sin(t * Math.PI);
      frame.position.lerpVectors(a, b, t);
      frame.position.y += 0.049 + flight * (0.43 + 0.083 * Math.cos(time * 9 + i));
      frame.position.z += Math.sign(a.z) * (0.052 + flight * 0.41);
      frame.position.x += gust * 0.32 + flight * 0.13 * Math.sin(8 * time);
      direction.subVectors(b, a);
      frame.rotation.set(0, -Math.atan2(direction.z, direction.x), -0.52 + 0.64 * flight, "YXZ");
      frame.scale.setScalar(THREE.MathUtils.smoothstep(spring, 0.44, 0.74));
      frame.updateMatrix();
      part.rotation.set(0, 0, 0);
      pieces.forEach(([x, w, h], j) => {
        part.position.set(x, 0, 0);
        part.scale.set(w, h, h);
        part.updateMatrix();
        body.setMatrixAt(i * 5 + j, part.matrix.premultiply(frame.matrix));
      });
      const lift = 0.34 + flight * (0.37 + 0.51 * Math.sin(84 * time + i));
      for (let j = 0; j < 2; j++) {
        const side = j ? 1 : -1;
        part.position.set(-0.003, 0.014 + 0.024 * Math.sin(lift), side * 0.026 * Math.cos(lift));
        part.rotation.set(-side * lift, -side * 0.48, 0, "XYZ");
        part.scale.set(0.014, 0.003, 0.034);
        part.updateMatrix();
        wings.setMatrixAt(i * 2 + j, part.matrix.premultiply(frame.matrix));
      }
    });
    body.instanceMatrix.needsUpdate = wings.instanceMatrix.needsUpdate = true;
  };
}
