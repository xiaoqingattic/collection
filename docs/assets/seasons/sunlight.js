import * as THREE from "three";

// The branch, leaf and fruit meshes bend in their own vertex shaders.
// Keep those shaders for the light's view, omitting their colour calculations.
export function sunlight(scene) {
  const camera = new THREE.OrthographicCamera(-4.64, 4.64, 4.64, -4.64, 0.1, 24);
  camera.position.set(6.72, 12.5, -4.64);
  camera.lookAt(0, 2.5, 0);
  camera.updateMatrixWorld();
  camera.layers.set(1);
  const resolution = 1024;
  const target = new THREE.WebGLRenderTarget(resolution, resolution, {
    depthTexture: new THREE.DepthTexture(resolution, resolution),
  });
  const uniforms = {
    sunMatrix: { value: new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse) },
    sunDepth: { value: target.depthTexture },
  };
  const casters = [];
  const depths = new Map();
  function cast(mesh) {
    const { material } = mesh;
    if (!depths.has(material)) {
      depths.set(
        material,
        new THREE.ShaderMaterial({
          uniforms: material.uniforms,
          defines: material.defines,
          vertexShader: material.vertexShader,
          fragmentShader: "void main(){gl_FragColor=vec4(1.);}",
          colorWrite: false,
          side: THREE.DoubleSide,
        })
      );
    }
    mesh.layers.enable(1);
    casters.push({ mesh, material, depth: depths.get(material) });
  }
  function draw(renderer) {
    renderer.setRenderTarget(target);
    for (const { mesh, depth } of casters) mesh.material = depth;
    renderer.render(scene, camera);
    for (const { mesh, material } of casters) mesh.material = material;
  }
  return { uniforms, cast, draw };
}

// Filter a small area around each surface point. The grass receives softer shadows.
export const sunlightGLSL = `
  uniform sampler2D sunDepth;
  uniform mat4 sunMatrix;
  float directLight(vec3 world, float radius) {
    vec3 p = (sunMatrix * vec4(world,1.)).xyz * .5 + .5;
    if (max(abs(p.x-.5),abs(p.y-.5))>.493) return 1.;
    float visible = 0.;
    for(int x=-1;x<=1;x++) for(int y=-1;y<=1;y++){
      float depth = texture2D(sunDepth,p.xy + vec2(x,y)*radius/1024.).r;
      visible += smoothstep(-.0016,.0016,depth-p.z+.00157);
    }
    return visible/9.;
  }
`;
