"use client";

/**
 * Home · the city from above, behind the services and the footer.
 *
 * One 3D city (skylineScene.js), drawn on a clear canvas behind the page's
 * content. Where it shows is set by the page itself: a <SkylineSpot> is an
 * empty, invisible box, placed with ordinary classes (behind the services, and
 * behind the footer's wordmark), and the city is drawn into it while it is on
 * screen, the camera moving along the spot's `views` with the scroll.
 *
 * The canvas stands inside the spot it is drawn for, and moves into the next one
 * as that comes near. So the browser itself scrolls or pins it with the page.
 * Never place it from the scroll position instead: a finger scrolls the page
 * without waiting for scripts, and the city would jump about behind the text.
 *
 * It loads as the first spot comes near, never with the browser's data saver
 * on, and draws only while something moves. With reduced motion it is there,
 * but the camera stands still.
 */

import React, { useEffect, useRef } from "react";

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (t) => t * t * (3 - 2 * t);
/* what a view is made of (see skylineScene's draw) */
const VIEW = ["x", "y", "z", "zoom", "pitch", "heading", "fov", "mist", "depth", "ground", "aside", "opacity", "rich"];
const BASE_VIEW = { x: 350, y: 150, z: -480, dist: 1100, pitch: 3, heading: 0, fov: 24, mist: 0.75, depth: 900, ground: 60, aside: 0, opacity: 1, rich: 0 };
/* how much of a spot's left, right, top and bottom fades out */
const SOFT = [0.2, 0.2, 0.04, 0];

/* how near a spot is drawn already, in screens */
const NEAR = 0.6;
/* how quickly the turning catches up with the scroll (per second) */
export const FOLLOW = 6;
/* device pixels per CSS pixel: at most, and as little as a slow machine gets */
const SHARPEST = 1.5;
const SOFTEST = 1;

/* the view at progress p, eased from each one in the list to the next */
function viewAt(views, p) {
  let i = 0;
  while (i < views.length - 2 && p > views[i + 1].at) i += 1;
  const a = views[i];
  const b = views[i + 1] || a;
  const t = b.at > a.at ? smooth(clamp01((p - a.at) / (b.at - a.at))) : 0;
  const v = {};
  VIEW.forEach((k) => {
    v[k] = a[k] + (b[k] - a[k]) * t;
  });
  v.dist = Math.exp(v.zoom);
  return v;
}

/* the clouds at progress p: [closed, opening] for left, right, top and bottom.
   A side that isn't named has none: it is as good as far away. */
const SIDES = ["left", "right", "top", "bottom"];
const NONE = [-1, 0.3];
function cloudsAt(clouds, p) {
  if (!Array.isArray(clouds)) return SIDES.map((side) => clouds[side] || NONE);
  let i = 0;
  while (i < clouds.length - 2 && p > clouds[i + 1].at) i += 1;
  const a = clouds[i];
  const b = clouds[i + 1] || a;
  const t = b.at > a.at ? smooth(clamp01((p - a.at) / (b.at - a.at))) : 0;
  return SIDES.map((side) => {
    const from = a[side] || NONE;
    const to = b[side] || NONE;
    return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t];
  });
}

/**
 * A place for the city. `views` is how it is seen there, in order, each `at` a
 * point of the way (0 to 1), as in skylineScene's draw(). What a view leaves
 * out stays as in the one before. `along` says what the way is: "screen", the
 * box crossing the screen, "end", the box coming in until the end of the page,
 * or "track", the scroll through the tall [data-skyline-track] the box is
 * pinned in. `soft` is how much of the left, right, top and bottom fades out,
 * and `clouds` how much of the `left`, `right`, `top` and `bottom` is under
 * cloud: [share quite closed, share over which it then opens]. A list of those,
 * each with its `at`, lets the clouds move as well.
 */
export function SkylineSpot({ views, along = "screen", soft = SOFT, clouds = {}, className = "" }) {
  return (
    <span
      aria-hidden
      data-skyline-spot={JSON.stringify({ views, along, soft, clouds })}
      className={`pointer-events-none z-[-5] ${className}`}
    />
  );
}

/* what a spot's box says about itself, with every view filled in */
function readSpot(source) {
  const { views, along, soft, clouds } = JSON.parse(source);
  let before = { at: 0, ...BASE_VIEW };
  return {
    source,
    along,
    soft,
    clouds,
    views: views.map((v) => {
      before = { ...before, ...v };
      return { ...before, zoom: Math.log(before.dist) };
    }),
  };
}

export default function SkylineLayer() {
  const screenRef = useRef(null);

  useEffect(() => {
    const screen = screenRef.current;
    if (!screen || navigator.connection?.saveData) return undefined;
    const canvas = document.createElement("canvas");
    canvas.dataset.skylineCanvas = "";
    canvas.className = "block h-full w-full opacity-0 transition-opacity duration-700";

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const spots = [...document.querySelectorAll("[data-skyline-spot]")].map((el) => ({
      el,
      now: null,
      ...readSpot(el.dataset.skylineSpot),
    }));

    const abort = new AbortController();
    let scene = null;
    let frame = 0;
    let last = 0;
    let ratio = Math.min(window.devicePixelRatio || 1, SHARPEST);
    let drawn = "";
    let slow = 0;
    let size = "";

    /* fits the drawing to the canvas; that wipes it, so only when it has changed */
    const fit = () => {
      const { clientWidth: w, clientHeight: h } = canvas;
      const next = `${w} ${h} ${ratio}`;
      if (!w || !h || next === size) return;
      size = next;
      scene.resize(w, h, ratio);
      drawn = "";
    };

    /* the spot on screen, or the nearest to it, and the view in it */
    const place = (dt) => {
      // the screen without the phone browser's bars, which come and go with the scroll
      const vh = screen.offsetHeight;
      let best = null;
      let nearest = Infinity;
      spots.forEach((spot) => {
        // the page can change a spot's views while it is open
        if (spot.el.dataset.skylineSpot !== spot.source) {
          Object.assign(spot, readSpot(spot.el.dataset.skylineSpot));
          drawn = "";
        }
        const rect = spot.el.getBoundingClientRect();
        if (!rect.width) return; // hidden at this screen size
        const away = Math.max(-rect.bottom, rect.top - vh, 0);
        if (away > vh * NEAR) {
          spot.now = null;
          return;
        }
        if (away >= nearest) return;
        nearest = away;
        let way = (vh - rect.top) / (vh + rect.height);
        if (spot.along === "end") {
          const end = document.documentElement.getBoundingClientRect().bottom;
          way = (vh - rect.top) / Math.max(end - rect.top, 1);
        } else if (spot.along === "track") {
          const track = spot.el.closest("[data-skyline-track]").getBoundingClientRect();
          way = -track.top / Math.max(track.height - rect.height, 1);
        }
        const want = clamp01(way);
        // the camera trails the scroll a little
        spot.now = spot.now === null || still ? want : spot.now + (want - spot.now) * (1 - Math.exp(-FOLLOW * dt));
        if (Math.abs(want - spot.now) < 0.0004) spot.now = want;
        best = spot;
      });
      return best;
    };

    const paint = (dt) => {
      const spot = place(dt);
      if (!spot) return false;
      if (canvas.parentNode !== spot.el) {
        spot.el.append(canvas);
        drawn = "";
      }
      fit();
      const state = (spot.now * 1000).toFixed(1);
      if (state === drawn) return false;
      drawn = state;
      scene.clear();
      scene.draw(
        { left: 0, top: 0, width: canvas.clientWidth, height: canvas.clientHeight },
        { ...viewAt(spot.views, still ? 0.6 : spot.now), soft: spot.soft, clouds: cloudsAt(spot.clouds, spot.now) }
      );
      return true;
    };

    const tick = (now) => {
      const gap = now - last;
      last = now;
      const busy = paint(Math.min(gap / 1000, 0.1));
      // a machine that can't keep up gets a softer picture, not a slower one
      if (busy && gap < 200) {
        slow = Math.max(slow + (gap > 26 ? 1 : -1), 0);
        if (slow > 14 && ratio > SOFTEST) {
          ratio = Math.max(ratio * 0.8, SOFTEST);
          slow = 0;
          paint(0);
        }
      }
      frame = requestAnimationFrame(tick);
    };

    /* draw only while a spot is on screen or nearly */
    const near = new Set();
    const run = () => {
      const on = scene && near.size && !document.hidden;
      if (on && !frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      } else if (!on && frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };
    const watch = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? near.add(e.target) : near.delete(e.target)));
        run();
      },
      { rootMargin: `${NEAR * 100}% 0px` }
    );

    const load = async () => {
      try {
        const { createSkylineScene } = await import("./skylineScene");
        if (abort.signal.aborted) return;
        const made = await createSkylineScene(canvas, { signal: abort.signal });
        if (abort.signal.aborted) {
          made.dispose();
          return;
        }
        scene = made;
        paint(0);
        canvas.style.opacity = "1";
        run();
      } catch {
        // no WebGL, or a file is missing: the page is complete without it
      }
    };
    const start = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        start.disconnect();
        load();
      },
      { rootMargin: "300% 0px" }
    );

    const ro = new ResizeObserver(() => scene && paint(0));
    spots.forEach(({ el }) => {
      watch.observe(el);
      start.observe(el);
    });
    ro.observe(canvas);
    document.addEventListener("visibilitychange", run);

    return () => {
      abort.abort();
      cancelAnimationFrame(frame);
      watch.disconnect();
      start.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", run);
      scene?.dispose();
      canvas.remove();
    };
  }, []);

  /* Nothing to see: it measures the screen, and globals.css gives a page that
     has it the footer with the city. */
  return <div ref={screenRef} aria-hidden className="skyline-layer pointer-events-none invisible absolute left-0 top-0 h-lvh w-0" />;
}
