"use client";

/**
 * Scroll-driven 360° panorama hero for /solutions/360-virtual-tour-bangalore.
 *
 * Port of the standalone "panorama-fov-260" prototype: a full-screen WebGL quad
 * that reprojects an equirectangular panorama. At the top of the section the
 * camera looks down with a 260° field of view (a "little planet"); scrolling
 * narrows the FOV, morphs the projection to a normal rectilinear view, lifts the
 * camera to the horizon and finally zooms in. Same camera path as the prototype,
 * but driven by this section's scroll progress instead of the whole document.
 *
 * Differences from the prototype, all for running inside the real site:
 *  - The image is not inlined; it streams in progressively from /public/assets
 *    (2K first for a fast first frame, then 4K or 8K depending on the device).
 *    The 12000×6000 source (pano1.jpg) is far too heavy to ship as-is.
 *  - WebGL2 path samples with mipmaps + anisotropic filtering, using
 *    textureGrad() so the u-wrap seam doesn't show a line. WebGL1 falls back to
 *    the prototype's plain bilinear sampling.
 *  - Renders only while the section is on screen and something changed.
 *  - Hero copy, a mid-scroll caption and a closing CTA are overlaid and faded
 *    by the same progress value (written straight to the DOM, no re-renders).
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft, ArrowUpRight } from "lucide-react";
import { displayThinItalic } from "./displayFonts";

const IMAGES = {
  low: "/assets/pano1-2k.jpg",
  mid: "/assets/pano1-4k.jpg",
  high: "/assets/pano1-8k.jpg",
};

/* ── math helpers ─────────────────────────────────────────────────────────── */

const clamp01 = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => {
  x = clamp01(x);
  return x * x * (3 - 2 * x);
};
const ramp = (x, a, b) => clamp01((x - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;

/*
 * Camera path — identical to the prototype. `s` is scroll progress 0..1.
 * `t` is returned too so the portrait framing below can blend out with it.
 */
const camera = (s) => {
  const t = smooth(s / 0.65);
  const z = smooth((s - 0.65) / 0.35);
  return {
    t,
    fovDeg: 260 + (80 - 260) * t - 35 * z,
    morph: smooth((s - 0.35) / 0.3),
    pitchDeg: -65 + 42 * t - 12 * z,
  };
};

/*
 * Portrait framing. The shader applies the FOV to the screen height, so on a
 * phone the 260° little planet overflows the width and sits behind the copy.
 * While the planet is showing we apply the FOV to the width instead (`fit`)
 * and lift the planet into the upper part of the screen (`shift`, in clip
 * units); both blend back to the prototype's framing as the camera levels out.
 */
const framing = (aspect, t) => {
  if (aspect >= 1) return { fit: 1, shift: 0 };
  return { fit: lerp(1 / aspect, 1, t), shift: lerp(0.42, 0, t) };
};

/* ── shaders ──────────────────────────────────────────────────────────────── */

const VERT_GL2 = `#version 300 es
in vec2 a;
out vec2 v;
void main() { v = a; gl_Position = vec4(a, 0., 1.); }`;

const FRAG_GL2 = `#version 300 es
precision highp float;
in vec2 v;
uniform sampler2D tex;
uniform float aspect, fov, morph, pitch, yaw, fit, shift;
out vec4 color;
void main() {
  vec2 q = (v - vec2(0., shift)) * vec2(aspect, 1.) * fit;
  float r = length(q);
  float wide = 2. * atan(r * tan(fov * .25));
  float normal = atan(r * tan(min(fov, 3.10) * .5));
  float t = mix(wide, normal, morph);
  vec3 d = vec3(q / max(r, .00001) * sin(t), cos(t));
  float cp = cos(pitch), sp = sin(pitch);
  d = vec3(d.x, cp * d.y + sp * d.z, -sp * d.y + cp * d.z);
  float x = .5 + atan(d.x, d.z) / 6.2831853 + yaw / 6.2831853;
  float vv = .5 - asin(clamp(d.y, -1., 1.)) / 3.14159265;
  // Two parameterisations of u that wrap in different places; take the
  // derivative from whichever is continuous here so mip selection doesn't
  // collapse along the seam.
  float uA = fract(x);
  float uB = fract(x + .5) - .5;
  float dxA = dFdx(uA), dyA = dFdy(uA);
  float dxB = dFdx(uB), dyB = dFdy(uB);
  vec2 gx = vec2(abs(dxA) < abs(dxB) ? dxA : dxB, dFdx(vv));
  vec2 gy = vec2(abs(dyA) < abs(dyB) ? dyA : dyB, dFdy(vv));
  color = textureGrad(tex, vec2(uA, vv), gx, gy);
}`;

const VERT_GL1 = `attribute vec2 a; varying vec2 v;
void main() { v = a; gl_Position = vec4(a, 0., 1.); }`;

const FRAG_GL1 = `precision highp float;
varying vec2 v;
uniform sampler2D tex;
uniform float aspect, fov, morph, pitch, yaw, fit, shift;
void main() {
  vec2 q = (v - vec2(0., shift)) * vec2(aspect, 1.) * fit;
  float r = length(q);
  float wide = 2. * atan(r * tan(fov * .25));
  float normal = atan(r * tan(min(fov, 3.10) * .5));
  float t = mix(wide, normal, morph);
  vec3 d = vec3(q / max(r, .00001) * sin(t), cos(t));
  float cp = cos(pitch), sp = sin(pitch);
  d = vec3(d.x, cp * d.y + sp * d.z, -sp * d.y + cp * d.z);
  float u = fract(.5 + atan(d.x, d.z) / 6.2831853 + yaw / 6.2831853);
  float vv = .5 - asin(clamp(d.y, -1., 1.)) / 3.14159265;
  gl_FragColor = texture2D(tex, vec2(u, vv));
}`;

/* Builds the GL program and texture. Returns null if WebGL isn't usable. */
function createRenderer(canvas) {
  const opts = { alpha: false, antialias: false, powerPreference: "high-performance" };
  let gl = canvas.getContext("webgl2", opts);
  const isGL2 = !!gl;
  if (!gl) gl = canvas.getContext("webgl", opts);
  if (!gl) return null;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(sh) || "shader compile failed");
    }
    return sh;
  };

  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, isGL2 ? VERT_GL2 : VERT_GL1));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, isGL2 ? FRAG_GL2 : FRAG_GL1));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program) || "program link failed");
  }
  gl.useProgram(program);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  // Images are power-of-two (2048/4096/8192 × half), so REPEAT is legal in
  // WebGL1 too; it lets bilinear filtering blend across the u seam.
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(
    gl.TEXTURE_2D,
    gl.TEXTURE_MIN_FILTER,
    isGL2 ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR
  );
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  if (isGL2) {
    const aniso =
      gl.getExtension("EXT_texture_filter_anisotropic") ||
      gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
    if (aniso) {
      const max = gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
      gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, max));
    }
  }

  const u = {};
  for (const name of ["aspect", "fov", "morph", "pitch", "yaw", "fit", "shift"]) {
    u[name] = gl.getUniformLocation(program, name);
  }

  return {
    gl,
    isGL2,
    maxTextureSize: gl.getParameter(gl.MAX_TEXTURE_SIZE),
    upload(source) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
      if (isGL2) gl.generateMipmap(gl.TEXTURE_2D);
    },
    draw(width, height, { t, fovDeg, morph, pitchDeg }) {
      const aspect = width / height;
      const { fit, shift } = framing(aspect, t);
      gl.viewport(0, 0, width, height);
      gl.uniform1f(u.aspect, aspect);
      gl.uniform1f(u.fit, fit);
      gl.uniform1f(u.shift, shift);
      gl.uniform1f(u.fov, (fovDeg * Math.PI) / 180);
      gl.uniform1f(u.morph, morph);
      gl.uniform1f(u.pitch, (pitchDeg * Math.PI) / 180);
      gl.uniform1f(u.yaw, 0);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    dispose() {
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(program);
      // Free the context only once the canvas has really left the page. React
      // dev mode unmounts and remounts effects on the same <canvas>, and a
      // force-lost context would come back dead on the remount.
      setTimeout(() => {
        if (!canvas.isConnected) gl.getExtension("WEBGL_lose_context")?.loseContext();
      }, 0);
    },
  };
}

/* Fetch + decode off the main thread where the browser supports it. */
async function loadImage(url, signal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  const blob = await res.blob();
  if (typeof createImageBitmap === "function") return createImageBitmap(blob);
  const img = new Image();
  img.src = URL.createObjectURL(blob);
  await img.decode();
  return img;
}

/* Which full-resolution image this device should upgrade to after the 2K. */
function pickUpgrade(maxTextureSize) {
  const conn = navigator.connection;
  if (conn?.saveData) return null;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const memory = navigator.deviceMemory ?? 8;
  if (!coarse && maxTextureSize >= 8192 && memory >= 4 && window.innerWidth >= 1024) {
    return IMAGES.high;
  }
  return maxTextureSize >= 4096 ? IMAGES.mid : null;
}

/* ── component ────────────────────────────────────────────────────────────── */

export default function PanoramaHero({ service }) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const scrimRef = useRef(null);
  const introRef = useRef(null);
  const midRef = useRef(null);
  const outroRef = useRef(null);
  const hintRef = useRef(null);

  const [glFailed, setGlFailed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const abort = new AbortController();
    let disposed = false;

    /* renderer */
    let renderer = null;
    try {
      renderer = createRenderer(canvas);
    } catch (err) {
      console.warn("[PanoramaHero] WebGL setup failed:", err);
    }
    if (!renderer) setGlFailed(true);

    let hasTexture = false;
    let dirty = true;
    let width = 0;
    let height = 0;

    const onContextLost = (e) => {
      e.preventDefault();
      renderer = null;
      setGlFailed(true);
    };
    canvas.addEventListener("webglcontextlost", onContextLost);

    /* size the drawing buffer to the canvas box (DPR capped for fill-rate) */
    const resize = () => {
      const cssW = canvas.clientWidth;
      const cssH = canvas.clientHeight;
      const scale = Math.min(window.devicePixelRatio || 1, 2, 3200 / Math.max(cssW, 1));
      const w = Math.max(1, Math.round(cssW * scale));
      const h = Math.max(1, Math.round(cssH * scale));
      if (w !== width || h !== height) {
        width = canvas.width = w;
        height = canvas.height = h;
        dirty = true;
      }
    };
    const ro = new ResizeObserver(() => {
      resize();
      schedule();
    });
    ro.observe(canvas);
    resize();

    /* overlays — written directly to the DOM each frame */
    const applyOverlays = (s) => {
      const intro = 1 - smooth(ramp(s, 0.05, 0.2));
      const mid = smooth(ramp(s, 0.34, 0.44)) * (1 - smooth(ramp(s, 0.6, 0.7)));
      const outro = smooth(ramp(s, 0.82, 0.92));
      const hint = 1 - ramp(s, 0, 0.04);

      const set = (el, opacity, dy) => {
        if (!el) return;
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${dy.toFixed(1)}px, 0)`;
        el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
      };
      set(introRef.current, intro, -48 * (1 - intro));
      set(midRef.current, mid, 24 * (1 - mid));
      set(outroRef.current, outro, 28 * (1 - outro));
      set(hintRef.current, hint, 0);
      if (scrimRef.current) {
        scrimRef.current.style.opacity = Math.max(intro, outro, 0.15).toFixed(3);
      }
    };

    /* scroll progress → frame loop (only while visible and changing) */
    let s = 0;
    let target = 0;
    let rafId = 0;
    let inView = true;
    let first = true;

    /* how far the pinned screen is through its stretch of the section: it
       sticks at its CSS top, and travels the section's height
       less its own */
    const readTarget = () => {
      const pinned = section.firstElementChild;
      const rect = section.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(pinned).top) || 0;
      const travel = Math.max(1, rect.height - pinned.offsetHeight);
      return clamp01((top - rect.top) / travel);
    };

    const frameTick = () => {
      rafId = 0;
      target = readTarget();
      const prev = s;
      if (first || reduced) {
        s = target;
        first = false;
      } else {
        s += (target - s) * 0.12;
        if (Math.abs(target - s) < 0.0005) s = target;
      }
      const moved = s !== prev;

      if (moved || dirty) applyOverlays(s);
      if (renderer && hasTexture && (moved || dirty)) {
        renderer.draw(width, height, camera(s));
      }
      dirty = false;

      if (inView && s !== target) schedule();
    };

    function schedule() {
      if (!rafId && !disposed) rafId = requestAnimationFrame(frameTick);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        if (inView) {
          dirty = true;
          schedule();
        }
      },
      { rootMargin: "100px 0px" }
    );
    io.observe(section);

    const onScroll = () => {
      if (inView) schedule();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    /* progressive texture: 2K immediately, then the device-appropriate upgrade */
    const showTexture = (bitmap) => {
      if (disposed || !renderer) {
        bitmap.close?.();
        return;
      }
      renderer.upload(bitmap);
      bitmap.close?.();
      if (!hasTexture) canvas.style.opacity = "1";
      hasTexture = true;
      dirty = true;
      schedule();
    };

    if (renderer) {
      (async () => {
        try {
          showTexture(await loadImage(IMAGES.low, abort.signal));
          const upgrade = renderer && pickUpgrade(renderer.maxTextureSize);
          if (upgrade && !disposed) showTexture(await loadImage(upgrade, abort.signal));
        } catch (err) {
          if (err?.name === "AbortError" || disposed) return;
          console.warn("[PanoramaHero] panorama failed to load:", err);
          if (!hasTexture) setGlFailed(true);
        }
      })();
    }

    applyOverlays(readTarget());
    schedule();

    return () => {
      disposed = true;
      abort.abort();
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      renderer?.dispose();
    };
  }, []);

  const title = service?.title?.trim() || "360° Virtual Tour";

  return (
    <section
      ref={sectionRef}
      aria-label="360° virtual tour preview"
      data-hero
      data-hero-screen="solid"
      className="relative -mt-16"
      style={{ height: "340vh" }}
    >
      {/* like the home hero: it fills the screen, with the navbar lying clear
          over it (Navbar.js looks for [data-hero-screen]) */}
      <div className="sticky top-0 h-lvh min-h-[560px]">
        <div className="relative isolate h-full overflow-hidden text-white">
          {/* panorama, filling the screen from the first frame */}
          <div className="absolute inset-0" style={{ background: "#10261c" }}>
            {glFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={IMAGES.mid}
                alt="Aerial 360° panorama of a plotted residential development"
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <canvas
                ref={canvasRef}
                role="img"
                aria-label="Aerial 360° panorama of a plotted residential development"
                className="absolute inset-0 h-full w-full"
                style={{ opacity: 0, transition: "opacity .8s ease" }}
              />
            )}

            {/* legibility scrims, faded with the copy */}
            <div ref={scrimRef} className="pointer-events-none absolute inset-0">
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent md:from-black/75 md:via-black/20" />
              <div className="absolute inset-0 hidden bg-gradient-to-r from-black/50 via-black/10 to-transparent md:block" />
            </div>
          </div>

          {/* ── intro: hero copy ─────────────────────────────────────────── */}
          <div ref={introRef} className="absolute inset-x-0 top-0 h-svh min-h-[560px] text-white will-change-transform">
            {/* Every overlay column here uses the page's own container (max-w-7xl
                with px-4 md:px-8 inside, as in VirtualTourPage's sections and the
                footer), so the hero copy shares their left and right edges. */}
            <div className="absolute inset-x-0 top-20 md:top-24">
              <div className="mx-auto max-w-7xl px-4 md:px-8">
                {/* bare text, no pill: a soft shadow keeps it legible on the sky */}
                <nav className="inline-flex items-center gap-2 text-xs text-white/80 [text-shadow:0_1px_8px_rgba(0,0,0,0.55)]">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 transition-colors hover:text-white"
                  >
                    <ArrowLeft className="size-3" />
                    Capabilities
                  </Link>
                  <span className="text-white/40">/</span>
                  <span className="font-medium text-white">{title}</span>
                </nav>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 pb-10 md:pb-16">
              <div className="mx-auto max-w-7xl px-4 md:px-8">
                {/* set like the home page's titles (<SectionHeader>) */}
                <h1 className="max-w-3xl text-[30px] font-bold leading-[1.08] tracking-[-.04em] sm:text-[38px] lg:text-[44px]">
                  {/* The search phrase, as a small kicker: keeps "360° virtual tours" in the
                      H1 without changing the headline people see. */}
                  <span className="mb-4 block text-xs font-medium uppercase tracking-[.18em] text-white/75 [text-shadow:0_1px_8px_rgba(0,0,0,0.55)] sm:text-sm">
                    360° Virtual Tours · Bangalore &amp; India
                  </span>{" "}
                  Walk through it.{" "}
                  <br />
                  <span className={`${displayThinItalic.className} tracking-[-.035em] text-white/90`}>
                    Before you visit.
                  </span>
                </h1>

                <p className="mt-5 max-w-md text-sm leading-6 text-white/70 sm:text-base">
                  360° virtual tours for real estate, hotels and resorts. Every room, amenity and plot, explorable from any device.
                </p>
              </div>
            </div>
          </div>

          {/* ── mid-scroll caption ───────────────────────────────────────── */}
          <div
            ref={midRef}
            className="pointer-events-none absolute inset-x-0 top-[22%] px-6 text-center text-white"
            style={{ opacity: 0, visibility: "hidden" }}
          >
            <p className="mx-auto max-w-3xl text-[30px] font-bold leading-[1.08] tracking-[-.04em] sm:text-[38px] lg:text-[44px] [text-shadow:0_2px_24px_rgba(0,0,0,.55)]">
              The whole site, in a single view.
            </p>
          </div>

          {/* ── closing CTA ──────────────────────────────────────────────── */}
          <div
            ref={outroRef}
            // pb-28 keeps the buttons clear of the site's bottom dock, which is
            // showing by the time this fades in.
            className="absolute inset-x-0 bottom-[calc(100lvh-100svh)] pb-28 text-white"
            style={{ opacity: 0, visibility: "hidden" }}
          >
            <div className="mx-auto max-w-7xl px-4 md:px-8">
              <h2 className="max-w-4xl text-balance text-[30px] font-bold leading-[1.08] tracking-[-.04em] sm:text-[38px] lg:text-[44px]">
                Every plot, road and view.
                <br />
                <span className={`${displayThinItalic.className} tracking-[-.03em] text-white/90`}>
                  Explorable from any screen.
                </span>
              </h2>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/contact-us"
                  className="inline-flex h-12 items-center rounded-full bg-lumen px-6 text-sm font-semibold text-lumen-foreground transition-transform hover:-translate-y-0.5"
                >
                  Start your tour
                  <ArrowUpRight className="ml-2 size-4" />
                </Link>
                <Link
                  href="#overview"
                  className="inline-flex h-12 items-center rounded-full border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/20"
                >
                  See how it works
                  <ArrowDown className="ml-2 size-4" />
                </Link>
              </div>
            </div>
          </div>

          {/* ── scroll hint: a bare drifting arrow, fades out once scrolling starts ── */}
          <div
            ref={hintRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 right-8 hidden md:block"
          >
            <ArrowDown
              strokeWidth={1.75}
              className="scroll-cue size-7 text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
