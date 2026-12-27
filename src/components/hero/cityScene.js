/**
 * The home hero's 3D scene: a city at golden hour, flown over by the scroll.
 *
 * It opens looking straight down from above the clouds, drops through them,
 * sweeps between the towers and settles in front of the skyline. Plain
 * three.js, no React: HeroSection imports this file on demand (so three stays
 * out of the page's first load), hands it a canvas, and calls setProgress(0–1)
 * as the reader scrolls. The camera follows along SHOTS on a soft spring, so it
 * eases into rest when the scroll stops. Nothing renders while the hero is off
 * screen or the tab is hidden.
 *
 * The model (public/assets/hero/city) is "city test" by vanogetashvili
 * (https://sketchfab.com/3d-models/city-test-39847201bf9f4338a76ba39a53b5da1f),
 * CC BY 4.0, built on OpenStreetMap data. It was cropped, welded and flattened
 * into city.glb: one mesh of buildings, whose vertex colour holds two random
 * numbers and the height of the building it belongs to, and one flat mesh per
 * ground layer. It has no textures: every surface is drawn by the shaders here.
 * trees.bin and cars.bin are tree positions and stretches of road for traffic.
 * Units are metres, y up, north towards -z.
 */

import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";

const BASE = "/assets/hero/city/";
const RAD = Math.PI / 180;

/* The camera's flight, by scroll progress. It looks at `at` from `dist` metres
   away, `pitch` degrees above the horizon (90: straight down), from the
   compass side `heading` (0: from the south, 90: from the east). `roll` banks
   it, and `fov` is the lens: wide low over the water, where it gives speed,
   long at the end, where it stacks the towers up. `side` slides the picture
   across a wide screen (-1 to 1), leaving the other side to the title; a
   portrait screen lifts it by `lift` instead.
   It is one journey: `heading` only ever turns one way, and every stretch of
   the scroll has a move of its own, so nothing plays back in reverse. */
const SHOTS = [
  // 1. straight down, from above the clouds
  { p: 0, at: [-150, 0, -60], dist: 2900, pitch: 89, heading: 24, roll: 0, fov: 38, side: 0, lift: 0 },
  // 2. the dive through them, tipping up; the first title on the left
  { p: 0.13, at: [-250, 0, -150], dist: 2000, pitch: 74, heading: 4, roll: -2, fov: 38, side: 0.2, lift: 0.1 },
  { p: 0.26, at: [-440, 10, -370], dist: 1120, pitch: 44, heading: -28, roll: -5, fov: 42, side: 0.18, lift: 0.08 },
  // 3. low and fast along the river, towards the towers
  { p: 0.38, at: [-420, 45, -540], dist: 470, pitch: 7, heading: -62, roll: -3, fov: 54, side: 0, lift: 0 },
  { p: 0.48, at: [-20, 90, -790], dist: 460, pitch: 3, heading: -72, roll: -6, fov: 54, side: 0, lift: 0 },
  // 4. one rising turn around them: the sunlit side, then their far side; the
  // second title on the right
  { p: 0.59, at: [440, 130, -720], dist: 700, pitch: 7, heading: -124, roll: -9, fov: 46, side: -0.34, lift: 0.1 },
  { p: 0.69, at: [470, 130, -700], dist: 720, pitch: 13, heading: -192, roll: -9, fov: 42, side: -0.3, lift: 0.1 },
  { p: 0.79, at: [470, 130, -690], dist: 760, pitch: 16, heading: -262, roll: -6, fov: 40, side: 0.05, lift: 0.08 },
  // 5. and it settles with the sun behind the skyline, the last title left
  { p: 0.9, at: [470, 135, -690], dist: 1060, pitch: 11, heading: -322, roll: -1.5, fov: 34, side: 0.32, lift: 0.1 },
  { p: 1, at: [470, 140, -690], dist: 1300, pitch: 8, heading: -338, roll: 0, fov: 30, side: 0.36, lift: 0.1 },
];
const KEYS = ["x", "y", "z", "zoom", "pitch", "heading", "roll", "fov", "side", "lift"];
// distance goes by its logarithm: halving it always feels like the same move
const TRACK = SHOTS.map(({ at, dist, ...s }) => ({ ...s, x: at[0], y: at[1], z: at[2], zoom: Math.log(dist) }));

/* how tightly the camera's spring follows the scroll: lower settles softer */
const SPRING = 3.8;
/* the fastest it may go, in progress per second, however hard the scroll is flung */
const TOP_SPEED = 0.42;
/* as the scene appears the camera sinks this much further, over SETTLE_TIME s */
const SETTLE = 0.16;
const SETTLE_TIME = 3.2;

/* the sun, low in the north-north-west: behind the towers in the last shot */
const SUN = new THREE.Vector3(0.02, 0.24, -1).normalize();
/* how high the two sheets of cloud hang */
const CLOUD_HEIGHTS = [1080, 1320];

/* The curve through the shots: a cubic spline whose speed and acceleration both
   run on unbroken from one stretch to the next (and which starts and ends at
   rest), so no shot can be felt going by. This solves its slope at each shot. */
function slopes(k) {
  const n = TRACK.length;
  const h = (i) => TRACK[i + 1].p - TRACK[i].p;
  const rate = (i) => (TRACK[i + 1][k] - TRACK[i][k]) / h(i);
  const c = [0];
  const d = [0];
  for (let i = 1; i < n - 1; i += 1) {
    const m = 2 * (h(i - 1) + h(i)) - h(i) * c[i - 1];
    c[i] = h(i - 1) / m;
    d[i] = (3 * (h(i) * rate(i - 1) + h(i - 1) * rate(i)) - h(i) * d[i - 1]) / m;
  }
  const out = new Array(n).fill(0);
  for (let i = n - 2; i > 0; i -= 1) out[i] = d[i] - c[i] * out[i + 1];
  return out;
}
const SLOPES = Object.fromEntries(KEYS.map((k) => [k, slopes(k)]));

function shotAt(p, out) {
  let i = 0;
  while (i < TRACK.length - 2 && p > TRACK[i + 1].p) i += 1;
  const a = TRACK[i];
  const b = TRACK[i + 1];
  const span = b.p - a.p;
  const t = Math.min(Math.max((p - a.p) / span, 0), 1);
  const t2 = t * t;
  const t3 = t2 * t;
  KEYS.forEach((k) => {
    out[k] =
      (2 * t3 - 3 * t2 + 1) * a[k] +
      (t3 - 2 * t2 + t) * span * SLOPES[k][i] +
      (3 * t2 - 2 * t3) * b[k] +
      (t3 - t2) * span * SLOPES[k][i + 1];
  });
  return out;
}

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
  float fbm(vec2 p) {
    float sum = 0.0;
    float amp = 0.5;
    for (int i = 0; i < 5; i++) {
      sum += amp * noise(p);
      p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3;
      amp *= 0.5;
    }
    return sum;
  }`;

/* the evening sky in a direction; at the horizon it is also the haze */
const SKY = `
  uniform vec3 sun;
  vec3 skyAt(vec3 d) {
    float up = max(d.y, 0.0);
    float near = max(dot(d, sun), 0.0);
    vec3 horizon = mix(vec3(0.235, 0.255, 0.335), vec3(0.92, 0.46, 0.22), pow(near, 3.4));
    vec3 color = mix(horizon, vec3(0.145, 0.225, 0.38), smoothstep(0.0, 0.34, up));
    color = mix(color, vec3(0.035, 0.08, 0.2), smoothstep(0.2, 0.85, up));
    color += vec3(1.0, 0.55, 0.25) * (0.4 * pow(near, 12.0) + 1.3 * pow(near, 160.0));
    return color;
  }`;

/* The air between the camera and a surface: thick near the ground, thin above. */
const HAZE = `
  vec3 throughAir(vec3 color, vec3 p) {
    vec3 ray = p - cameraPosition;
    float far = length(ray);
    vec3 d = ray / far;
    float k = 1.0 / 420.0;
    float dy = abs(ray.y) < 1.0 ? 1.0 : ray.y;
    float air = (exp(-k * max(cameraPosition.y, 0.0)) - exp(-k * max(p.y, 0.0))) / (k * dy);
    float amount = 1.0 - exp(-far * (air * 0.00021 + 0.000012));
    // the horizon's colour, turning neutral as the view tips straight down
    return mix(color, skyAt(vec3(d.x, 0.0, d.z)), amount);
  }`;

/* A standard material with its colour, roughness, normal and light drawn by
   `surface` (GLSL, given the world position `P`), and the haze over it. `matte`
   ones, which reflect nothing, use a much cheaper model: the sky's light falls
   on them as a constant. */
function surfaceMaterial(uniforms, surface, { data = false, matte = false, ...params } = {}) {
  const material = matte
    ? new THREE.MeshLambertMaterial(params)
    : new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, flatShading: true, ...params });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vWorld;
        ${data ? "attribute vec4 data;\nvarying vec3 vData;" : ""}`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
        ${data ? "vData = data.rgb;" : ""}`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vWorld;
        ${data ? "varying vec3 vData;" : ""}
        uniform float time;
        ${NOISE}
        ${SKY}
        ${HAZE}`
      )
      // after the normal is known, before any light falls on the surface
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        vec3 P = vWorld;
        ${surface}
        ${matte ? "totalEmissiveRadiance += diffuseColor.rgb * vec3(0.15, 0.17, 0.24);" : ""}`
      )
      .replace(
        "#include <opaque_fragment>",
        // the sun's glints stop at gold, never flat white
        "#include <opaque_fragment>\ngl_FragColor.rgb = throughAir(min(gl_FragColor.rgb, vec3(1.35, 0.78, 0.4)), vWorld);"
      );
  };
  material.customProgramCacheKey = () => surface;
  return material;
}

/* Walls get floors and windows in the model's own metres; what a building is
   made of comes from its random numbers and height: plaster, stone and brick
   in the streets, glass for the towers. Windows blend into an average as they
   get too small to draw, so nothing shimmers. */
const BUILDINGS = `
  vec3 n = normalize(cross(dFdx(P), dFdy(P)));
  float a = vData.r;
  float b = vData.g;
  float high = vData.b * 400.0;
  float tower = smoothstep(62.0, 95.0, high + b * 24.0);
  float wall = 1.0 - smoothstep(0.35, 0.6, abs(n.y));

  vec3 plaster = mix(vec3(0.56, 0.49, 0.40), vec3(0.62, 0.59, 0.54), smoothstep(0.1, 0.4, a));
  plaster = mix(plaster, vec3(0.36, 0.19, 0.13), step(0.7, a) * step(a, 0.84));
  plaster = mix(plaster, vec3(0.38, 0.39, 0.41), step(0.84, a));
  plaster *= 0.72 + 0.4 * b;
  vec3 frame = mix(plaster, mix(vec3(0.05, 0.06, 0.075), vec3(0.2, 0.205, 0.21), step(0.7, b)), tower);

  vec3 across = normalize(vec3(n.z, 0.0, -n.x) + 1e-5);
  float floorHeight = mix(3.3, 3.9, tower);
  float bay = mix(2.5 + 1.3 * b, 1.7 + 1.5 * a, tower);
  vec2 grid = vec2(dot(P, across) / bay, P.y / floorHeight);
  vec2 cell = floor(grid);
  vec2 f = fract(grid);
  vec2 size = fwidth(grid);
  vec2 open = mix(vec2(0.27, 0.25), vec2(0.05, 0.12), tower);
  vec2 soft = clamp(size, 0.02, 0.5);
  vec2 inside = smoothstep(open - soft, open + soft, f) * (1.0 - smoothstep(1.0 - open - soft, 1.0 - open + soft, f));
  float blur = smoothstep(0.45, 1.3, max(size.x, size.y));
  float cover = (1.0 - 2.0 * open.x) * (1.0 - 2.0 * open.y);
  float glass = mix(inside.x * inside.y, cover, blur) * wall;

  float grime = 0.86 + 0.22 * noise(vec2(dot(P, across), P.y) * 0.21 + a * 90.0);
  vec3 tiles = mix(vec3(0.30, 0.15, 0.10), vec3(0.22, 0.22, 0.23), step(0.42, a));
  tiles = mix(tiles, vec3(0.34, 0.33, 0.32), step(0.8, b));
  tiles = mix(tiles, vec3(0.1, 0.1, 0.105), tower);
  tiles *= 0.7 + 0.45 * noise(P.xz * 0.35 + b * 50.0) + 0.12 * noise(P.xz * 2.1);
  vec3 solid = mix(tiles, frame * grime, wall);
  // the pane colour of a tower: blue, green-grey or bronze
  vec3 tint = mix(vec3(0.20, 0.29, 0.40), mix(vec3(0.24, 0.31, 0.32), vec3(0.40, 0.28, 0.18), step(0.72, a)), step(0.45, a));
  vec3 pane = mix(vec3(0.035, 0.042, 0.052), tint, tower);
  diffuseColor.rgb = mix(solid, pane, glass);
  roughnessFactor = mix(0.86, mix(0.16, 0.1 + 0.12 * b, tower), glass);
  metalnessFactor = glass * tower * 0.82;
  // no two panes hang quite straight, so each catches the sky differently
  vec2 lean = vec2(hash(cell + a * 71.0), hash(cell.yx + b * 53.0)) - 0.5;
  normal = normalize(normal + (viewMatrix * vec4(across * lean.x + vec3(0.0, lean.y, 0.0), 0.0)).xyz * 0.05 * glass * (1.0 - blur));

  // streets are darker than rooftops
  float sunk = mix(0.42, 1.0, smoothstep(0.0, 24.0, P.y));
  diffuseColor.rgb *= sunk;

  // the first lights of the evening
  vec2 side = floor(a * 400.0) + floor(n.xz * 3.0) * 17.0;
  float share = mix(0.12, 0.13, tower) * (0.35 + 1.0 * b);
  // whole runs of offices are lit or dark together, some brighter than others
  float busy = 0.25 + 1.5 * hash(vec2(floor(cell.x / 5.0), cell.y) + side * 1.3);
  float lamp = step(1.0 - share * busy, hash(cell + side)) * (0.3 + 0.7 * hash(cell * 2.3 + side));
  vec3 warm = mix(vec3(1.0, 0.5, 0.18), vec3(1.0, 0.74, 0.46), hash(cell * 1.7 + 9.0));
  totalEmissiveRadiance += warm * glass * mix(lamp, share * 0.65, blur) * 0.9;
  // shop fronts at street level
  totalEmissiveRadiance += vec3(1.0, 0.6, 0.28) * wall * (1.0 - tower) * (1.0 - smoothstep(2.5, 4.5, P.y)) * step(0.45, hash(vec2(floor(grid.x / 3.0), a * 300.0))) * 0.35;`;

const GROUND = `
  float town = 1.0 - smoothstep(1500.0, 2700.0, length(P.xz));
  float patches = noise(P.xz * 0.006) * 0.55 + noise(P.xz * 0.017) * 0.28 + noise(P.xz * 0.05) * 0.14;
  float fine = noise(P.xz * 0.16) * 0.6 + noise(P.xz * 0.9) * 0.4;
  vec3 paved = mix(vec3(0.105, 0.1, 0.095), vec3(0.17, 0.165, 0.155), fine);
  vec3 grass = mix(vec3(0.045, 0.07, 0.03), vec3(0.10, 0.115, 0.05), fine * 0.6 + patches * 0.5);
  diffuseColor.rgb = mix(paved, grass, smoothstep(0.4, 0.54, patches + (1.0 - town) * 0.35 + smoothstep(500.0, 1100.0, P.x) * 0.2));`;

const GREEN = `
  float fine = noise(P.xz * 0.11) * 0.55 + noise(P.xz * 0.8) * 0.45;
  diffuseColor.rgb = mix(vec3(0.05, 0.085, 0.03), vec3(0.12, 0.15, 0.055), fine);`;

const ROAD = `
  float worn = noise(P.xz * 0.07) * 0.6 + noise(P.xz * 0.7) * 0.4;
  diffuseColor.rgb = mix(vec3(0.075, 0.075, 0.08), vec3(0.125, 0.12, 0.118), worn);
  // street lamps, just on
  totalEmissiveRadiance += vec3(1.0, 0.55, 0.22) * 0.05 * noise(P.xz * 0.045);`;

const PATH = `
  diffuseColor.rgb = vec3(0.27, 0.25, 0.225) * (0.8 + 0.3 * noise(P.xz * 0.5));`;

const WATER = `
  float far = length(P - cameraPosition);
  float calm = 1.0 / (1.0 + far * 0.0016);
  vec2 q = P.xz * 0.045;
  vec2 drift = vec2(time * 0.05, time * 0.032);
  vec2 wave = vec2(
    noise(q + drift) - noise(q + drift + vec2(0.35, 0.0)) + 0.5 * (noise(q * 4.1 - drift * 3.0) - noise(q * 4.1 - drift * 3.0 + vec2(0.35, 0.0))),
    noise(q + drift) - noise(q + drift + vec2(0.0, 0.35)) + 0.5 * (noise(q * 4.1 - drift * 3.0) - noise(q * 4.1 - drift * 3.0 + vec2(0.0, 0.35))));
  normal = normalize((viewMatrix * vec4(normalize(vec3(wave.x * 0.42 * calm, 1.0, wave.y * 0.42 * calm)), 0.0)).xyz);
  diffuseColor.rgb = vec3(0.018, 0.045, 0.055);
  roughnessFactor = 0.1 + 0.32 * (1.0 - calm);`;

function createSky(uniforms) {
  const sky = new THREE.Mesh(
    new THREE.SphereGeometry(9000, 48, 32),
    new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms,
      vertexShader: `
        varying vec3 vDir;
        void main() {
          vDir = position;
          gl_Position = projectionMatrix * viewMatrix * vec4(position + cameraPosition, 1.0);
        }`,
      fragmentShader: `
        varying vec3 vDir;
        ${NOISE}
        ${SKY}
        void main() {
          vec3 d = normalize(vDir);
          vec3 color = skyAt(d);
          if (d.y > 0.0) {
            // high thin cloud, lit from below by the low sun
            vec2 q = d.xz / (d.y + 0.16);
            float streaks = fbm(q * vec2(0.9, 2.3) + fbm(q * 1.4) * 0.9);
            float cirrus = smoothstep(0.46, 0.8, streaks) * smoothstep(0.015, 0.16, d.y);
            vec3 lit = mix(vec3(0.3, 0.3, 0.38), vec3(1.2, 0.64, 0.36), pow(max(dot(d, sun), 0.0), 1.6));
            color = mix(color, lit, cirrus * 0.62);
          }
          gl_FragColor = vec4(color, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
  );
  sky.renderOrder = 1;
  sky.frustumCulled = false;
  return sky;
}

/* Splits the buildings into square blocks that share their vertices, so the
   ones out of the shot are skipped. */
const BLOCK = 600;
function intoBlocks(geometry, material) {
  const { position } = geometry.attributes;
  const index = geometry.index.array;
  const blocks = new Map();
  for (let i = 0; i < index.length; i += 3) {
    const v = index[i];
    const key = `${Math.floor(position.getX(v) / BLOCK)},${Math.floor(position.getZ(v) / BLOCK)}`;
    if (!blocks.has(key)) blocks.set(key, []);
    blocks.get(key).push(v, index[i + 1], index[i + 2]);
  }
  const point = new THREE.Vector3();
  return [...blocks.values()].map((list) => {
    const block = new THREE.BufferGeometry();
    Object.entries(geometry.attributes).forEach(([name, attribute]) => block.setAttribute(name, attribute));
    block.setIndex(new THREE.BufferAttribute(new Uint32Array(list), 1));
    const box = new THREE.Box3();
    list.forEach((v) => box.expandByPoint(point.fromBufferAttribute(position, v)));
    block.boundingBox = box;
    block.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const mesh = new THREE.Mesh(block, material);
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  });
}

/* The clouds' shapes, drawn once into a texture, since working them out for
   every pixel of every frame is slow: how dense and how lit, in red and green
   for the lower sheet, blue and alpha for the upper. It spans CLOUD_SPAN noise
   units each way and mirrors beyond that. */
const CLOUD_SPAN = 12;
function drawClouds(renderer, uniforms, small) {
  const pixels = small ? 1024 : 2048;
  const target = new THREE.WebGLRenderTarget(pixels, pixels, {
    depthBuffer: false,
    generateMipmaps: true,
    minFilter: THREE.LinearMipmapLinearFilter,
    wrapS: THREE.MirroredRepeatWrapping,
    wrapT: THREE.MirroredRepeatWrapping,
  });
  const quad = new THREE.Mesh(
    new THREE.PlaneGeometry(2, 2),
    new THREE.ShaderMaterial({
      depthTest: false,
      blending: THREE.NoBlending,
      uniforms,
      vertexShader: `
        varying vec2 q;
        void main() {
          q = position.xy * ${(CLOUD_SPAN / 2).toFixed(1)};
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }`,
      fragmentShader: `
        varying vec2 q;
        uniform vec3 sun;
        ${NOISE}
        vec2 cloud(vec2 q) {
          vec2 curl = 0.55 * vec2(fbm(q * 1.7), fbm(q * 1.7 + 5.0));
          float shape = fbm(q + curl);
          // brighter where the cloud is thinner towards the sun
          float ahead = fbm(q + sun.xz * 0.06 + curl);
          return vec2(smoothstep(0.51, 0.8, shape), clamp(0.62 + (shape - ahead) * 3.2, 0.0, 1.0));
        }
        void main() {
          gl_FragColor = vec4(cloud(q), cloud(q + 37.7));
        }`,
    })
  );
  quad.frustumCulled = false;
  renderer.setRenderTarget(target);
  renderer.render(new THREE.Scene().add(quad), new THREE.Camera());
  renderer.setRenderTarget(null);
  quad.geometry.dispose();
  quad.material.dispose();
  return target;
}

/* A sheet of cloud the camera drops through. It thins out around the camera as
   that gets close, so the camera never cuts through a hard edge. `parts`
   are the texture's channels that hold this sheet. */
function createCloud(uniforms, shapes, height, parts) {
  const cloud = new THREE.Mesh(
    new THREE.PlaneGeometry(12000, 12000).rotateX(-Math.PI / 2),
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      uniforms: { ...uniforms, shapes: { value: shapes } },
      vertexShader: `
        varying vec3 vWorld;
        void main() {
          vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
        }`,
      fragmentShader: `
        varying vec3 vWorld;
        uniform float time;
        uniform sampler2D shapes;
        void main() {
          vec2 q = vWorld.xz * 0.00115 + vec2(time * 0.0035, time * 0.0012);
          vec2 cloud = texture2D(shapes, q / ${CLOUD_SPAN.toFixed(1)} + 0.5).${parts};
          float gap = abs(cameraPosition.y - vWorld.y);
          float fade = smoothstep(20.0, 420.0, gap) * (1.0 - smoothstep(2500.0, 5200.0, length(vWorld - cameraPosition)));
          vec3 color = mix(vec3(0.25, 0.27, 0.36), vec3(1.0, 0.76, 0.58), cloud.g);
          gl_FragColor = vec4(color, cloud.r * 0.8 * fade);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
  );
  cloud.position.y = height;
  cloud.renderOrder = 10;
  return cloud;
}

/* Trees: soft round crowns. */
function createTrees(positions, uniforms, small) {
  // in square blocks, so the ones out of the shot are skipped; fuller crowns
  // near where the camera passes low, fewer trees far out
  const blocks = new Map();
  for (let i = 0; i < positions.length / 3; i += small ? 2 : 1) {
    const x = positions[i * 3];
    const z = positions[i * 3 + 1];
    const near = Math.hypot(x - 100, z + 600) < 650;
    if (!near && Math.hypot(x - 100, z + 600) > 1500 && i % 3) continue;
    const key = `${near ? 1 : 0},${Math.floor(x / BLOCK)},${Math.floor(z / BLOCK)}`;
    if (!blocks.has(key)) blocks.set(key, []);
    blocks.get(key).push(i);
  }
  const material = surfaceMaterial(
    uniforms,
    `
    float leaf = noise(P.xz * 1.3 + P.y * 0.9);
    diffuseColor.rgb = vColor * (0.55 + 0.6 * leaf) * mix(0.45, 1.1, smoothstep(0.0, 9.0, P.y));`,
    { matte: true }
  );
  // vWorld has to include where each tree stands
  const base = material.onBeforeCompile;
  material.onBeforeCompile = (shader) => {
    base(shader);
    shader.vertexShader = shader.vertexShader.replace(
      "vWorld = (modelMatrix * vec4(position, 1.0)).xyz;",
      "vWorld = (modelMatrix * instanceMatrix * vec4(position, 1.0)).xyz;"
    );
  };
  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  const crowns = [0, 1].map((detail) => new THREE.IcosahedronGeometry(1, small ? 0 : detail));
  return [...blocks].map(([key, list]) => {
    const mesh = new THREE.InstancedMesh(crowns[Number(key[0])], material, list.length);
    list.forEach((i, k) => {
      const r = positions[i * 3 + 2] / 1020;
      const size = 2.6 + 2.8 * r;
      dummy.position.set(positions[i * 3], size * 1.15, positions[i * 3 + 1]);
      dummy.scale.set(size, size * (1.15 + 0.35 * ((r * 7) % 1)), size);
      dummy.rotation.y = r * 40;
      dummy.updateMatrix();
      mesh.setMatrixAt(k, dummy.matrix);
      const t = (r * 13) % 1;
      mesh.setColorAt(k, color.setRGB(0.07 + 0.09 * t, 0.115 + 0.05 * t, 0.038));
    });
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    return mesh;
  });
}

/* Traffic: each car runs along its own stretch of road, over and over. */
function createCars(stretches, uniforms, small) {
  const count = Math.floor(stretches.length / 4 / (small ? 3 : 1));
  const box = new THREE.BoxGeometry(1.9, 1.5, 4.5).translate(0, 0.75, 0);
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.index = box.index;
  geometry.setAttribute("position", box.attributes.position);
  geometry.setAttribute("normal", box.attributes.normal);
  geometry.instanceCount = count;
  const run = new Float32Array(count * 4);
  const trait = new Float32Array(count * 2);
  for (let i = 0; i < count; i += 1) {
    for (let k = 0; k < 4; k += 1) run[i * 4 + k] = stretches[i * 4 + k] / 8;
    trait[i * 2] = (i * 0.618034) % 1;
    trait[i * 2 + 1] = (i * 0.414214) % 1;
  }
  geometry.setAttribute("run", new THREE.InstancedBufferAttribute(run, 4));
  geometry.setAttribute("trait", new THREE.InstancedBufferAttribute(trait, 2));
  const cars = new THREE.Mesh(
    geometry,
    new THREE.ShaderMaterial({
      uniforms,
      vertexShader: `
        attribute vec4 run;
        attribute vec2 trait;
        uniform float time;
        varying vec3 vWorld;
        varying vec3 vNormalW;
        varying float vEnd;
        varying float vPaint;
        void main() {
          vec2 way = run.zw - run.xy;
          float len = length(way);
          vec2 d = way / len;
          float t = fract(trait.x + time * (7.0 + 7.0 * trait.y) / len);
          float show = smoothstep(0.0, 0.08, t) * (1.0 - smoothstep(0.92, 1.0, t));
          vec3 p = position * show;
          vec2 c = run.xy + way * t;
          vWorld = vec3(c.x + d.x * p.z - d.y * p.x, p.y, c.y + d.y * p.z + d.x * p.x);
          vNormalW = vec3(d.x * normal.z - d.y * normal.x, normal.y, d.y * normal.z + d.x * normal.x);
          vEnd = normal.z;
          vPaint = trait.y;
          gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
        }`,
      fragmentShader: `
        varying vec3 vWorld;
        varying vec3 vNormalW;
        varying float vEnd;
        varying float vPaint;
        ${SKY}
        ${HAZE}
        void main() {
          vec3 paint = mix(vec3(0.05), vec3(0.62), step(0.4, vPaint) * vPaint);
          vec3 color = paint * (0.5 + 0.5 * vNormalW.y + 0.7 * max(dot(vNormalW, sun), 0.0));
          color += vec3(3.4, 2.7, 1.8) * smoothstep(0.5, 0.9, vEnd) + vec3(2.4, 0.12, 0.05) * smoothstep(0.5, 0.9, -vEnd);
          gl_FragColor = vec4(throughAir(color, vWorld), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    })
  );
  cars.frustumCulled = false;
  return cars;
}

async function numbers(name) {
  const response = await fetch(BASE + name);
  if (!response.ok) throw new Error(`${name}: ${response.status}`);
  return new Int16Array(await response.arrayBuffer());
}

/**
 * Loads the model and starts drawing into `canvas`. Resolves, once the first
 * frame is on the canvas, to { setProgress, dispose }. Rejects if WebGL or
 * the files aren't available; `signal` aborts a load that is under way.
 */
export async function createCityScene(canvas, { small = false, progress = 0, signal } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // nothing the sun lights moves (the cars cast none): shadows are drawn once
  renderer.shadowMap.autoUpdate = false;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 6, 14000);
  const uniforms = { sun: { value: SUN }, time: { value: 0 } };

  const key = new THREE.DirectionalLight("#ffb27a", 7.5);
  key.position.set(150, 0, -150).addScaledVector(SUN, 3500);
  key.target.position.set(150, 0, -150);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(small ? 2048 : 4096);
  key.shadow.camera = new THREE.OrthographicCamera(-1700, 1700, 1100, -1100, 800, 6500);
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.6;
  scene.add(key, key.target);

  const sky = createSky(uniforms);
  scene.add(sky);

  const draco = new DRACOLoader().setDecoderPath("/draco/");
  draco.preload(); // alongside the model, not after it
  let environment = null;
  let clouds = [];
  let shapes = null;
  const release = () => {
    draco.dispose();
    environment?.dispose();
    shapes?.dispose();
    key.shadow.map?.dispose();
    scene.traverse((o) => {
      o.geometry?.dispose();
      o.material?.dispose();
    });
    renderer.dispose();
  };

  try {
    const [gltf, trees, cars] = await Promise.all([
      new GLTFLoader().setDRACOLoader(draco).loadAsync(`${BASE}city.glb`),
      numbers("trees.bin"),
      numbers("cars.bin"),
    ]);
    if (signal?.aborted) throw new DOMException("Aborted", "AbortError");

    // glass and water reflect the sky
    const pmrem = new THREE.PMREMGenerator(renderer);
    const dome = new THREE.Scene().add(createSky(uniforms));
    environment = pmrem.fromScene(dome, 0, 1, 12000);
    dome.children[0].geometry.dispose();
    dome.children[0].material.dispose();
    pmrem.dispose();
    scene.environment = environment.texture;
    scene.environmentIntensity = 0.8;

    // The ground layers lie in one plane: they are painted in order and leave no
    // depth, so they can't flicker through each other. They come after the
    // buildings and the sky, so what a building hides is never drawn.
    const flat = (surface, order, matte = true) => ({
      order,
      material: surfaceMaterial(uniforms, surface, matte ? { matte, depthWrite: false } : { flatShading: false, depthWrite: false }),
    });
    const layers = {
      Green: flat(GREEN, 3),
      Water: flat(WATER, 4, false),
      Paths: flat(PATH, 5),
      RoadsMinor: flat(ROAD, 6),
      RoadsMajor: flat(ROAD, 7),
    };
    const lay = (mesh, { order, material }) => {
      const up = new Float32Array(mesh.geometry.attributes.position.count * 3);
      for (let i = 1; i < up.length; i += 3) up[i] = 1;
      mesh.geometry.setAttribute("normal", new THREE.BufferAttribute(up, 3));
      mesh.material = material;
      mesh.renderOrder = order;
      mesh.receiveShadow = true;
    };
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(24000, 24000).rotateX(-Math.PI / 2));
    lay(ground, flat(GROUND, 2));
    scene.add(ground);

    const solids = [];
    gltf.scene.traverse((o) => {
      if (!o.isMesh) return;
      const layer = layers[o.name];
      if (layer) {
        lay(o, layer);
        return;
      }
      o.geometry.setAttribute("data", o.geometry.attributes.color);
      o.geometry.deleteAttribute("color");
      solids.push(o);
    });
    const facade = surfaceMaterial(uniforms, BUILDINGS, { data: true });
    solids.forEach((o) => {
      o.parent.add(...intoBlocks(o.geometry, facade));
      o.parent.remove(o);
    });
    scene.add(gltf.scene, ...createTrees(trees, uniforms, small), createCars(cars, uniforms, small));
    shapes = drawClouds(renderer, uniforms, small);
    clouds = CLOUD_HEIGHTS.map((h, i) => createCloud(uniforms, shapes.texture, h, i ? "ba" : "rg"));
    scene.add(...clouds);
    renderer.shadowMap.needsUpdate = true;
  } catch (error) {
    release();
    throw error;
  }

  /* ── camera ── */
  const shot = {};
  const at = new THREE.Vector3();
  const size = { width: 1, height: 1 };
  const lean = { x: 0, y: 0, tx: 0, ty: 0 };
  let target = progress;
  let current = progress;
  let speed = 0;
  let time = 0;

  const render = () => {
    shotAt(current, shot);
    const wide = camera.aspect > 1;
    // sinking into place as the scene appears
    const left = 1 - Math.min(time / SETTLE_TIME, 1);
    const settle = 1 + SETTLE * left * left * left;
    // a portrait screen backs away a little, to see enough of the skyline
    const dist = Math.exp(shot.zoom) * settle * (wide ? 1 : 1.25);
    // the air is never quite still
    const heading = (shot.heading + Math.sin(time * 0.17) * 1.1 + lean.x * 3) * RAD;
    const pitch = Math.min(shot.pitch + Math.sin(time * 0.23) * 0.35 + lean.y * 1.5, 89.5) * RAD;
    at.set(shot.x, shot.y, shot.z);
    camera.position
      .set(Math.sin(heading) * Math.cos(pitch), Math.sin(pitch), Math.cos(heading) * Math.cos(pitch))
      .multiplyScalar(dist)
      .add(at);
    camera.up.set(-Math.sin(heading) * Math.sin(pitch), Math.cos(pitch), -Math.cos(heading) * Math.sin(pitch));
    camera.lookAt(at);
    camera.rotateZ(shot.roll * RAD);
    const { width: w, height: h } = size;
    camera.fov = shot.fov;
    camera.setViewOffset(w, h, wide ? (-shot.side * w) / 2 : 0, wide ? 0 : shot.lift * h, w, h);
    uniforms.time.value = time;
    // from down among the towers the clouds are out of the shot
    clouds.forEach((c) => {
      c.visible = camera.position.y > 600;
    });
    renderer.render(scene, camera);
  };

  // a device that can't keep up gets fewer pixels, never a slideshow
  let sharpness = 1;
  let slow = 0;
  const pace = (ms) => {
    if (ms > 250) return; // the tab was away
    slow = Math.max(0, slow + (ms > 50 ? 3 : ms > 30 ? 1 : -1));
    if (slow > 24 && sharpness > 0.5) {
      slow = 0;
      sharpness *= 0.8;
      resize();
    }
  };

  const resize = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    size.width = w;
    size.height = h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 1.75) * sharpness);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    render();
  };

  /* ── the loop: only while the hero can be seen ── */
  let frame = 0;
  let last = 0;
  let visible = true;
  const tick = (now) => {
    pace(now - last);
    // never backwards: a frame's timestamp can be older than `last` when the tab wakes
    const dt = Math.min(Math.max((now - last) / 1000, 0), 0.05);
    last = now;
    time += dt;
    // a critically damped spring: quick to follow, soft to stop, no overshoot
    const gap = current - target;
    const pull = (speed + SPRING * gap) * dt;
    const decay = Math.exp(-SPRING * dt);
    speed = (speed - SPRING * pull) * decay;
    const step = target + (gap + pull) * decay - current;
    const most = TOP_SPEED * dt;
    if (Math.abs(step) > most) speed = Math.sign(step) * TOP_SPEED;
    current = Math.min(Math.max(current + Math.min(Math.max(step, -most), most), 0), 1);
    const ease = 1 - Math.exp(-3 * dt);
    lean.x += (lean.tx - lean.x) * ease;
    lean.y += (lean.ty - lean.y) * ease;
    render();
    frame = requestAnimationFrame(tick);
  };
  const run = () => {
    const on = visible && !document.hidden;
    if (on && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    } else if (!on && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  const onPointer = (e) => {
    if (e.pointerType !== "mouse") return;
    lean.tx = (e.clientX / window.innerWidth) * 2 - 1;
    lean.ty = (e.clientY / window.innerHeight) * 2 - 1;
  };

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  const ro = new ResizeObserver(resize);

  resize();
  io.observe(canvas);
  ro.observe(canvas);
  document.addEventListener("visibilitychange", run);
  window.addEventListener("pointermove", onPointer, { passive: true });
  run();

  return {
    setProgress(p) {
      target = p;
    },
    dispose() {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", run);
      window.removeEventListener("pointermove", onPointer);
      release();
    },
  };
}
