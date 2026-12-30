"use client";

/**
 * Home · The Luminexa difference, told as one pinned film that becomes the
 * wordmark.
 *
 * The film (an eye opens, and rings of light turn in its iris) fills the
 * screen edge to edge, and comes up out of the white page as the section
 * arrives. The scroll plays it: forward going down, back going up. Towards its
 * end the film takes the shape of the LUMINEXA wordmark: the view
 * starts inside the arch of the n, the middle letter, then pulls back so the
 * letters spread out to both sides from the centre, until the whole wordmark
 * sits at content width, the film still showing inside the letters. While it
 * stands there the film runs on by itself, to and fro over its last part, the
 * turning rings. The wordmark is the footer's (public/luminexaLogo.svg): a sheet
 * in the page's colour lies over the film with the letters cut out of it, and
 * the sheet is blurred, so the film melts into the page at their edges. Once
 * the wordmark is whole, the scroll brings the edges into focus.
 *
 * The wordmark stands alone for a moment and then leaves. In its place comes
 * the text: "Why Luminexa", and under it the six capabilities as tall
 * pictures side by side (stacked below lg). One of them is open, wide enough
 * for its picture, its name and a line about it; the others are slim and carry
 * their name only. The first is open to begin with; pointing at another, or
 * tapping it, opens that one, and it stays open. The scroll does not move them:
 * once they are in, the page moves on.
 *
 * The wordmark's slot is laid out by CSS, clear of the floating dock; the
 * script measures where it landed and zooms the film into it. Like the home
 * hero, the film is a WebP sequence drawn object-fit: cover into a canvas; the
 * picture trails the scroll a little and one frame melts into the next, so it
 * runs smoothly at any pace. The first frame is a real <Image>, so the film is
 * complete before any frame loads; frames load once the section comes near.
 * Everything that moves with the scroll is set straight on the elements, not
 * through React state. With prefers-reduced-motion nothing pins or plays: the
 * stage shows its finished state, the text.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import features from "@/data/feature.data";
import { displayThinItalic } from "@/components/services/displayFonts";
import CutCorner, { CutFoot } from "./CutCorner";

const COUNT = 96;
/* how quickly the picture catches up with the scroll (per second) */
const FOLLOW = 9;
/* in the finished wordmark: from this frame to the last and back, so many a second */
const RINGS = 44;
const PACE = 13;
const frameUrl = (i) =>
  `/assets/difference/eye/${String(i + 1).padStart(3, "0")}.webp`;
/* keeps the iris in view when the film crops the 16:9 picture */
const FOCUS = { x: 0.56, y: 0.36 };
/* the six capabilities, with short labels and lines, and a picture for each
   (`at`: the part of it to keep in view). Of those in /assets/why,
   immersive-headset, custom-engineering and business-centric were supplied by
   the client; ongoing-support is from Unsplash, free under its licence, by BaljkanN4. */
const SHORT = [
   [
    "Intelligent Innovation",
    "Transforming emerging technologies into practical, future-ready business solutions.",
    frameUrl(79),
    "56% 30%"
  ],
  [
    "Immersive Experiences",
    "Bridging physical and digital worlds through interactive, immersive and spatial technologies.",
    "/assets/why/immersive-headset.webp",
    "50% 36%"
  ],
  [
    "Custom Engineering",
    "Purpose-built digital solutions engineered around your unique business requirements.",
    "/assets/why/custom-engineering.webp",
    "8% 50%"
  ],
  [
    "Business-Centric Solutions",
    "Technology designed to enhance engagement, streamline operations and drive measurable growth.",
    "/assets/why/business-centric.webp",
    "50% 58%"
  ],
  [
    "Scalable & Secure Architecture",
    "Reliable digital systems designed for performance, security and evolving business needs.",
    "/to.jpg",
    "75% 50%"
  ],
  [
    "Long-Term Partnership",
    "Continuous technical support, enhancements and collaboration beyond deployment.",
    "/assets/why/ongoing-support.webp",
    "75% 40%"
  ],
];
const FEATURES = features.slice(0, 6).map((f, i) => {
  const [label, line, image, at] = SHORT[i];
  return { ...f, label, line, image, at };
});

/* the LUMINEXA wordmark the film becomes: the footer's, from
   public/luminexaLogo.svg, in that file's units */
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
/* the sheet with the letters cut out (even-odd), far larger than any screen */
const SHEET = `M-14000 -14000H17000V17000H-14000Z${WM_PATHS.join("")}`;
/* how soft the letters' edges are at first, as a part of the wordmark's width; and how far
   the sheet reaches past the film (px), so that its own edge never shows */
const SOFT = 0.0075;
const PAST = 48;
/* where the zoom starts, in the wordmark's units: a solid band across the
   arch of the n, the middle letter (the wordmark's exact centre is in the
   n's counter, which is empty), so the letters spread out to both sides */
const N_ARCH = { x: 1390, y: 1362, w: 174, h: 84 };

/* the timeline, as fractions of the pinned track */
const PLAY = [0, 0.559]; // the film, from its first frame to its last
const ZOOM = [0.333, 0.582]; // it slowly takes the wordmark's shape
const FOCUSING = [0.575, 0.69]; // its blurred edges turn sharp
/* the wordmark then stands alone for a while */
const LEAVE = [0.756, 0.816]; // and goes
const COPY = [0.816, 0.891]; // the title comes in where it was
const CARDS = [0.831, 0.937]; // and with it the six pictures, one by one
/* before the pin: how much of the stage is on screen while the film comes up */
const ARRIVE = [0.3, 1];
const CARD_LEN = 0.06;
const CARD_STEP = (CARDS[1] - CARDS[0] - CARD_LEN) / (FEATURES.length - 1);

/* a layer of the stage, its content in the middle */
const STAGE =
  "absolute inset-x-0 top-0 h-svh flex items-center justify-center px-4 pb-[84px] pt-6 sm:pb-[96px] md:px-8";
const DISPLAY = { fontFamily: "var(--font-display, 'Montserrat', sans-serif)" };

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
  const picture = useRef(null); // what the film shows, under the sheet
  const slot = useRef(null);
  const sheet = useRef(null); // the <svg> with the letters cut out of it
  const canvas = useRef(null);
  const copy = useRef(null);
  const cards = useRef([]);
  const opened = useRef(0); // the picture that is open
  const frames = useRef([]);
  const current = useRef(0); // the place in the film on the canvas, in frames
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

  /* the film at `at`, in frames: between two, the next shows through */
  const draw = useCallback((at) => {
    current.current = at;
    const c = canvas.current;
    const k = pick(Math.floor(at));
    if (!c || k < 0) return;
    const ctx = c.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    const put = (img, alpha) => {
      const s = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (c.width - dw) * FOCUS.x, (c.height - dh) * FOCUS.y, dw, dh);
    };
    put(frames.current[k], 1);
    const next = frames.current[k + 1];
    const part = at - k;
    if (part > 0.01 && part < 1 && next?.complete && next.naturalWidth) put(next, part);
    ctx.globalAlpha = 1;
  }, []);

  /* how far through the pinned track the reader is, 0 to 1 */
  const progress = useCallback(() => {
    if (reducedRef.current) return 1;
    const el = track.current;
    if (!el) return 0;
    const r = el.getBoundingClientRect();
    const span = r.height - stage.current.offsetHeight;
    return span > 0 ? clamp01(-r.top / span) : 0;
  }, []);

  /* the cut-out wordmark at zoom z (0 inside the n, 1 the whole wordmark in its
     slot). The scale moves evenly in log, so the zoom keeps one pace; the
     points it zooms about drift to their ends only as fast as the view
     widens, so the n stays in the middle. */
  const shapeFilm = useCallback((z) => {
    const L = layoutRef.current;
    const el = sheet.current;
    if (!L || !el) return;
    const { from: a, to: b } = L;
    const s = a.s * (b.s / a.s) ** z;
    const f = (1 / s - 1 / a.s) / (1 / b.s - 1 / a.s);
    const tx = lerp(a.cx, b.cx, f) - lerp(a.x, b.x, f) * s;
    const ty = lerp(a.cy, b.cy, f) - lerp(a.y, b.y, f) * s;
    el.firstElementChild.setAttribute(
      "transform",
      `translate(${n(tx + PAST)} ${n(ty + PAST)}) scale(${s.toFixed(5)})`,
    );
    el.style.visibility = z > 0 ? "visible" : "hidden"; // at 0 the film is whole
    /* the picture ends a little inside the sheet: at a fractional screen scale a
       hairline of it could show along the edge otherwise */
    picture.current.style.clipPath = z === 1 ? "inset(6px)" : "none";
  }, []);

  /* what follows the scroll at once: the film's shape and leaving, the title
     and the capabilities (the picture itself trails a little, see below) */
  const update = useCallback(() => {
    if (!layoutRef.current || !track.current) return;
    const p = progress();
    const z = ease(within(p, ZOOM));
    if (z !== lastZoom.current) {
      shapeFilm(z);
      lastZoom.current = z;
    }
    if (sheet.current) {
      const blur = n(layoutRef.current.to.s * WM.w * SOFT * (1 - within(p, FOCUSING)));
      sheet.current.style.filter = blur > 0 ? `blur(${blur}px)` : "none";
    }

    /* coming up out of the page: see-through at first, its top edge softest */
    const top = track.current.getBoundingClientRect().top;
    const here = reducedRef.current ? 1 : within(1 - top / stage.current.offsetHeight, ARRIVE);
    const veil = here < 1 ? `linear-gradient(to bottom, transparent, black ${n((1 - here) * 90)}%)` : "none";

    const left = ease(within(p, LEAVE));
    if (film.current) {
      film.current.style.opacity = ease(here) * (1 - left);
      film.current.style.maskImage = veil;
      film.current.style.webkitMaskImage = veil;
      film.current.style.visibility = left === 1 ? "hidden" : "visible";
    }

    const c = ease(within(p, COPY));
    if (copy.current) {
      copy.current.style.opacity = c;
      copy.current.style.transform = `translateY(${(1 - c) * 18}px)`;
    }
    cards.current.forEach((el, i) => {
      if (!el) return;
      el.dataset.open = i === opened.current;
      const a = CARDS[0] + i * CARD_STEP;
      const k = ease(within(p, [a, a + CARD_LEN]));
      el.style.opacity = k;
      el.style.transform = `translateY(${(1 - k) * 60}px)`;
      el.style.pointerEvents = k === 1 ? "auto" : "none";
    });
  }, [progress, shapeFilm]);

  const open = (i) => {
    opened.current = i;
    update();
  };
  /* the keyboard may reach a card before the scroll has brought it in */
  const reach = (i) => {
    open(i);
    if (progress() >= CARDS[1]) return;
    const { bottom } = track.current.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + bottom - stage.current.offsetHeight });
  };

  /* both ends of the zoom come from where the film and the wordmark's slot are */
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

  /* the scroll plays the film; frames load once the section is near */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      reducedRef.current = true;
      setReduced(true);
      return;
    }
    let cancelled = false;
    let loading = false;
    let raf = 0;
    let last = 0;
    let way = -1; // which way the film runs in the wordmark

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      const p = progress();
      const at = current.current;
      if (p >= ZOOM[1]) {
        if (p >= LEAVE[1]) return;
        if (at >= COUNT - 1) way = -1;
        else if (at <= RINGS) way = 1;
        draw(Math.min(at + way * PACE * dt, COUNT - 1));
        return;
      }
      const want = within(p, PLAY) * (COUNT - 1);
      if (at === want) return;
      const next = at + (want - at) * (1 - Math.exp(-FOLLOW * dt));
      draw(Math.abs(want - next) < 0.02 ? want : next);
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
        if (!cancelled) draw(current.current); // what there is so far
      }
    };

    const near = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load();
          near.disconnect();
        }
      },
      { rootMargin: "1600px 0px" },
    );
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (!entry.isIntersecting) return;
      last = performance.now();
      raf = requestAnimationFrame(tick);
    });
    if (track.current) {
      near.observe(track.current);
      seen.observe(track.current);
    }

    window.addEventListener("scroll", update, { passive: true });
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      near.disconnect();
      seen.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [draw, progress, update]);

  return (
    /* the track sets how long the film holds the screen; the stage pins inside it */
    <div ref={track} className={reduced ? "" : "relative h-[550vh]"}>
      <div
        ref={stage}
        className={`${reduced ? "relative min-h-[100svh]" : "sticky top-0 h-lvh"} overflow-hidden`}
      >
        {/* the film: the whole screen, cut to the wordmark as it zooms */}
        <div
          ref={film}
          className={`absolute inset-0 overflow-hidden ${reduced ? "" : "opacity-0"}`}
        >
          <div ref={picture} className="absolute inset-0 bg-[#b99583]">
            <Image
              src={frameUrl(0)}
              alt="An eye opens, and rings of light turn in its iris"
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
          {/* the letters' sheet, in the film's pixels; shapeFilm scales it */}
          <svg
            ref={sheet}
            aria-hidden
            className="invisible absolute text-background"
            style={{
              left: -PAST,
              top: -PAST,
              width: `calc(100% + ${2 * PAST}px)`,
              height: `calc(100% + ${2 * PAST}px)`,
            }}
          >
            <path d={SHEET} fill="currentColor" fillRule="evenodd" />
          </svg>
        </div>

        {/* the wordmark's slot, at content width, clear of the floating dock */}
        <div className={STAGE}>
          <div ref={slot} aria-hidden className="aspect-[2465/331] w-full max-w-[1216px]" />
        </div>

        {/* what takes its place */}
        <div
          className={
            reduced
              ? "relative flex min-h-[100svh] items-center justify-center px-4 py-20 md:px-8"
              : "absolute inset-x-0 top-0 h-svh flex justify-center px-4 pb-[92px] pt-[84px] md:px-8 lg:pb-[104px] lg:pt-[clamp(40px,7svh,84px)]"
          }
        >
          <div className={`flex w-full max-w-[1216px] flex-col lg:max-h-[860px] lg:self-center ${reduced ? "h-[80svh]" : "h-full"}`}>
            <div
              ref={copy}
              className="flex shrink-0 flex-col gap-1.5 opacity-0 lg:flex-row lg:items-end lg:justify-between"
            >
              <h2
                className="whitespace-nowrap text-[30px] font-bold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[38px] lg:text-[44px]"
                style={DISPLAY}
              >
                Why{" "}
                <span className={`${displayThinItalic.className} tracking-[-0.03em] text-foreground/80`}>
                  Luminexa
                </span>
              </h2>
              <p className="text-[15px] leading-[1.6] text-muted-foreground lg:pb-1 lg:text-[16px]">
                Turning visions into digital experiences.
              </p>
            </div>

            <ul
              className="mt-4 flex min-h-0 flex-1 flex-col gap-2 [container-type:size] lg:mt-7 lg:flex-row lg:gap-3"
            >
              {FEATURES.map(({ title, label, line, image, at, icon: Icon }, i) => (
                <li
                  key={title}
                  ref={(el) => {
                    cards.current[i] = el;
                  }}
                  data-open={i === 0}
                  tabIndex={0}
                  onPointerEnter={(e) => e.pointerType === "mouse" && open(i)}
                  onClick={() => open(i)}
                  onFocus={(e) => e.currentTarget.matches(":focus-visible") && reach(i)}
                  className="group relative isolate min-h-0 min-w-0 flex-[1_1_0%] cursor-pointer rounded-[18px] text-white opacity-0 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] data-[open=true]:flex-[4.6_1_0%] lg:rounded-[28px] lg:data-[open=true]:flex-[6_1_0%]"
                >
                  {/* clips the picture and the texts; the card itself must not,
                      for the sake of its cut corner */}
                  <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-neutral-900">
                  {/* the picture keeps its open size and is uncovered, so it
                      never stretches while the card opens */}
                  <div
                    aria-hidden
                    className="absolute left-1/2 top-1/2 h-[46cqh] w-full -translate-x-1/2 -translate-y-1/2 lg:h-full lg:w-[54cqw]"
                  >
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 800px"
                      className="scale-110 object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]:scale-100"
                      style={{ objectPosition: at }}
                    />
                  </div>
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-black/45 transition-opacity duration-700 group-data-[open=true]:opacity-0"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 via-55% to-transparent opacity-0 transition-opacity duration-700 group-data-[open=true]:opacity-100"
                  />

                  {/* slim: the name alone, up the card on lg */}
                  <span
                    aria-hidden
                    className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap text-[15px] font-bold tracking-[-0.02em] transition-opacity delay-200 duration-500 group-data-[open=true]:opacity-0 group-data-[open=true]:delay-0 group-data-[open=true]:duration-200 lg:bottom-6 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:translate-y-0 lg:rotate-180 lg:text-[22px] lg:[writing-mode:vertical-rl]"
                    style={DISPLAY}
                  >
                    {label}
                  </span>

                  </div>

                  {/* open: the name, and its line of
                      text in a cut at the card's foot. As wide as the open card,
                      so that nothing reflows while the card opens; the box clips
                      what a card still opening has no room for */}
                  <div className="pointer-events-none absolute -inset-0.5 overflow-hidden opacity-0 transition-opacity duration-200 group-data-[open=true]:opacity-100 group-data-[open=true]:delay-300 group-data-[open=true]:duration-500">
                    <div className="absolute bottom-0 left-0 flex w-[100cqw] flex-col items-start lg:w-[52cqw]">
                      <h3
                        title={title}
                        className="max-w-full text-balance px-4 pb-3 text-[26px] font-bold leading-[1.1] tracking-[-0.03em] sm:text-[32px] lg:px-7 lg:pb-5 lg:text-[min(38px,3.4cqw)]"
                        style={DISPLAY}
                      >
                        {label}
                      </h3>
                      <CutFoot className="max-w-[86%] origin-bottom-left scale-75 pb-1 pl-1.5 pr-4 pt-3 transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]:scale-100 group-data-[open=true]:delay-300 lg:max-w-[430px] lg:pr-6 lg:pt-4">
                        <p className="text-balance text-[14px] leading-[1.42] text-muted-foreground lg:text-[17px] lg:leading-[1.55]">{line}</p>
                      </CutFoot>
                    </div>
                  </div>

                  {/* the icon, in the card's cut corner. A closed card is only a
                      strip on phones: there the icon is plain, and the corner
                      is cut as the card opens */}
                  <Icon
                    aria-hidden
                    strokeWidth={1.75}
                    className="absolute right-4 top-1/2 size-[18px] -translate-y-1/2 transition-opacity duration-300 group-data-[open=true]:opacity-0 lg:hidden"
                  />
                  <CutCorner
                    small
                    className="origin-top-right scale-0 transition-[scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]:scale-100 lg:scale-100"
                  >
                    <span className="flex size-10 items-center justify-center rounded-full bg-black text-white transition-colors duration-500 group-data-[open=true]:bg-lumen group-data-[open=true]:text-lumen-foreground">
                      <Icon strokeWidth={1.75} className="size-[19px]" />
                    </span>
                  </CutCorner>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
