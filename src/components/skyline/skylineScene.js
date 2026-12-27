/**
 * The city behind the home page's services and footer: central Kyiv, pale and see-through,
 * standing in white mist that is simply the page showing through. Used by
 * SkylineLayer.js, which says where on the page it is drawn and from where it
 * is seen. Plain three.js, no React, imported on demand.
 *
 * The model (public/assets/skyline/kyiv.glb) is "Map Kyiv (Ukraine)" by
 * Konstantin Chemelev
 * (https://sketchfab.com/3d-models/map-kyiv-ukraine-d755fd9ae28743f39c4ddfb9944bee33),
 * CC BY 4.0: the author must be credited wherever it is shown. Only the part of
 * the centre that is looked at was kept: its buildings (`body`), streets
 * (`road`) and water (`water`). The buildings' vertex colour holds how open a
 * point is to the sky (r) and a random number for its building (g). Units are
 * metres, y up, north towards -z.
 */

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

const MODEL = "/assets/skyline/kyiv.glb";
const RAD = Math.PI / 180;
/* the page's content stops growing with the screen, and so does `aside` (px) */
const WIDEST = 1580;

/* where the sun stands */
const SUN = "vec3(0.55, 0.78, 0.3)";

/* ── shader parts ── */
const NOISE = `
  float hash(vec2 p) {
    vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    q += dot(q, q.yzx + 33.33);
    return fract((q.x + q.y) * q.z);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float billows(vec2 p) {
    float sum = 0.0;
    float size = 0.5;
    for (int i = 0; i < 5; i++) {
      sum += size * noise(p);
      p = mat2(1.6, 1.2, -1.2, 1.6) * p + 17.0;
      size *= 0.5;
    }
    return sum;
  }`;

/* how high the clouds hang (m) and how many of them there are per metre */
const CLOUDS = "430.0";
const CLOUD_SIZE = "0.0025";

/* How everything built is drawn. `surface` (GLSL) sets `base` (the colour),
   `shine` (0–1, how much sky it mirrors) and `light` (what it gives off)
   from the world position `P`, its normal `n` and `vCol`; `place` (GLSL) may
   move a point, `vWorld`, first. The mist takes a
   point away with distance and near the ground, and the edges of the frame it
   is drawn in are soft, so the city never ends in a line. */
function cityMaterial(uniforms, surface, place = "") {
  return new THREE.ShaderMaterial({
    side: THREE.DoubleSide,
    blending: THREE.NoBlending,
    uniforms,
    vertexShader: `
      attribute vec4 color;
      varying vec3 vWorld;
      varying vec2 vCol;
      void main() {
        vCol = color.rg;
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        ${place}
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }`,
    fragmentShader: `
      varying vec3 vWorld;
      varying vec2 vCol;
      uniform float opacity;
      uniform float rich;
      uniform vec4 frame;
      uniform vec4 soft;
      uniform vec4 closed;
      uniform vec4 opening;
      uniform vec3 mist;
      ${NOISE}
      vec3 skyAt(vec3 d) {
        return mix(vec3(0.92, 0.95, 1.0), vec3(0.36, 0.52, 0.78), smoothstep(0.0, 0.8, d.y));
      }
      void main() {
        vec3 P = vWorld;
        vec3 view = P - cameraPosition;
        float far = length(view);
        view /= far;
        // seen through the mist: 1 is clear
        float clear = exp(-max(far - mist.x, 0.0) / mist.y);
        // what stands right in front of the camera makes way
        clear *= smoothstep(mist.x * 0.3, mist.x * 0.62, far);
        if (mist.z > 0.0) clear *= smoothstep(0.0, mist.z, P.y + 14.0 * noise(P.xz * 0.012));
        vec2 at = (gl_FragCoord.xy - frame.xy) / frame.zw;
        clear *= smoothstep(0.0, soft.x + 1e-4, at.x) * smoothstep(0.0, soft.y + 1e-4, 1.0 - at.x);
        clear *= smoothstep(0.0, soft.z + 1e-4, 1.0 - at.y) * smoothstep(0.0, soft.w + 1e-4, at.y);
        // clouds: where the line of sight goes through them the page shows
        // instead. They close up towards the sides of the box named in
        // clouds, so the city ends in them and not in a straight line, and
        // thin out away from there. Coming down, the camera keeps them below
        // it, and the loose ones part.
        vec3 aloft = cameraPosition + view * (max(cameraPosition.y - ${CLOUDS}, 400.0) / max(-view.y, 0.12));
        float puff = billows(aloft.xz * ${CLOUD_SIZE});
        vec4 inward = (vec4(at.x, 1.0 - at.x, 1.0 - at.y, at.y) - closed) / opening;
        float down = min(min(inward.x, inward.y), min(inward.z, inward.w));
        float bank = smoothstep(0.0, 0.45, down - (puff - 0.3) * 1.5) * smoothstep(0.0, 0.3, down);
        float loose = smoothstep(0.45, 0.68, puff) * mix(0.85, 0.42, smoothstep(0.8, 2.2, down)) * smoothstep(300.0, 1100.0, cameraPosition.y);
        clear *= bank * (1.0 - loose);
        if (clear < 0.004) discard;

        vec3 n = normalize(cross(dFdx(P), dFdy(P)));
        if (dot(n, view) > 0.0) n = -n;
        vec3 base = vec3(0.05);
        vec3 light = vec3(0.0);
        float shine = 0.2;
        float sunny = 1.0;
        ${surface}
        // quiet colours, as the page is black and white, or (rich) the deep
        // greens and brown roofs of an aerial photo
        base = mix(vec3(dot(base, vec3(0.3, 0.55, 0.15))), base, mix(0.55, 1.05, rich));
        base.r -= 0.62 * rich * max(base.r - 1.25 * max(base.g, base.b), 0.0);
        base *= mix(vec3(1.0), vec3(0.6, 0.58, 0.52), rich);
        float open = vCol.r;
        // the clouds' own shadows, passing over the city
        sunny *= 1.0 - 0.5 * smoothstep(0.46, 0.7, billows((P.xz + ${SUN}.xz / ${SUN}.y * (${CLOUDS} - P.y)) * ${CLOUD_SIZE}));
        float sun = max(dot(n, normalize(${SUN})), 0.0) * sunny;
        vec3 lit = base * (vec3(0.42, 0.5, 0.62) * (0.7 + 0.3 * n.y) * (0.25 + 0.75 * open) + vec3(1.5, 1.38, 1.2) * sun * smoothstep(0.15, 0.7, open));
        vec3 r = reflect(view, n);
        float edge = pow(1.0 - max(dot(n, -view), 0.0), 4.0);
        lit += skyAt(vec3(r.x, abs(r.y), r.z)) * shine * (0.09 + 0.7 * edge) * smoothstep(0.1, 0.8, open);
        gl_FragColor = vec4(lit + light, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        gl_FragColor *= clear * opacity;
      }`,
  });
}

/* Buildings by day. Walls: plaster or concrete with rows of dark windows, which
   blend into an average as they get too small to draw, so nothing shimmers.
   Roofs: felt, gravel, zinc or old red tin, weathered, with vents on them. */
const BODY = `
  float a = vCol.g;
  float b = fract(vCol.g * 7.31);
  float wall = 1.0 - smoothstep(0.3, 0.6, abs(n.y));
  vec3 across = normalize(vec3(n.z, 0.0, -n.x) + 1e-5);
  vec2 face = vec2(dot(P, across), P.y);
  vec3 plaster = mix(vec3(0.36, 0.33, 0.28), vec3(0.42, 0.41, 0.4), b);
  plaster = mix(plaster, vec3(0.4, 0.31, 0.22), step(0.8, a));
  vec2 grid = face / vec2(2.8 + 1.4 * b, 3.4);
  vec2 f = fract(grid);
  vec2 size = fwidth(grid);
  vec2 frameOf = vec2(0.26, 0.27);
  vec2 blurred = clamp(size, 0.02, 0.5);
  vec2 inside = smoothstep(frameOf - blurred, frameOf + blurred, f) * (1.0 - smoothstep(1.0 - frameOf - blurred, 1.0 - frameOf + blurred, f));
  float glass = mix(inside.x * inside.y, 0.22, smoothstep(0.45, 1.3, max(size.x, size.y))) * wall;
  vec3 roof = mix(vec3(0.15, 0.15, 0.155), vec3(0.33, 0.325, 0.31), fract(b * 5.7));
  roof = mix(roof, vec3(0.3, 0.13, 0.085), step(0.76, fract(a * 13.7)));
  roof = mix(roof, vec3(0.2, 0.27, 0.25), step(0.92, fract(a * 29.3)));
  roof *= 0.72 + 0.35 * noise(P.xz * 0.09 + a * 60.0) + 0.25 * noise(P.xz * 0.45);
  vec2 spot = P.xz / 7.0 + a * 40.0;
  vec2 off = abs(fract(spot) - 0.5);
  float vent = step(0.86, hash(floor(spot))) * (1.0 - smoothstep(0.16, 0.24, max(off.x, off.y)));
  roof = mix(roof, vec3(0.46), vent * 0.7);
  base = mix(roof, mix(plaster, vec3(0.035, 0.045, 0.06), glass), wall);
  shine = mix(0.05, 0.6, glass);`;

/* The ground, with lawns, yards and trees on it; the streets; the water. */
const GROUND = `
  float area = noise(P.xz * 0.006) * 0.65 + noise(P.xz * 0.021) * 0.35;
  float grain = noise(P.xz * 0.09) * 0.6 + noise(P.xz * 0.5) * 0.4;
  float green = smoothstep(0.4, 0.58, area);
  base = mix(vec3(0.21, 0.2, 0.18), vec3(0.105, 0.135, 0.06), green) * (0.7 + 0.6 * grain);
  // a tree stands somewhere in every cell that has one, lit on the sun's side
  float wood = mix(0.16, 0.74, green) * smoothstep(0.2, 0.62, noise(P.xz * 0.017 + 9.0));
  vec2 cell = P.xz / 9.0;
  float crown = 0.0;
  float bright = 0.0;
  for (int i = -1; i <= 1; i++) {
    for (int j = -1; j <= 1; j++) {
      vec2 c = floor(cell) + vec2(i, j);
      float seed = hash(c);
      if (seed > wood) continue;
      vec2 to = cell - c - 0.25 - 0.5 * vec2(hash(c + 3.1), hash(c + 7.7));
      float reach = 0.42 + 0.3 * hash(c + 5.3);
      float over = 1.0 - smoothstep(reach * 0.72, reach, length(to));
      if (over > crown) {
        crown = over;
        bright = 0.62 + 0.55 * dot(to / reach, normalize(${SUN}.xz)) + 0.3 * hash(c + 1.7);
      }
    }
  }
  base = mix(base, vec3(0.075, 0.108, 0.045) * bright * (0.75 + 0.5 * noise(P.xz * 0.8)), crown);
  shine = 0.03;`;
const ROAD = `
  base = vec3(0.2, 0.2, 0.205) * (0.82 + 0.3 * noise(P.xz * 0.05) + 0.12 * noise(P.xz * 0.6));
  shine = 0.04;`;
const WATER = `
  base = vec3(0.035, 0.075, 0.09);
  shine = 0.8;`;

/* The buildings once more, laid flat on the ground away from the sun: their
   shadows. */
const SHADOW = `
  float green = smoothstep(0.4, 0.58, noise(P.xz * 0.006) * 0.65 + noise(P.xz * 0.021) * 0.35);
  base = mix(vec3(0.17, 0.165, 0.155), vec3(0.075, 0.1, 0.045), green) * (0.65 + 0.6 * noise(P.xz * 0.12));
  shine = 0.02;
  sunny = 0.0;`;
const FALLEN = `
        vWorld.xz -= ${SUN}.xz / ${SUN}.y * max(vWorld.y, 0.0);
        vWorld.y = 0.9;`;

/* flat things share one plain vertex colour: open to the sky */
function flat(geometry) {
  const count = geometry.attributes.position.count;
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(new Array(count * 4).fill(1), 4));
  return geometry;
}

/**
 * Loads the city. Resolves to { resize, clear, draw, dispose }; rejects if
 * WebGL or a file isn't available. `signal` aborts a load that is under way.
 */
export async function createSkylineScene(canvas, { signal } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.1;
  renderer.setClearColor(0xffffff, 0);
  renderer.autoClear = false;
  renderer.setScissorTest(true);

  const uniforms = {
    opacity: { value: 1 },
    rich: { value: 0 },
    frame: { value: new THREE.Vector4() },
    soft: { value: new THREE.Vector4() },
    closed: { value: new THREE.Vector4() },
    opening: { value: new THREE.Vector4() },
    mist: { value: new THREE.Vector3() },
  };
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 40, 8000);
  const draco = new DRACOLoader().setDecoderPath("/draco/");
  draco.preload(); // alongside the model, not after it
  const release = () => {
    draco.dispose();
    scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
    renderer.dispose();
  };

  try {
    const gltf = await new GLTFLoader().setDRACOLoader(draco).loadAsync(MODEL);
    if (signal?.aborted) throw new DOMException("Aborted", "AbortError");
    // from the top down, so that what is covered is never worked out
    const add = (geometry, surface, y, place) => {
      const mesh = new THREE.Mesh(geometry, cityMaterial(uniforms, surface, place));
      mesh.position.y = y;
      mesh.frustumCulled = false;
      mesh.renderOrder = scene.children.length;
      if (place) mesh.material.depthFunc = THREE.LessDepth; // shadows overlap a lot
      scene.add(mesh);
    };
    const parts = {};
    gltf.scene.traverse((o) => {
      if (o.isMesh) parts[o.name] = o.geometry;
    });
    add(parts.body, BODY, 0);
    add(parts.body, SHADOW, 0, FALLEN);
    // the flat things lie a little apart, or they would flicker into each other
    add(flat(parts.road), ROAD, 0);
    add(flat(parts.water), WATER, -1.5);
    add(flat(new THREE.PlaneGeometry(14000, 14000).rotateX(-Math.PI / 2)), GROUND, -3);
  } catch (error) {
    release();
    throw error;
  }

  const at = new THREE.Vector3();
  const size = { w: 1, h: 1 };
  return {
    resize(width, height, ratio) {
      size.w = width;
      size.h = height;
      renderer.setPixelRatio(ratio);
      renderer.setSize(width, height, false);
    },
    clear() {
      renderer.setScissor(0, 0, size.w, size.h);
      renderer.setViewport(0, 0, size.w, size.h);
      renderer.clear();
    },
    /* Draws the city into a box of the canvas (CSS pixels). It is looked at
       from `dist` metres off the point `x`, `y`, `z`, `pitch` degrees above the
       horizon, from the compass side `heading` (0: from the south, 90: from
       the east), through a lens of `fov` degrees. The mist starts at `mist`
       times that distance and thickens over `depth` metres; up to `ground`
       metres it covers the streets (0: not at all). `soft` is how much of the box's left,
       right, top and bottom fades out, and `clouds` how much of each side is
       under cloud: [closed, opening] for each, in the same order (see
       SkylineSpot). `opacity` is how solid the city is and `rich` (0 to 1) how deep
       its colours are. `aside` moves the whole picture left by
       that share of the box's width (up to WIDEST). */
    draw({ left, top, width, height }, { x, y, z, dist, pitch, heading, fov, mist, depth, ground, aside, opacity, rich, soft, clouds }) {
      const px = renderer.getPixelRatio();
      const bottom = size.h - top - height;
      renderer.setViewport(left, bottom, width, height);
      const l = Math.max(left, 0);
      const b = Math.max(bottom, 0);
      renderer.setScissor(l, b, Math.max(Math.min(left + width, size.w) - l, 0), Math.max(Math.min(bottom + height, size.h) - b, 0));
      uniforms.frame.value.set(left * px, bottom * px, width * px, height * px);
      uniforms.opacity.value = opacity;
      uniforms.rich.value = rich;
      uniforms.soft.value.fromArray(soft);
      clouds.forEach(([shut, opening], i) => {
        uniforms.closed.value.setComponent(i, shut);
        uniforms.opening.value.setComponent(i, opening);
      });
      uniforms.mist.value.set(mist * dist, depth, ground);
      const h = heading * RAD;
      const p = pitch * RAD;
      at.set(x, y, z);
      camera.position.set(Math.sin(h) * Math.cos(p), Math.sin(p), Math.cos(h) * Math.cos(p)).multiplyScalar(dist).add(at);
      camera.lookAt(at);
      camera.fov = fov;
      camera.aspect = width / height;
      camera.setViewOffset(width, height, aside * Math.min(width, WIDEST), 0, width, height);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      renderer.render(scene, camera);
    },
    dispose: release,
  };
}
