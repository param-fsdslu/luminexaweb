"use client";

/**
 * Home hero: "Experience the Future. Engineered by Luminexa.", for every industry.
 *
 * Scroll flies the camera. The hero fills the screen, with the navbar lying
 * clear over it (Navbar.js looks for [data-hero-screen]), and pins while the reader
 * scrolls through a tall track, and scroll position flies a camera over a 3D
 * city at golden hour: from straight above the clouds, down through them, round
 * the towers and to rest in front of the skyline. The scene itself is
 * hero/cityScene.js (three.js), imported on demand once the page has settled.
 *
 * The scene's opening view is also a real <picture> (POSTER), so the hero is
 * complete before any 3D loads; the canvas then fades in over it. The poster
 * is all there is with prefers-reduced-motion (the track collapses too), with
 * the browser's data saver on, or where WebGL isn't available.
 *
 * (The VR headset film that played here before is still in
 * /public/assets/hero/film, unused.)
 *
 * An opening title sits in the centre of the first view. Three more, each with
 * a short line under it, then take turns beside the city (under it on phones):
 * their words fade in and out one by one as the reader scrolls. The titles are aria-hidden; the <h1>'s
 * accessible text (TITLE) says what Luminexa does, for screen readers and search.
 * With reduced motion they are all simply shown, together.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { getImageProps } from "next/image";
import { ArrowUpRight } from "lucide-react";
import { revealed } from "@/lib/revealed";

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (t) => t * t * (3 - 2 * t);

/* The scene's first frame, rendered from it: a wide one, and a square one for
   portrait screens. Re-render both if the first of cityScene's SHOTS, the
   lights or the materials change. */
const POSTER = { wide: "/assets/hero/city/poster.webp", tall: "/assets/hero/city/poster-tall.webp" };
const PORTRAIT = "(max-aspect-ratio: 1/1)";

/* The titles, one per slide, in scroll order, line by line: white, with
   the `accent` words in lime, and the `quote` under each. On a wide screen a slide sits on its `side`,
   and cityScene slides the picture towards the other; on a portrait
   screen, under it. `from`–`to` is where a slide is fully shown, as progress
   through the hero (0–1). Its words fade in one after another over the REVEAL
   before `from`, and out again, in the same order, over the REVEAL after `to`.
   The first is there from the start, in the centre (the loading screen's clouds
   clear to it, see .opening-word in loader/opening.js), and leaves with the first
   bit of scrolling; the last stays to the end (to: 1). */
const SLIDES = [
  {
    lines: ["Where Tomorrow", "Takes Shape."],
    accent: ["Tomorrow"],
    quote: "Engineering possibilities beyond imagination.",
    side: "center",
    from: 0,
    to: 0.01,
  },
  {
    lines: ["Experience the Future.", "Engineered by Luminexa."],
    accent: ["Luminexa."],
    quote: "Creating intelligent technologies for an evolving world.",
    side: "left",
    from: 0.21,
    to: 0.31,
  },
  {
    lines: ["Where Innovation", "Meets Reality."],
    accent: ["Reality."],
    quote: "Bridging the physical and digital worlds.",
    side: "right",
    from: 0.53,
    to: 0.66,
  },
  {
    lines: ["Engineering Beyond", "Boundaries."],
    accent: ["Boundaries."],
    quote: "Redefining what\u2019s possible through technology.",
    side: "left",
    from: 0.93,
    to: 1,
  },
];
/* The <h1>'s text for screen readers and search: what Luminexa does. The
   titles above are the visual (aria-hidden) layer of the same heading. */
const TITLE = "Interactive Mapping, 360° Virtual Tours & Immersive Technology Solutions";
/* each slide's words, in reading order, with the line each one sits on */
const SLIDE_WORDS = SLIDES.map((s) =>
  s.lines.flatMap((text, line) =>
    text.split(" ").map((word) => ({ word, line, accent: s.accent.includes(word) }))
  )
);
/* progress a slide's words take to all come in (or go out) */
const REVEAL = 0.1;
/* progress one word takes to fade */
const WORD_FADE = 0.045;
/* how far (px) a word travels as it fades: up from below in, up and away out */
const WORD_SHIFT = 18;
/* how soft (px of blur) a word is when fully faded */
const WORD_BLUR = 8;

/* The hero has no hard bottom edge. As it leaves, thin cloud closes in from
   every side, as in the opening view, and a shade in the page's own colour
   climbs from its foot, so the city dissolves into the page. Times are in
   screens of scrolling, from where the hero lets go: `lead` before it, over the
   next `spread`. */
const FADE = { lead: 0.15, spread: 0.5 };
const CLOUDS = { lead: 0.3, spread: 0.75 };
/* Two layers of the same picture (clear in the middle), the second turned round.
   Each comes in from outside the frame, `from` times its size, up to `opacity`. */
const CLOUD_IMAGE = { wide: "/assets/hero/city/clouds-wide.webp", tall: "/assets/hero/city/clouds-tall.webp" };
const CLOUD_LAYERS = [
  { from: 1.5, opacity: 0.55, drift: 34, turned: false },
  { from: 1.9, opacity: 0.4, drift: 46, turned: true },
];
const FADE_SHADE = `linear-gradient(to top, ${[
  [100, 0],
  [94, 12],
  [78, 27],
  [54, 44],
  [30, 61],
  [11, 79],
  [0, 100],
]
  .map(([alpha, at]) => `color-mix(in srgb, var(--background) ${alpha}%, transparent) ${at}%`)
  .join(", ")})`;

/* The poster, picked by the browser: the square render on portrait screens. */
function Poster() {
  const common = { alt: "", fill: true, sizes: "100vw", priority: true };
  const { props: tall } = getImageProps({ ...common, src: POSTER.tall });
  const { props: wide } = getImageProps({ ...common, src: POSTER.wide });
  return (
    <picture>
      <source media={PORTRAIT} srcSet={tall.srcSet} sizes={tall.sizes} />
      <img {...wide} alt="" className="object-cover" />
    </picture>
  );
}

const HeroSection = () => {
  const trackRef = useRef(null);
  const stickyRef = useRef(null);
  const canvasRef = useRef(null);
  const sceneRef = useRef(null);
  const progress = useRef(0);
  const startedRef = useRef(false);
  /* wordRefs.current[slide][word]; the quote comes last, as if one more word
     (and in the opening, the button after it) */
  const wordRefs = useRef(SLIDES.map(() => []));
  const fadeRef = useRef(null);
  const titlesRef = useRef(null);
  const cloudRefs = useRef([]);
  // the shade behind each slide on a wide screen
  const shadeRefs = useRef([]);

  const [reducedMotion, setReducedMotion] = useState(false);
  const [started, setStarted] = useState(false);
  // the 3D scene has drawn its first frame
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  /* Every tagline word's fade for the current progress: within a slide the
     words come in one after another, and leave in the same order. */
  const paintSlides = useCallback(() => {
    const p = progress.current;
    wordRefs.current.forEach((words, i) => {
      const { from, to } = SLIDES[i];
      const n = SLIDE_WORDS[i].length + 1;
      const shade = shadeRefs.current[i];
      if (shade) {
        shade.style.opacity = String(
          Math.min(smooth(clamp01((p - from + REVEAL) / REVEAL)), smooth(clamp01((to + REVEAL - p) / REVEAL)))
        );
      }
      const step = n > 1 ? (REVEAL - WORD_FADE) / (n - 1) : 0;
      words.forEach((el, place) => {
        if (!el) return;
        const k = Math.min(place, n - 1); // the button goes with the quote
        const inFrom = from - REVEAL + k * step;
        const outFrom = to + k * step;
        const tIn = smooth(clamp01((p - inFrom) / WORD_FADE));
        const tOut = smooth(clamp01((outFrom + WORD_FADE - p) / WORD_FADE));
        const opacity = Math.min(tIn, tOut);
        el.style.opacity = String(opacity);
        // a button that has faded away can't be pressed or tabbed to
        if (el.tagName === "A") el.style.visibility = opacity < 0.05 ? "hidden" : "";
        el.style.transform = `translate3d(0, ${((1 - tIn) - (1 - tOut)) * WORD_SHIFT}px, 0)`;
        el.style.filter = opacity > 0.99 ? "" : `blur(${((1 - opacity) * WORD_BLUR).toFixed(1)}px)`;
      });
    });
  }, []);

  /* Scroll position → progress through the pinned stretch → camera + copy. */
  useEffect(() => {
    if (reducedMotion) {
      // the stacked titles: drop anything a scroll painted before this was known
      wordRefs.current.flat().forEach((el) => {
        if (el) el.style.opacity = el.style.transform = el.style.filter = el.style.visibility = "";
      });
      if (fadeRef.current) fadeRef.current.style.transform = "";
      if (titlesRef.current) titlesRef.current.style.opacity = "";
      return undefined;
    }
    const onScroll = () => {
      const track = trackRef.current;
      const sticky = stickyRef.current;
      if (!track || !sticky) return;
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      const span = track.offsetHeight - sticky.offsetHeight;
      const scrolled = top - track.getBoundingClientRect().top;
      const p = span > 0 ? scrolled / span : 0;
      const screens = (scrolled - span) / sticky.offsetHeight;
      if (fadeRef.current) {
        fadeRef.current.style.transform = `scaleY(${clamp01((screens + FADE.lead) / FADE.spread).toFixed(4)})`;
      }
      const closing = smooth(clamp01((screens + CLOUDS.lead) / CLOUDS.spread));
      cloudRefs.current.forEach((el, i) => {
        if (!el) return;
        const { from, opacity } = CLOUD_LAYERS[i];
        el.style.display = closing > 0 ? "" : "none";
        el.style.opacity = (closing * opacity).toFixed(3);
        el.style.transform = `scale(${(from - (from - 1) * closing).toFixed(4)})`;
      });
      // the last title is gone before it would slide under the navbar
      if (titlesRef.current) titlesRef.current.style.opacity = String(1 - smooth(clamp01((screens - 0.08) / 0.24)));
      progress.current = Math.min(Math.max(p, 0), 1);
      if (!startedRef.current && progress.current > 0.01) {
        startedRef.current = true;
        setStarted(true);
      }
      sceneRef.current?.setProgress(progress.current);
      paintSlides();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [paintSlides, reducedMotion]);

  /* Bring in the 3D scene once the loading screen is over: building it takes the
     processor for a moment, and the logo would stutter. Its files come meanwhile.
     The poster stays if it can't be shown. */
  useEffect(() => {
    if (reducedMotion || navigator.connection?.saveData) return undefined;
    const abort = new AbortController();
    const timer = window.setTimeout(async () => {
      try {
        ["city.glb", "trees.bin", "cars.bin"].forEach((file) =>
          fetch(`/assets/hero/city/${file}`, { priority: "low", signal: abort.signal })
            .then((response) => response.arrayBuffer())
            .catch(() => {})
        );
        await revealed;
        if (abort.signal.aborted) return;
        const { createCityScene } = await import("./hero/cityScene");
        if (abort.signal.aborted || !canvasRef.current) return;
        const scene = await createCityScene(canvasRef.current, {
          small: window.matchMedia("(max-width: 767px)").matches,
          progress: progress.current,
          signal: abort.signal,
        });
        if (abort.signal.aborted) {
          scene.dispose();
          return;
        }
        sceneRef.current = scene;
        scene.setProgress(progress.current);
        setReady(true);
      } catch (error) {
        if (error?.name !== "AbortError") console.warn("Hero 3D scene unavailable:", error);
      }
    }, 400);
    return () => {
      abort.abort();
      window.clearTimeout(timer);
      sceneRef.current?.dispose();
      sceneRef.current = null;
      setReady(false);
    };
  }, [reducedMotion]);

  return (
    <section data-hero className="w-full">
      {/* the tall track the pinned screen scrolls through */}
      <div ref={trackRef} data-hero-screen className={`relative -mt-16 ${reducedMotion ? "" : "h-[600vh]"}`}>
        <div
          ref={stickyRef}
          /* as tall as the screen gets without a phone browser's bars, so that no
             strip opens under it as they go; the titles keep to what is always in view */
          className={`sticky top-0 min-h-[560px] ${reducedMotion ? "h-svh" : "h-lvh"}`}
        >
          <div className="relative isolate h-full overflow-hidden bg-black text-white">
            {/* the city: its poster, then the live scene over it */}
            <div className="absolute inset-0 -z-10" aria-hidden>
              <Poster />
              {!reducedMotion && (
                <canvas
                  ref={canvasRef}
                  className={`absolute inset-0 h-full w-full transition-opacity duration-700 ${
                    ready ? "opacity-100" : "opacity-0"
                  }`}
                />
              )}

              {/* a shade behind each title, coming and going with it */}
              {!reducedMotion &&
                SLIDES.map(({ side }, i) => (
                  <div
                    key={i}
                    ref={(el) => {
                      shadeRefs.current[i] = el;
                    }}
                    className={
                      side === "center"
                        ? "absolute inset-0 bg-[radial-gradient(ellipse_62%_46%_at_50%_50%,rgba(0,0,0,0.62),rgba(0,0,0,0.3)_55%,rgba(0,0,0,0)_100%)]"
                        : `absolute inset-y-0 hidden w-[68%] from-black/70 via-black/40 to-transparent opacity-0 landscape:block ${
                            side === "left" ? "left-0 bg-gradient-to-r" : "right-0 bg-gradient-to-l"
                          }`
                    }
                  />
                ))}

              {/* behind the navbar */}
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/40 to-transparent" />
              {/* cinematic vignette, then legibility low down where the
                  headline sits there */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_80%_at_50%_42%,rgba(0,0,0,0)_60%,rgba(0,0,0,0.45)_100%)]" />
              <div
                className={`absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/75 via-black/25 to-transparent ${
                  reducedMotion ? "" : "landscape:hidden"
                }`}
              />
            </div>

            {/* thin cloud closing in from all sides at the end, under the titles;
                loaded once scrolling starts */}
            {!reducedMotion &&
              started &&
              CLOUD_LAYERS.map(({ drift, turned }, i) => (
                <div
                  key={drift}
                  ref={(el) => {
                    cloudRefs.current[i] = el;
                  }}
                  aria-hidden
                  className="pointer-events-none absolute inset-0 will-change-[transform,opacity]"
                  style={{ opacity: 0 }}
                >
                  <picture className="cloud-drift absolute -inset-[4%] block" style={{ animationDuration: `${drift}s` }}>
                    <source media={PORTRAIT} srcSet={CLOUD_IMAGE.tall} />
                    {/* decoration, already small: nothing for next/image to do */}
                    <img src={CLOUD_IMAGE.wide} alt="" className={`h-full w-full object-fill ${turned ? "rotate-180" : ""}`} />
                  </picture>
                </div>
              ))}

            {/* Title slides, sharing one grid cell: the opening one in the centre,
                the others each on their own side of a wide screen and low down on
                a portrait one (with reduced motion, all of them in a grid). The
                navbar's floating pill stays hidden until this whole section has
                scrolled away. */}
            <div ref={titlesRef} className="absolute inset-x-0 top-0 h-svh min-h-[560px] px-4 landscape:px-[6%]">
              <h1
                className={`grid h-full w-full text-center text-[min(30px,6.9vw)] font-bold leading-[1.08] tracking-[-0.04em] [text-shadow:0_2px_28px_rgba(0,0,0,0.35)] [text-wrap:balance] sm:text-[38px] lg:text-[44px] ${
                  reducedMotion ? "content-end gap-x-10 gap-y-7 pb-[7svh] landscape:grid-cols-2" : ""
                }`}
                style={{ fontFamily: "var(--font-display, 'Montserrat', sans-serif)" }}
              >
                <span className="sr-only">{TITLE}</span>
                {SLIDE_WORDS.map((words, i) => {
                  const { lines, side, quote } = SLIDES[i];
                  const opening = side === "center";
                  return (
                    <span
                      key={lines.join(" ")}
                      aria-hidden
                      className={`block ${
                        reducedMotion
                          ? ""
                          : opening
                            ? /* from tablets up: the size of the other titles, on one line, its quote on one under it */
                              "self-center text-[34px] [grid-area:1/1] sm:text-[46px] md:whitespace-nowrap md:text-[38px] lg:text-[44px]"
                            : `self-end pb-[14svh] [grid-area:1/1] landscape:self-center landscape:pb-0 landscape:text-left ${
                                side === "right" ? "landscape:w-fit landscape:justify-self-end" : "landscape:w-fit landscape:justify-self-start"
                              }`
                      }`}
                    >
                      {lines.map((text, line) => (
                        <span key={text} className={opening && !reducedMotion ? "block md:inline" : "block"}>
                          {line > 0 && " "}
                          {words.map((w, k) =>
                            w.line !== line ? null : (
                              <React.Fragment key={w.word}>
                                {k > 0 && words[k - 1].line === line && " "}
                                {/* hidden until the scroll paints it in, but for the opening */}
                                <span
                                  ref={(el) => {
                                    (wordRefs.current[i] ??= [])[k] = el;
                                  }}
                                  style={opening ? { "--word": k } : undefined}
                                  className={`${opening ? "opening-word " : ""}inline-block will-change-[opacity,transform,filter] ${
                                    w.accent ? "text-lumen" : ""
                                  } ${reducedMotion || opening ? "" : "opacity-0"}`}
                                >
                                  {w.word}
                                </span>
                              </React.Fragment>
                            )
                          )}
                        </span>
                      ))}
                      <span
                        ref={(el) => {
                          (wordRefs.current[i] ??= [])[words.length] = el;
                        }}
                        style={opening ? { "--word": words.length } : undefined}
                        className={`${opening ? "opening-word " : ""}mx-auto max-w-[330px] text-[15px] font-normal italic leading-[1.5] tracking-normal text-white/90 will-change-[opacity,transform,filter] sm:max-w-[400px] sm:text-[18px] lg:text-[20px] ${
                          opening ? "mt-1.5 sm:mt-2" : "mt-3 sm:mt-4"
                        } ${
                          reducedMotion ? "hidden sm:block" : opening ? "block md:max-w-none" : `block opacity-0 landscape:mx-0 ${
                                /* as wide as the title, so both end as far from the edge as the left ones begin */
                                side === "right" ? "landscape:w-0 landscape:min-w-full" : ""
                              }`
                        }`}
                      >
                        {quote}
                      </span>
                    </span>
                  );
                })}
              </h1>

              {/* Under the opening title, and gone with it. Outside the <h1>, whose
                  titles are aria-hidden; each offset is half that title's height at
                  its size, and a gap. The top bar's own button only shows with its
                  menu open (Navbar.js). */}
              <Link
                href="/getstarted"
                ref={(el) => {
                  wordRefs.current[0][SLIDE_WORDS[0].length + 1] = el;
                }}
                style={{ "--word": SLIDE_WORDS[0].length }}
                className={`opening-word group absolute inset-x-0 mx-auto flex h-12 w-fit items-center gap-2 rounded-full bg-lumen px-6 text-[15px] font-semibold text-lumen-foreground outline-offset-4 will-change-[opacity,transform,filter] focus-visible:!outline-2 focus-visible:!outline-white ${
                  reducedMotion ? "top-20" : "top-[calc(50%+80px)] sm:top-[calc(50%+98px)] md:top-[calc(50%+56px)] lg:top-[calc(50%+63px)]"
                }`}
              >
                Get Started
                <ArrowUpRight
                  aria-hidden
                  strokeWidth={2.6}
                  className="size-[18px] transition-[rotate] duration-300 group-hover:rotate-45 motion-reduce:transition-none"
                />
              </Link>
            </div>

            {/* the bottom edge, dissolving into the page */}
            <div
              ref={fadeRef}
              aria-hidden
              className={`pointer-events-none absolute inset-x-0 -bottom-px origin-bottom ${
                reducedMotion ? "h-[6svh]" : "h-[50%] [transform:scaleY(0)] will-change-transform"
              }`}
              style={{ backgroundImage: FADE_SHADE }}
            />

            {/* scroll cue (no words): gone once scrolling has started */}
            {!reducedMotion && (
              <span
                aria-hidden
                className={`pointer-events-none absolute left-1/2 top-[calc(100svh-4.5rem)] [@media(max-height:500px)]:hidden h-10 w-px -translate-x-1/2 overflow-hidden bg-white/25 transition-opacity duration-500 ${
                  started ? "opacity-0" : "opacity-100"
                }`}
              >
                <span className="scroll-cue absolute inset-x-0 top-0 h-3 bg-lumen" />
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
