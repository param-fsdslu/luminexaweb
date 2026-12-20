"use client";

/**
 * Home · The Luminexa difference, told as one pinned film that becomes the
 * wordmark.
 *
 * A short clip (someone exploring in a VR headset) plays on a loop while the
 * stage holds the screen. It opens at
 * the size of the home hero's video frame, nearly full-bleed. As the reader
 * scrolls, the clip slowly takes the shape of the LUMINEXA wordmark: the view
 * starts inside the arch of the n, the middle letter, then pulls back so the
 * letters spread out to both sides from the centre, until the whole wordmark
 * sits at content width, the clip still playing
 * inside the letters. The wordmark is the footer's (public/luminexaLogo.svg),
 * drawn as an SVG <clipPath>, so it stays sharp at any zoom.
 *
 * Then the headline fades in above the wordmark and the six capabilities rise
 * in one by one under a hairline below it, each an icon and a short label
 * (the full name is the tooltip): one row on wide screens, its ends lined up
 * with the wordmark's, three to a row otherwise. The page moves on once the
 * reader has scrolled through the track.
 *
 * The headline, the wordmark's slot and the capabilities are laid out by CSS
 * in one centred column, clear of the floating dock; the script measures
 * where the slot landed and zooms the clip into it. Like the home hero, the
 * clip is a WebP sequence drawn object-fit: cover into a canvas. It plays by
 * itself, forward then back so the loop has no jump, and only while the
 * section is on screen; the scroll drives the zoom and the copy, not the
 * clip. The first frame is a real <Image>, so the film is complete before any
 * frame loads; frames load once the section comes near. Everything that moves
 * with the scroll is set straight on the elements, not through React state.
 * With prefers-reduced-motion nothing pins or plays: the stage shows its
 * finished state on the first frame.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import features from "@/data/feature.data";
import { displayThinItalic } from "@/components/services/displayFonts";

const COUNT = 113;
const FPS = 24;
/* one loop: forward through the frames, then back */
const CYCLE = 2 * (COUNT - 1);
const frameUrl = (i) =>
  `/assets/difference/vr/${String(i + 1).padStart(3, "0")}.webp`;
/* keeps the headset in view when the film crops the 16:9 clip */
const FOCUS = { x: 0.62, y: 0.36 };
/* the six capabilities, with short labels so the section stays light */
const SHORT = [
  "AI interactions",
  "Immersive 3D",
  "Web applications",
  "Smart engagement",
  "Enterprise security",
  "Ongoing support",
];
const FEATURES = features
  .slice(0, 6)
  .map((f, i) => ({ ...f, label: SHORT[i] }));

/* the LUMINEXA wordmark the film becomes: the footer's, from
   public/luminexaLogo.svg, in that file's units */
const MARK_ID = "difference-film-wordmark";
const WM = { x: 267.45, y: 1334.29, w: 2465.1, h: 331.4 };
const WM_PATHS = [
  "M846.3,1343.55V1516.7c0,1.43,0,2.84,0,4.24v.1q-.12,7.07-.68,13.79a168.06,168.06,0,0,1-9,43.47,124.29,124.29,0,0,1-30.79,48.2c-15,14.54-34.94,25-58,31.47-18.3,5.12-38.59,7.68-60,7.68H267.45v-321.9h107.2V1578.3H540.11q-9.71-27-9.71-61.6V1343.55H640.6v170q0,36,13,51.07a41.84,41.84,0,0,0,22.49,13.68,54.08,54.08,0,0,0,12.61,1.4,55.49,55.49,0,0,0,12.8-1.4,41.11,41.11,0,0,0,22.52-13.68q12.82-15.06,12.83-51.07v-170Z",
  "M1264.67,1343.61v271.23a50.84,50.84,0,0,1-50.85,50.85h0a50.85,50.85,0,0,1-50.85-50.85V1343.65Z",
  "M846.26,1520.94c0-1.4,0-2.81,0-4.24v4.3Z",
  "M2542.76,1343.65l-189.8,322h379.59Zm0,261.95a50.5,50.5,0,1,1,35.71-14.79A50.31,50.31,0,0,1,2542.76,1605.6Z",
  "M2230.51,1501.05l118.31-156.76H2229.88l-59.06,81.27-56.91-81.27H1987.29L2105.9,1504.9,2049,1579.84H1855q-24.19-.33-41.82-9.15a64.63,64.63,0,0,1-28.11-26.33,69.77,69.77,0,0,1-6.59-16h232.91c.38-4.34.78-9.07,1.17-14.2s.6-9.66.6-13.61q0-53.25-23.07-90.53a149.4,149.4,0,0,0-62.13-56.5q-39.06-19.23-86.39-19.23-50.29,0-90.52,21t-63,58.58q-22.79,37.58-22.78,85.49t23.36,85.5q23.38,37.59,65.69,59.18t99.11,21.59h252.2l61.33-84.11,57.6,84.11H2353Zm-446.91-52.84a60.2,60.2,0,0,1,23.37-25.16q15.09-8.85,35.21-8.87t35.2,8.87a62.61,62.61,0,0,1,23.68,24.86,66.73,66.73,0,0,1,7,21.3H1776.75A73.57,73.57,0,0,1,1783.6,1448.21Z",
  "M1647.6,1505.29v160.36h-111v-156a59.69,59.69,0,0,0-60.72-59.69c-32.73.55-58.66,27.94-58.66,60.67v155h-111V1505.29a170.7,170.7,0,0,1,170.7-170.71h0A170.7,170.7,0,0,1,1647.6,1505.29Z",
  /* the M, a <polygon> in the file */
  "M1127.83 1665.55 1030.08 1665.55 1029.32 1514.87 960.78 1630.19 913.98 1630.19 881.44 1577.69 881.44 1417.49 938.85 1511.19 1038.63 1343.55 1126.93 1343.55 1127.83 1665.55Z",
];
/* where the zoom starts, in the wordmark's units: a solid band across the
   arch of the n, the middle letter (the wordmark's exact centre is in the
   n's counter, which is empty), so the letters spread out to both sides */
const N_ARCH = { x: 1390, y: 1362, w: 174, h: 84 };

/* the timeline, as fractions of the pinned track */
const ZOOM = [0.04, 0.6]; // the film slowly takes the wordmark's shape
const COPY = [0.5, 0.64]; // the headline fades in above it
const CARDS = [0.6, 0.92]; // the six capabilities, one after another
const CARD_LEN = 0.1;
const CARD_STEP = (CARDS[1] - CARDS[0] - CARD_LEN) / (FEATURES.length - 1);

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const within = (p, [a, b]) => clamp01((p - a) / (b - a));
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const lerp = (a, b, k) => a + (b - a) * k;
const n = (v) => Math.round(v * 10) / 10;

/* Both ends of the zoom, in the film's pixels, from the film's and the slot's
   page rects. s is pixels per wordmark unit, and (x, y) the wordmark point
   drawn at the film point (cx, cy). It starts zoomed into the n's arch far
   enough for the arch to fill the film, and ends with the wordmark filling
   its slot. */
function measure(film, slot) {
  const { width: w, height: h } = film;
  if (!w || !h || !slot.width) return null;
  return {
    w,
    h,
    from: {
      s: Math.max(w / N_ARCH.w, h / N_ARCH.h),
      x: N_ARCH.x + N_ARCH.w / 2,
      y: N_ARCH.y + N_ARCH.h / 2,
      cx: w / 2,
      cy: h / 2,
    },
    to: {
      s: slot.width / WM.w,
      x: WM.x + WM.w / 2,
      y: WM.y + WM.h / 2,
      cx: slot.left - film.left + slot.width / 2,
      cy: slot.top - film.top + slot.height / 2,
    },
  };
}

export default function DifferenceFilm() {
  const track = useRef(null);
  const stage = useRef(null);
  const film = useRef(null);
  const column = useRef(null);
  const slot = useRef(null);
  const mark = useRef(null); // the wordmark's <clipPath>
  const canvas = useRef(null);
  const copy = useRef(null);
  const cards = useRef([]);
  const frames = useRef([]);
  const current = useRef(0); // the frame on the canvas, or due on it
  const lastZoom = useRef(null);
  const layoutRef = useRef(null);
  const reducedRef = useRef(false);
  const [layout, setLayout] = useState(null);
  const [reduced, setReduced] = useState(false);

  /* nearest loaded frame at or before i */
  const pick = (i) => {
    for (let k = i; k >= 0; k--)
      if (frames.current[k]?.complete && frames.current[k].naturalWidth)
        return k;
    return -1;
  };

  const draw = useCallback((i) => {
    current.current = i;
    const c = canvas.current;
    const k = pick(i);
    if (!c || k < 0) return;
    const img = frames.current[k];
    const ctx = c.getContext("2d");
    const s = Math.max(
      c.width / img.naturalWidth,
      c.height / img.naturalHeight,
    );
    const dw = img.naturalWidth * s;
    const dh = img.naturalHeight * s;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(
      img,
      (c.width - dw) * FOCUS.x,
      (c.height - dh) * FOCUS.y,
      dw,
      dh,
    );
  }, []);

  /* how far through the pinned track the reader is, 0 to 1 */
  const progress = useCallback(() => {
    if (reducedRef.current) return 1;
    const el = track.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const span = r.height - window.innerHeight;
    return span > 0 ? clamp01(-r.top / span) : 0;
  }, []);

  /* the wordmark clip at zoom z (0 inside the n, 1 the whole wordmark in its
     slot). The scale moves evenly in log, so the zoom keeps one pace; the
     points it zooms about drift to their ends only as fast as the view
     widens, so the n stays in the middle. */
  const shapeFilm = useCallback((z) => {
    const L = layoutRef.current;
    const el = film.current;
    if (!L || !el || !mark.current) return;
    const { from: a, to: b } = L;
    const s = a.s * (b.s / a.s) ** z;
    const f = (1 / s - 1 / a.s) / (1 / b.s - 1 / a.s);
    const tx = lerp(a.cx, b.cx, f) - lerp(a.x, b.x, f) * s;
    const ty = lerp(a.cy, b.cy, f) - lerp(a.y, b.y, f) * s;
    mark.current.setAttribute(
      "transform",
      `translate(${n(tx)} ${n(ty)}) scale(${s.toFixed(5)})`,
    );
    el.style.clipPath = `url(#${MARK_ID})`;
    el.style.webkitClipPath = `url(#${MARK_ID})`;
  }, []);

  /* everything the scroll drives: the film's shape, the headline and the
     capabilities (the clip plays on its own) */
  const update = useCallback(() => {
    if (!layoutRef.current) return;
    const p = progress();
    const z = ease(within(p, ZOOM));
    if (z !== lastZoom.current) {
      shapeFilm(z);
      lastZoom.current = z;
    }

    const c = ease(within(p, COPY));
    if (copy.current) {
      copy.current.style.opacity = c;
      copy.current.style.transform = `translateY(${(1 - c) * 14}px)`;
    }
    cards.current.forEach((el, i) => {
      if (!el) return;
      const a = CARDS[0] + i * CARD_STEP;
      const k = ease(within(p, [a, a + CARD_LEN]));
      el.style.opacity = k;
      el.style.transform = `translateY(${(1 - k) * 18}px)`;
    });
  }, [progress, shapeFilm]);

  /* where the film and the wordmark's slot are set both ends of the zoom;
     the column is watched too, as the headline reflows when its font loads */
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (!el.clientWidth || !el.clientHeight) return; // hidden: keep the last layout
      if (!film.current || !slot.current) return;
      const L = measure(
        film.current.getBoundingClientRect(),
        slot.current.getBoundingClientRect(),
      );
      if (!L) return;
      layoutRef.current = L;
      setLayout(L);
    });
    ro.observe(el);
    if (column.current) ro.observe(column.current);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (!layout) return;
    const c = canvas.current;
    if (c) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const w = Math.round(layout.w * dpr);
      const h = Math.round(layout.h * dpr);
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
        draw(current.current); // resizing the canvas cleared it
      }
    }
    lastZoom.current = null;
    update();
  }, [layout, draw, update]);

  /* the scroll drives the film; frames load once the section is near and
     play by themselves while it is on screen */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reducedRef.current = true;
      setReduced(true);
      return;
    }
    let cancelled = false;
    let loading = false;
    let ready = false;
    let visible = false;
    let raf = 0;
    let last = 0;
    let pos = 0; // place in the loop, 0 to CYCLE - 1

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 1000 / FPS) return;
      last = now;
      pos = (pos + 1) % CYCLE;
      draw(pos < COUNT ? pos : CYCLE - pos);
    };
    const play = () => {
      if (raf || !ready || !visible || cancelled) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const load = async () => {
      if (loading) return;
      loading = true;
      for (let i = 0; i < COUNT && !cancelled; i += 6) {
        await Promise.all(
          Array.from({ length: Math.min(6, COUNT - i) }, (_, k) => {
            const img = new window.Image();
            img.decoding = "async";
            img.src = frameUrl(i + k);
            frames.current[i + k] = img;
            return img.decode().catch(() => {});
          }),
        );
      }
      if (cancelled) return;
      ready = true;
      draw(current.current);
      play();
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load();
          near.disconnect();
        }
      },
      { rootMargin: "800px 0px" },
    );
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) play();
      else stop();
    });
    if (track.current) {
      near.observe(track.current);
      seen.observe(track.current);
    }

    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelled = true;
      stop();
      near.disconnect();
      seen.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [draw, update]);

  return (
    /* the track sets how long the film holds the screen; the stage pins inside it */
    <div ref={track} className={reduced ? "" : "relative h-[400vh]"}>
      <div
        ref={stage}
        className={`${reduced ? "relative" : "sticky top-0"} h-[100svh] overflow-hidden`}
      >
        {/* the wordmark, as a clip in the film's pixels; shapeFilm scales and
            places it. The transform goes on the clipPath itself: a clipPath
            may hold only shapes, and browsers drop a <g> inside one. */}
        <svg aria-hidden width="0" height="0" className="absolute">
          <clipPath ref={mark} id={MARK_ID} clipPathUnits="userSpaceOnUse">
            {WM_PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </clipPath>
        </svg>

        {/* the film: the home hero's frame, cut to the wordmark as it zooms */}
        <div
          ref={film}
          className="absolute inset-2 overflow-hidden rounded-[22px] bg-black sm:inset-3 sm:rounded-[28px] md:inset-4"
        >
          <Image
            src={frameUrl(0)}
            alt="A person exploring an immersive experience in a VR headset"
            fill
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: `${FOCUS.x * 100}% ${FOCUS.y * 100}%` }}
          />
          {!reduced && (
            <canvas
              ref={canvas}
              aria-hidden
              className="absolute inset-0 size-full"
            />
          )}
        </div>

        {/* headline, the wordmark's slot and the capabilities, one centred
            column at content width, clear of the floating dock */}
        <div className="absolute inset-0 flex items-center justify-center px-4 pb-[84px] pt-6 sm:pb-[96px] md:px-8">
          <div
            ref={column}
            className="flex w-full max-w-[1216px] flex-col items-center text-center"
          >
            <h2
              ref={copy}
              className="text-[30px] font-bold leading-[1.08] text-foreground opacity-0 sm:text-[38px] lg:text-[44px]"
              style={{
                fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
                letterSpacing: "-0.03em",
              }}
            >
              Turning visions
              <br />
              <span className={`${displayThinItalic.className} tracking-[-0.03em] text-foreground/80`}>
                into digital experiences.
              </span>
            </h2>

            <div
              ref={slot}
              aria-hidden
              className="mt-8 aspect-[2465/331] w-full md:mt-12"
            />

            <ul className="mt-8 grid w-full grid-cols-3 gap-x-2 gap-y-6 border-t border-foreground/10 pt-6 sm:gap-x-4 md:mt-12 md:pt-7 lg:flex lg:items-center lg:justify-between">
              {FEATURES.map(({ title, label, icon: Icon }, i) => (
                <li
                  key={title}
                  ref={(el) => {
                    cards.current[i] = el;
                  }}
                  title={title}
                  className="flex flex-col items-center gap-1.5 opacity-0 lg:flex-row lg:gap-2"
                >
                  <Icon className="size-4 shrink-0 text-foreground" />
                  <span className="text-[12px] font-medium leading-tight text-foreground/80 sm:text-[13px] lg:whitespace-nowrap xl:text-[14px]">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
