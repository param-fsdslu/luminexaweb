"use client";

/**
 * Home · The Luminexa difference, told as one pinned film.
 *
 * A short clip (someone exploring in a VR headset) plays on a loop while the
 * stage holds the screen. It opens at the size of the home hero's video
 * frame, nearly full-bleed; as the reader scrolls it shrinks to the content
 * width and its bottom edge slowly steps up on the left, cutting the notch.
 * Then the headline fades in at the top, centred, and the six capabilities
 * rise in one by one, each an icon and a short label (the full name is the
 * tooltip). On wide screens they run along one line split by the step: the
 * first three on the page, filling the notch; the last three on the film, at
 * the bottom right, spaced exactly like the first three, so the six keep one
 * rhythm across the step. On narrower screens each is an icon over its label, three to
 * a row: the last three above the step, the first three under the frame.
 * The page moves on once the reader has scrolled through the track. A
 * hairline follows the notched shape just outside it, with a lime dot on the
 * bottom-right corner.
 *
 * Like the home hero, the clip is a WebP sequence drawn object-fit: cover into
 * a canvas. It plays by itself, forward then back so the loop has no jump,
 * and only while the section is on screen; the scroll drives the frame's
 * shape and the copy, not the clip. The first frame is a real <Image>, so the
 * frame is complete before any frame loads; frames load once the section
 * comes near. Everything that moves with the scroll is set straight on the
 * elements, not through React state. With prefers-reduced-motion nothing
 * pins or plays: the stage shows its finished state on the first frame.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import features from "@/data/feature.data";

const COUNT = 113;
const FPS = 24;
/* one loop: forward through the frames, then back */
const CYCLE = 2 * (COUNT - 1);
const frameUrl = (i) =>
  `/assets/difference/vr/${String(i + 1).padStart(3, "0")}.webp`;
/* keeps the headset in view when the frame crops the 16:9 clip */
const FOCUS = { x: 0.62, y: 0.36 };
/* the hairline sits this far outside the frame */
const GAP = 8;
/* the six capabilities, with short labels so the frame stays light */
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

/* the timeline, as fractions of the pinned track */
const MORPH = [0, 0.28]; // hero-sized frame → notched frame
const COPY = [0.18, 0.32]; // headline fades in
const CARDS = [0.34, 0.88]; // the six capabilities, one after another
const CARD_LEN = 0.12;
const CARD_STEP = (CARDS[1] - CARDS[0] - CARD_LEN) / (FEATURES.length - 1);

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const within = (p, [a, b]) => clamp01((p - a) / (b - a));
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2);
const lerp = (a, b, k) => a + (b - a) * k;
const n = (v) => Math.round(v * 10) / 10;

/* Where the frame starts and where it settles, for a stage of vw × vh. */
function measure(vw, vh, wide) {
  const small = vw < 640;
  /* the hero's frame: inset 8 / 12 / 16 px, corners 22 / 28 px */
  const inset = small ? 8 : vw < 768 ? 12 : 16;
  const start = {
    x: inset,
    y: inset,
    w: vw - 2 * inset,
    h: vh - 2 * inset,
    r: small ? 22 : 28,
  };

  /* settled: content width, clear of the floating dock at the bottom, with
     the first three capabilities in the notch on wide screens and under the
     frame otherwise */
  const pad = vw < 768 ? 16 : 32;
  const box = Math.min(vw, 1280);
  const w = box - 2 * pad;
  const top = wide ? 40 : 16;
  const below = wide ? 0 : 56;
  const avail = vh - top - (small ? 84 : 96) - below;
  const h = Math.max(Math.min(wide ? 640 : 600, avail), Math.min(420, vh - 40));
  const nh = Math.min(Math.max(h * 0.09, 40), 56); // how far the left part steps up
  const end = {
    x: (vw - box) / 2 + pad,
    y: top + Math.max((avail - h) / 2, 0),
    w,
    h,
    r: small ? 18 : 24,
    nh,
    nw: w * (small ? 0.5 : 0.42), // where the step starts
  };
  return { start, end, wide, small };
}

/* Path of the frame, clockwise from the top-left corner. The left part of the
   bottom edge is raised by nh, from nw, along a slope `step` wide; with no
   rise it is a plain rounded rectangle. */
function framePath(w, h, { r, nh, nw, step }) {
  const by = h - nh;
  const head = [
    `M ${n(r)} 0`,
    `H ${n(w - r)}`,
    `A ${n(r)} ${n(r)} 0 0 1 ${n(w)} ${n(r)}`,
    `V ${n(h - r)}`,
    `A ${n(r)} ${n(r)} 0 0 1 ${n(w - r)} ${n(h)}`,
  ];
  const tail = [
    `H ${n(r)}`,
    `A ${n(r)} ${n(r)} 0 0 1 0 ${n(by - r)}`,
    `V ${n(r)}`,
    `A ${n(r)} ${n(r)} 0 0 1 ${n(r)} 0`,
    "Z",
  ];
  if (nh < 1) return [...head, ...tail].join(" ");

  const j = Math.min(10, nh * 0.4); // rounds the two joints of the step
  const len = Math.hypot(step, nh);
  const dx = -step / len;
  const dy = -nh / len;
  const ax = nw + step; // foot of the step, on the bottom edge
  const bx = nw; // top of the step, on the raised edge
  return [
    ...head,
    `H ${n(ax + j)}`,
    `Q ${n(ax)} ${n(h)} ${n(ax + dx * j)} ${n(h + dy * j)}`,
    `L ${n(bx - dx * j)} ${n(by - dy * j)}`,
    `Q ${n(bx)} ${n(by)} ${n(bx - j)} ${n(by)}`,
    ...tail,
  ].join(" ");
}

export default function DifferenceFilm() {
  const track = useRef(null);
  const stage = useRef(null);
  const box = useRef(null);
  const wrap = useRef(null);
  const svg = useRef(null);
  const outline = useRef(null);
  const dot = useRef(null);
  const canvas = useRef(null);
  const shade = useRef(null);
  const copy = useRef(null);
  const bar = useRef(null);
  const cards = useRef([]);
  const frames = useRef([]);
  const current = useRef(0); // the frame on the canvas, or due on it
  const lastT = useRef(-1);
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

  /* the frame's size, place and shape at morph t (0 hero-sized, 1 settled) */
  const shapeFrame = useCallback((t) => {
    const L = layoutRef.current;
    if (!L || !box.current) return;
    const { start: s, end: e } = L;
    const w = lerp(s.w, e.w, t);
    const h = lerp(s.h, e.h, t);
    const r = lerp(s.r, e.r, t);
    const nh = e.nh * t;
    const geo = { r, nh, nw: e.nw, step: nh * 1.1 };

    box.current.style.width = `${w}px`;
    box.current.style.height = `${h}px`;
    box.current.style.transform = `translate3d(${lerp(s.x, e.x, t)}px, ${lerp(s.y, e.y, t)}px, 0)`;
    wrap.current.style.clipPath = `path('${framePath(w, h, geo)}')`;
    wrap.current.style.borderRadius = "0";

    const ow = w + 2 * GAP;
    const oh = h + 2 * GAP;
    svg.current.setAttribute("width", ow);
    svg.current.setAttribute("height", oh);
    svg.current.style.opacity = within(t, [0.5, 1]);
    outline.current.setAttribute(
      "d",
      framePath(ow, oh, { ...geo, r: r + GAP, nw: e.nw + GAP * 0.6 }),
    );
    dot.current.setAttribute("cx", ow - (r + GAP) * 0.293);
    dot.current.setAttribute("cy", oh - (r + GAP) * 0.293);

    /* the canvas keeps the hero-sized resolution and is scaled to cover */
    if (canvas.current) {
      const k = Math.max(w / s.w, h / s.h);
      canvas.current.style.transform = `translate(${(w - s.w * k) * FOCUS.x}px, ${(h - s.h * k) * FOCUS.y}px) scale(${k})`;
    }
  }, []);

  /* everything the scroll drives: the frame's shape, the headline, the
     capabilities and the progress line (the clip plays on its own) */
  const update = useCallback(() => {
    if (!layoutRef.current) return;
    const p = progress();
    const t = ease(within(p, MORPH));
    if (t !== lastT.current) {
      shapeFrame(t);
      lastT.current = t;
    }

    const c = within(p, COPY);
    if (copy.current) {
      copy.current.style.opacity = c;
      copy.current.style.transform = `translateY(${(1 - c) * 14}px)`;
    }
    if (shade.current) shade.current.style.opacity = c;
    cards.current.forEach((el, i) => {
      if (!el) return;
      const a = CARDS[0] + i * CARD_STEP;
      const k = ease(within(p, [a, a + CARD_LEN]));
      el.style.opacity = k;
      el.style.transform = `translateY(${(1 - k) * 18}px)`;
    });
    if (bar.current) bar.current.style.transform = `scaleX(${p})`;
  }, [progress, shapeFrame]);

  /* the stage's size sets both ends of the morph */
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      if (!el.clientWidth || !el.clientHeight) return; // hidden: keep the last layout
      /* the same test as Tailwind's lg, so the notch and the bottom-right
         capabilities switch together */
      const wide = window.matchMedia("(min-width: 1024px)").matches;
      const L = measure(el.clientWidth, el.clientHeight, wide);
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
      c.width = Math.round(layout.start.w * dpr);
      c.height = Math.round(layout.start.h * dpr);
      c.style.width = `${layout.start.w}px`;
      c.style.height = `${layout.start.h}px`;
      draw(current.current); // resizing the canvas cleared it
    }
    lastT.current = -1;
    update();
  }, [layout, draw, update]);

  /* the scroll drives the frame; frames load once the section is near and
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

  const e = layout?.end;

  /* one capability: an icon and a short label (the full name is the tooltip);
     lime on the film, ink on the page */
  const feature = ({ title, label, icon: Icon }, i, onFilm) => (
    <li
      key={title}
      ref={(el) => {
        cards.current[i] = el;
      }}
      title={title}
      className="flex flex-col items-center gap-1.5 text-center opacity-0 lg:flex-row lg:gap-2 lg:text-left"
    >
      <Icon
        className={`size-4 shrink-0 ${onFilm ? "text-lumen" : "text-foreground"}`}
      />
      <span
        className={`text-[11.5px] font-medium leading-tight sm:text-[12px] lg:whitespace-nowrap xl:text-[13.5px] ${
          onFilm ? "text-white/90" : "text-foreground/80"
        }`}
      >
        {label}
      </span>
    </li>
  );

  return (
    /* the track sets how long the film holds the screen; the stage pins inside it */
    <div ref={track} className={reduced ? "" : "relative h-[360vh]"}>
      <div
        ref={stage}
        className={`${reduced ? "relative" : "sticky top-0"} h-[100svh]`}
      >
        <div
          ref={box}
          className={`absolute will-change-transform ${
            layout ? "left-0 top-0" : "inset-2 sm:inset-3 md:inset-4"
          }`}
        >
          {/* hairline around the frame, and a lime dot on its bottom-right corner */}
          <svg
            ref={svg}
            aria-hidden
            className="pointer-events-none absolute text-foreground/20 opacity-0"
            style={{ left: -GAP, top: -GAP }}
          >
            <path
              ref={outline}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle ref={dot} r="4" className="fill-lumen" />
          </svg>

          <div
            ref={wrap}
            className="absolute inset-0 overflow-hidden rounded-[22px] bg-black sm:rounded-[28px]"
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
                className="absolute left-0 top-0 size-full origin-top-left"
              />
            )}

            {/* legibility: darker behind the headline and along the bottom */}
            <div
              ref={shade}
              className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_22%,rgba(0,0,0,0.72),transparent_78%),linear-gradient(to_top,rgba(0,0,0,0.85),rgba(0,0,0,0.12)_48%,rgba(0,0,0,0.25))] opacity-0"
            />

            {/* the content, laid out at the settled size and anchored to the
                frame's bottom-left corner, so it never reflows mid-morph */}
            <div
              className={`absolute bottom-0 left-0 flex flex-col items-center justify-between px-4 pt-6 text-center sm:px-8 sm:pt-9 md:px-11 md:pt-12 ${
                e ? "" : "right-0 top-0"
              }`}
              style={
                e
                  ? {
                      width: e.w,
                      height: e.h,
                      paddingBottom: e.nh + (layout.small ? 12 : 22),
                    }
                  : undefined
              }
            >
              <div
                ref={copy}
                className="flex flex-col items-center opacity-0 [text-shadow:0_2px_24px_rgba(0,0,0,0.45)]"
              >
                {/* how far through the section the reader is */}
                {!reduced && (
                  <div className="mb-5 h-[2px] w-20 overflow-hidden rounded-full bg-white/20 md:mb-6 md:w-28">
                    <div
                      ref={bar}
                      className="h-full origin-left scale-x-0 rounded-full bg-lumen"
                    />
                  </div>
                )}
                <h2
                  className="text-[30px] font-semibold leading-[1.08] text-white sm:text-[38px] lg:text-[44px]"
                  style={{
                    fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
                    letterSpacing: "-0.035em",
                  }}
                >
                  Turning visions
                  <br />
                  into digital experiences.
                </h2>
              </div>

              {/* the last three capabilities, on the film: on wide screens they
                share one line with the first three in the notch, at the bottom
                right, as far in from the right edge (28px) as those are from
                the left */}
              <ul
                className="grid w-full grid-cols-3 gap-x-2 sm:gap-x-4 lg:absolute lg:right-7 lg:flex lg:w-auto lg:items-center lg:gap-x-[max(12px,calc(12.7vw-118px))] xl:gap-x-[34px]"
                style={
                  layout?.wide
                    ? { bottom: 0, height: e.nh - GAP - 2 }
                    : undefined
                }
              >
                {FEATURES.slice(3).map((f, i) => feature(f, i + 3, true))}
              </ul>
            </div>
          </div>

          {/* the first three capabilities, off the film: in the notch on wide
              screens, under the frame otherwise. On wide screens the gap
              between them (and between the three on the film) grows with the
              screen, so they fill the notch: 12px at 1024px, 34px from
              1280px, where the labels step up to 13.5px. */}
          {layout && (
            <ul
              className={`absolute left-0 ${
                layout.wide
                  ? "bottom-0 flex items-center gap-x-[max(12px,calc(12.7vw-118px))] pl-7 xl:gap-x-[34px]"
                  : "right-0 top-full mt-3 grid grid-cols-3 gap-x-2 sm:gap-x-4"
              }`}
              style={
                layout.wide
                  ? { width: e.nw - GAP, height: e.nh - GAP - 2 }
                  : undefined
              }
            >
              {FEATURES.slice(0, 3).map((f, i) => feature(f, i, false))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
