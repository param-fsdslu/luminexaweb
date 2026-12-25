"use client";

/**
 * Home hero: "Experience the Future, Built by Luminexa", for every industry.
 *
 * Scroll plays the film. The hero pins under the navbar while the reader
 * scrolls through a tall track, and scroll position scrubs a short stock clip
 * (3.8 s, every frame): someone in a VR headset turning their head in front
 * of neon light trails. The camera also zooms in slowly over the whole scroll
 * (ZOOM), eased at both ends.
 * (CLIPS takes several clips and cross-fades between them; there is one now.
 * Earlier films' frames are still in /public/assets/hero/film, unused.)
 *
 * Why frames on a canvas and not a <video>: scrubbing an MP4 by setting
 * currentTime stutters (seeks land on keyframes), and iOS barely supports it.
 * Each clip is a WebP sequence at the source's full 2560 px, graded (a little
 * contrast and saturation, cleaner blacks) and lightly sharpened, drawn
 * object-fit: cover into a canvas at up to 2× device pixels.
 *
 * The first frame is a real <Image>, so the hero is complete before any frame
 * loads; frames then load in order, a few at a time, after the page has
 * settled. With prefers-reduced-motion the track collapses and that first
 * frame is all there is. Drawing happens in the scroll handler itself, not in
 * rAF.
 *
 * Two taglines sit in the middle of the hero as slides whose words fade in and
 * out one by one as the reader scrolls; at the very top there is no text yet,
 * just the film and the scroll cue. The taglines are aria-hidden; the <h1>'s
 * accessible text (TITLE) says what Luminexa does, for screen readers and search.
 * With reduced motion the two taglines simply stack, shown.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Marquee from "./motion/Marquee";

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (t) => t * t * (3 - 2 * t);

/* dir: frame folder; count: frames in the clip; x: horizontal focus for
   object-fit: cover, either fixed or [at the clip's start, at its end] to pan
   with the subject (it only shows where the frame is cropped hard, as on
   phones). A re-shot clip gets a new folder name, so no browser or CDN can
   keep serving the old frames. */
const CLIPS = [
  // VR headset, neon light trails. The headset moves from the left of the
  // shot to the middle; the focus follows it so it stays in a phone's crop.
  { dir: "vr-neon-hd", count: 94, x: [0.22, 0.48] },
];
/* a clip's focus at a point through it (0–1) */
const focusAt = (clip, t) => {
  const { x } = CLIPS[clip];
  return Array.isArray(x) ? x[0] + (x[1] - x[0]) * smooth(t) : x;
};
const TOTAL = CLIPS.reduce((sum, c) => sum + c.count, 0);
/* frames at the end of a clip spent cross-fading into the next one */
const FADE_FRAMES = 12;
/* the slow zoom-in over the scroll: scale at the top → at the end, about a
   point of the frame (fractions): the headset's height, so it stays in frame */
const ZOOM = { from: 1, to: 1.25, x: 0.5, y: 0.3 };

const frameUrl = (clip, i) =>
  `/assets/hero/film/${CLIPS[clip].dir}/${String(i + 1).padStart(3, "0")}.webp`;
const POSTER = frameUrl(0, 0);

const INDUSTRIES = [
  "Healthcare",
  "Manufacturing",
  "Retail & e-commerce",
  "Education",
  "Logistics",
  "Hospitality",
  "Finance",
  "Energy",
  "Media",
  "Government",
  "Agriculture",
  "Real estate",
];

/* The two taglines, one per slide, in film order, line by line: white, with
   the `accent` words in lime. `from`–`to` is where a slide is fully shown, as progress
   through the film (0–1). Its words fade in one after another over the REVEAL
   before `from`, and out again, in the same order, over the REVEAL after `to`.
   The first slide's words start coming in with the first bit of scrolling (at
   the very top the hero is just the film and the scroll cue). The second
   stays to the end (to: 1). */
const SLIDES = [
  { lines: ["Experience the Future", "Built by Luminexa"], accent: ["Luminexa"], from: 0.14, to: 0.4 },
  { lines: ["Building Beyond", "Boundaries."], accent: ["Boundaries."], from: 0.82, to: 1 },
];
/* The <h1>'s text for screen readers and search: what Luminexa does. The
   taglines above are the visual (aria-hidden) layer of the same heading. */
const TITLE = "Interactive Mapping, 360° Virtual Tours & Immersive Technology Solutions";
/* each slide's words, in reading order, with the line each one sits on */
const SLIDE_WORDS = SLIDES.map((s) =>
  s.lines.flatMap((text, line) =>
    text.split(" ").map((word) => ({ word, line, accent: s.accent.includes(word) }))
  )
);
/* progress a slide's words take to all come in (or go out) */
const REVEAL = 0.14;
/* progress one word takes to fade */
const WORD_FADE = 0.06;
/* how far (px) a word travels as it fades: up from below in, up and away out */
const WORD_SHIFT = 18;
/* how soft (px of blur) a word is when fully faded */
const WORD_BLUR = 8;

/* The top-corner tag: one word at a time, sliding up to the next as the
   reader scrolls. Each word holds most of its share of the scroll; the last
   TAG_SLIDE of that share is the slide on to the next one. */
const TAGS = ["AR", "VR", "XR", "AI"];
const TAG_SLIDE = 0.35;

/* object-fit: cover into the canvas, with the clip's own horizontal focus,
   then scaled by `zoom` about ZOOM's point of the canvas (which stays put) */
function drawCover(ctx, img, w, h, focusX, alpha = 1, zoom = 1) {
  const ir = img.naturalWidth / img.naturalHeight;
  let dw = w;
  let dh = w / ir;
  if (dh < h) {
    dh = h;
    dw = h * ir;
  }
  const ax = w * ZOOM.x;
  const ay = h * ZOOM.y;
  const x = ax - (ax - (w - dw) * focusX) * zoom;
  const y = ay - (ay - (h - dh) * 0.5) * zoom;
  ctx.globalAlpha = alpha;
  ctx.drawImage(img, x, y, dw * zoom, dh * zoom);
  ctx.globalAlpha = 1;
}

const HeroSection = () => {
  const trackRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);
  const frames = useRef(CLIPS.map(() => []));
  const progress = useRef(0);
  const startedRef = useRef(false);
  /* wordRefs.current[slide][word] */
  const wordRefs = useRef(SLIDES.map(() => []));
  // the top-corner tag's column of words
  const tagRef = useRef(null);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  /* nearest loaded frame at or before i within a clip */
  const pick = (clip, i) => {
    const list = frames.current[clip];
    for (let k = i; k >= 0; k -= 1) if (list[k]) return list[k];
    return null;
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.width) return;

    // progress → a frame position across all clips → clip + frame within it
    let pos = Math.round(progress.current * (TOTAL - 1));
    let clip = 0;
    while (clip < CLIPS.length - 1 && pos >= CLIPS[clip].count) {
      pos -= CLIPS[clip].count;
      clip += 1;
    }
    const base = pick(clip, pos);
    // nothing loaded for this point yet: the poster underneath stays visible
    if (!base) return;

    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    const { width: w, height: h } = canvas;
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, w, h);
    const zoom = ZOOM.from + (ZOOM.to - ZOOM.from) * smooth(progress.current);
    drawCover(ctx, base, w, h, focusAt(clip, pos / Math.max(CLIPS[clip].count - 1, 1)), 1, zoom);

    const fadeFrom = CLIPS[clip].count - FADE_FRAMES;
    if (clip < CLIPS.length - 1 && pos > fadeFrom) {
      const incoming = pick(clip + 1, 0);
      if (incoming) {
        drawCover(ctx, incoming, w, h, focusAt(clip + 1, 0), (pos - fadeFrom) / FADE_FRAMES, zoom);
      }
    }
  }, []);

  /* Every tagline word's fade for the current progress: within a slide the
     words come in one after another, and leave in the same order. */
  const paintSlides = useCallback(() => {
    const p = progress.current;
    wordRefs.current.forEach((words, i) => {
      const { from, to } = SLIDES[i];
      const n = SLIDE_WORDS[i].length;
      const step = n > 1 ? (REVEAL - WORD_FADE) / (n - 1) : 0;
      words.forEach((el, k) => {
        if (!el) return;
        const inFrom = from - REVEAL + k * step;
        const outFrom = to + k * step;
        const tIn = smooth(clamp01((p - inFrom) / WORD_FADE));
        const tOut = smooth(clamp01((outFrom + WORD_FADE - p) / WORD_FADE));
        const opacity = Math.min(tIn, tOut);
        el.style.opacity = String(opacity);
        el.style.transform = `translate3d(0, ${((1 - tIn) - (1 - tOut)) * WORD_SHIFT}px, 0)`;
        el.style.filter = opacity > 0.99 ? "" : `blur(${((1 - opacity) * WORD_BLUR).toFixed(1)}px)`;
      });
    });
  }, []);

  /* The top-corner tag: slide its column to the word for this point. */
  const paintTag = useCallback(() => {
    const el = tagRef.current;
    if (!el) return;
    const last = TAGS.length - 1;
    const t = progress.current * TAGS.length;
    const i = Math.min(Math.floor(t), last);
    const pos = i === last ? last : i + smooth(clamp01((t - i - (1 - TAG_SLIDE)) / TAG_SLIDE));
    el.style.transform = `translate3d(0, ${(-pos * 100) / TAGS.length}%, 0)`;
  }, []);

  /* Size the canvas to its box (DPR capped at 2: sharp on retina screens
     without going past what the 2560 px frames hold). */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return undefined;
    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(canvas.clientWidth * dpr);
      canvas.height = Math.round(canvas.clientHeight * dpr);
      draw();
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [draw, reducedMotion]);

  /* Scroll position → progress through the pinned stretch → frame. */
  useEffect(() => {
    if (reducedMotion) {
      // the stacked taglines: drop anything a scroll painted before this was known
      wordRefs.current.flat().forEach((el) => {
        if (el) el.style.opacity = el.style.transform = el.style.filter = "";
      });
      return undefined;
    }
    const onScroll = () => {
      const track = trackRef.current;
      const sticky = stickyRef.current;
      if (!track || !sticky) return;
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      const span = track.offsetHeight - sticky.offsetHeight;
      const p = span > 0 ? (top - track.getBoundingClientRect().top) / span : 0;
      progress.current = Math.min(Math.max(p, 0), 1);
      if (!startedRef.current && progress.current > 0.01) {
        startedRef.current = true;
        setStarted(true);
      }
      draw();
      paintSlides();
      paintTag();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [draw, paintSlides, paintTag, reducedMotion]);

  /* Load the frames in film order, six at a time, once the page has settled. */
  useEffect(() => {
    if (reducedMotion) return undefined;
    let cancelled = false;
    const queue = [];
    CLIPS.forEach(({ count }, c) => {
      for (let i = 0; i < count; i += 1) queue.push([c, i]);
    });
    let cursor = 0;

    const loadNext = () => {
      if (cancelled || cursor >= queue.length) return;
      const [c, i] = queue[cursor];
      cursor += 1;
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => {
        if (cancelled) return;
        frames.current[c][i] = img;
        draw();
        loadNext();
      };
      img.onerror = loadNext;
      img.src = frameUrl(c, i);
    };

    const start = () => {
      for (let k = 0; k < 6; k += 1) loadNext();
    };
    const timer = window.setTimeout(start, 400);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [draw, reducedMotion]);

  return (
    <section data-hero className="w-full">
      {/* the tall track the pinned screen scrolls through */}
      <div ref={trackRef} className={`relative ${reducedMotion ? "" : "h-[320vh]"}`}>
        <div
          ref={stickyRef}
          className="sticky top-16 h-[calc(100svh-4rem)] min-h-[520px] px-2 pb-2 pt-2 sm:px-3 md:px-4"
        >
          <div className="relative isolate h-full overflow-hidden rounded-[22px] bg-black text-white sm:rounded-[28px]">
            {/* film */}
            <div className="absolute inset-0 -z-10" aria-hidden>
              <Image
                src={POSTER}
                alt=""
                fill
                priority
                sizes="100vw"
                className="object-cover"
                // the same focus the canvas draws the first clip with
                style={{ objectPosition: `${focusAt(0, 0) * 100}% 50%` }}
              />
              {!reducedMotion && <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />}

              {/* cinematic vignette, then legibility low down for the
                  headline */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_80%_at_50%_42%,rgba(0,0,0,0)_55%,rgba(0,0,0,0.6)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            </div>

            {/* top-right corner: AR → VR → XR → AI, sliding on with the scroll
                (with reduced motion, all four in a row) */}
            <div
              aria-hidden
              className="pointer-events-none absolute right-5 top-5 flex items-center gap-3 text-[20px] font-semibold tracking-[-0.02em] text-white/90 sm:right-8 sm:top-7 sm:text-[26px] lg:text-[30px]"
              style={{ fontFamily: "var(--font-display, 'Montserrat', sans-serif)" }}
            >
              <span className="h-px w-5 bg-lumen sm:w-7" />
              {reducedMotion ? (
                <span>{TAGS.join(" · ")}</span>
              ) : (
                <span className="block h-[1.1em] overflow-hidden leading-[1.1em] [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]">
                  <span ref={tagRef} className="block will-change-transform">
                    {TAGS.map((tag) => (
                      <span key={tag} className="block h-[1.1em]">
                        {tag}
                      </span>
                    ))}
                  </span>
                </span>
              )}
            </div>

            {/* Tagline slides, centred in the hero. They share one grid cell,
                so they stack exactly (with reduced motion they sit in a
                column). The navbar's floating pill stays hidden until this
                whole section has scrolled away. */}
            <div className="absolute inset-0 flex items-end justify-center px-4 pb-[18svh]">
              <h1
                className="grid max-w-5xl gap-y-6 text-center text-[30px] font-bold leading-[1.08] tracking-[-0.04em] [text-shadow:0_2px_28px_rgba(0,0,0,0.35)] [text-wrap:balance] sm:text-[38px] lg:text-[44px]"
                style={{ fontFamily: "var(--font-display, 'Montserrat', sans-serif)" }}
              >
                <span className="sr-only">{TITLE}</span>
                {SLIDE_WORDS.map((words, i) => {
                  const { lines } = SLIDES[i];
                  return (
                    <span
                      key={lines.join(" ")}
                      aria-hidden
                      className={`block ${reducedMotion ? "" : "[grid-area:1/1] self-center"}`}
                    >
                      {/* a tagline's lines run on as one line (wrapping only
                          where the screen is too narrow) */}
                      {lines.map((text, line) => (
                        <span key={text}>
                          {line > 0 && " "}
                          {words.map((w, k) =>
                            w.line !== line ? null : (
                              <React.Fragment key={w.word}>
                                {k > 0 && words[k - 1].line === line && " "}
                                {/* hidden until the scroll paints it in */}
                                <span
                                  ref={(el) => {
                                    wordRefs.current[i][k] = el;
                                  }}
                                  className={`inline-block will-change-[opacity,transform,filter] ${
                                    w.accent ? "text-lumen" : ""
                                  } ${reducedMotion ? "" : "opacity-0"}`}
                                >
                                  {w.word}
                                </span>
                              </React.Fragment>
                            )
                          )}
                        </span>
                      ))}
                    </span>
                  );
                })}
              </h1>
            </div>

            {/* scroll cue (no words): gone once scrolling has started */}
            {!reducedMotion && (
              <span
                aria-hidden
                className={`pointer-events-none absolute bottom-8 left-1/2 h-10 w-px -translate-x-1/2 overflow-hidden bg-white/25 transition-opacity duration-500 ${
                  started ? "opacity-0" : "opacity-100"
                }`}
              >
                <span className="scroll-cue absolute inset-x-0 top-0 h-3 bg-lumen" />
              </span>
            )}
          </div>
        </div>
      </div>

      {/* ── Every industry ── */}
      <div className="mx-auto flex max-w-7xl items-center gap-5 px-4 py-5 md:px-8">
        <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground sm:text-[11px]">
          Built for every industry
        </span>
        <Marquee
          duration={45}
          className="min-w-0 flex-1 [mask-image:linear-gradient(90deg,transparent,black_6%,black_94%,transparent)]"
        >
          {INDUSTRIES.map((item) => (
            <span key={item} className="flex items-center">
              <span className="whitespace-nowrap px-5 text-[13px] font-semibold text-foreground">
                {item}
              </span>
              <span className="size-1.5 shrink-0 rounded-full bg-lumen" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
};

export default HeroSection;
