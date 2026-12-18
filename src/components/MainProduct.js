"use client";

/**
 * Home · PropTech — "Transforming real estate with next-gen PropTech."
 *
 * One pinned, horizontally scrolling row. The stage holds the screen while
 * the reader scrolls down, and the row slides left at the same pace, so the
 * page reads sideways: the pitch (heading, one line of copy, a call to
 * action), then a card for each of three PropTech capabilities, then a wider
 * closing card with a call to action. The four cards share one height, and
 * each is a step wider than the one before, building to the close.
 *
 * The pitch is as tall as the cards: heading and copy along the cards'
 * tops, and along their bottoms a numbered index of the four cards, each a
 * button that scrolls the row to its card; the card in view keeps its row
 * dark while the others step back.
 *
 * Every card is a full-bleed real photo with its text laid over the bottom,
 * the same frame, fade and type as the What's New cards above it (rounded
 * 28px, black-to-clear gradient, white display title, softer white copy).
 * The only motion besides the slide is each photo drifting a little inside
 * its frame, for depth. The photos are in full colour. Under the row a
 * counter and a hairline track
 * progress.
 *
 * Everything the scroll moves is set straight on the elements, not through
 * React state; only the counter changes state, once per card. With
 * prefers-reduced-motion nothing pins: the row is a plain horizontal scroller
 * with snap points.
 *
 * Images in /assets/proptech, all from Pixabay (Pixabay Content License,
 * free for commercial use), at 1280px:
 *   township-aerial   planned township, towers and red-roofed villas #7691774
 *   show-flat-living  staged living room, sand sofa and black table #9053405
 *   tower-modular     white modular residential tower against the sky #2179337
 *   new-homes-aerial  new homes along a road at golden hour, aerial #8188179
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { displayThinItalic } from "@/components/services/displayFonts";

const DISPLAY = { fontFamily: "var(--font-display, 'Montserrat', sans-serif)" };
const EASE = [0.22, 1, 0.36, 1];

/* the capabilities, one card each; `pos` keeps the subject in frame
   when the landscape photo is cropped to the card. `size`: the card's width
   and the photo's `sizes` (the photo is ~18% wider than its card, so it can
   drift) */
const SLIDES = [
  {
    title: "Interactive site plans",
    description:
      "Tap any plot or unit for size, price, availability and documents.",
    image: {
      src: "/assets/proptech/township-aerial.webp",
      alt: "Aerial view of a planned township: apartment towers, rows of red-roofed villas and a pool among the trees",
      pos: "45% 50%",
    },
    // the narrowest
    size: {
      box: "w-[80vw] sm:w-[56vw] md:w-[42vw] lg:w-[34vw] xl:w-[460px]",
      sizes: "(max-width: 640px) 96vw, (max-width: 1024px) 50vw, 550px",
    },
  },
  {
    title: "3D digital twins",
    description:
      "Photoreal towers and future phases, explorable before they're built.",
    image: {
      src: "/assets/proptech/tower-modular.webp",
      alt: "A white modular residential tower, its stacked blocks set against a pale sky",
      pos: "50% 62%",
    },
    // a step wider
    size: {
      box: "w-[84vw] sm:w-[64vw] md:w-[50vw] lg:w-[42vw] xl:w-[580px]",
      sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 690px",
    },
  },
  {
    title: "360° virtual tours",
    description: "Walk show flats and amenities remotely, on any device.",
    image: {
      src: "/assets/proptech/show-flat-living.webp",
      alt: "A staged show-flat living room: a sand-coloured sofa, a round black table and an olive tree by the window",
      pos: "50% 60%",
    },
    // wider again
    size: {
      box: "w-[88vw] sm:w-[72vw] md:w-[58vw] lg:w-[52vw] xl:w-[720px]",
      sizes: "(max-width: 640px) 100vw, (max-width: 1024px) 70vw, 850px",
    },
  },
];
/* the capabilities and the closing card */
const CLOSING = {
  title: "One platform for every launch",
  src: "/assets/proptech/new-homes-aerial.webp",
  alt: "Aerial view of new homes going up along a road at golden hour, with fields and a town beyond",
  pos: "50% 55%",
};
const TOTAL = SLIDES.length + 1;
/* the index rows: each card's title */
const INDEX = [...SLIDES.map((s) => ({ title: s.title })), { title: CLOSING.title }];
const pad2 = (v) => String(v).padStart(2, "0");
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

/* legibility from the bottom, as on the What's New cards */
const Shade = () => (
  <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
);

const MainProduct = () => {
  const reducedPref = useReducedMotion();
  const reduced = !!reducedPref;

  const track = useRef(null);
  const stage = useRef(null);
  const row = useRef(null);
  const parallax = useRef([]);
  const geoRef = useRef(null);
  const reducedRef = useRef(reduced);
  reducedRef.current = reduced;

  const [geo, setGeo] = useState(null); // { vw, distance, cards: [{ left, width }] }
  const [active, setActive] = useState(0);
  const [near, setNear] = useState(false);

  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start start", "end end"],
  });

  /* the row's place for progress p, and everything that follows from it */
  const update = useCallback((p) => {
    const g = geoRef.current;
    if (!g || reducedRef.current || !row.current) return;
    const x = -p * g.distance;
    row.current.style.transform = `translate3d(${x}px, 0, 0)`;

    /* each card's photo drifts inside its frame, by how far the card is from
       the middle of the screen, never past the photo's spare width; the
       nearest card sets the counter */
    const mid = g.vw / 2 - x;
    let best = 0;
    let bestOff = Infinity;
    g.cards.forEach((c, i) => {
      const off = c.left + c.width / 2 - mid;
      const el = parallax.current[i];
      const lim = c.width * 0.08;
      if (el) el.style.transform = `translate3d(${clamp(-off * 0.06, -lim, lim)}px, 0, 0)`;
      if (Math.abs(off) < bestOff) {
        bestOff = Math.abs(off);
        best = i;
      }
    });
    setActive((a) => (a === best ? a : best));
  }, []);

  useMotionValueEvent(scrollYProgress, "change", update);

  /* the index: scroll the page (or, with reduced motion, the row) until
     card i sits where the pitch starts */
  const jumpTo = useCallback((i) => {
    const g = geoRef.current;
    const r = row.current;
    const t = track.current;
    if (!g || !r || !t || !g.cards[i]) return;
    const left = g.cards[i].left - (parseFloat(getComputedStyle(r).paddingLeft) || 0);
    if (reducedRef.current) {
      r.scrollTo({ left, behavior: "smooth" });
      return;
    }
    const p = clamp(left / Math.max(g.distance, 1), 0, 1);
    const top = t.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + p * (t.offsetHeight - window.innerHeight), behavior: "smooth" });
  }, []);

  /* how far the row travels, and where each card sits in it */
  useEffect(() => {
    const r = row.current;
    const s = stage.current;
    if (!r || !s) return;
    const measure = () => {
      const g = {
        vw: s.clientWidth,
        distance: Math.max(r.offsetWidth - s.clientWidth, 0),
        cards: [...r.querySelectorAll("[data-card]")].map((el) => ({
          left: el.offsetLeft,
          width: el.offsetWidth,
        })),
      };
      geoRef.current = g;
      setGeo(g);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(r);
    ro.observe(s);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (reduced) {
      if (row.current) row.current.style.transform = "";
      parallax.current.forEach((el) => el && (el.style.transform = ""));
      return;
    }
    update(scrollYProgress.get());
  }, [geo, reduced, update, scrollYProgress]);

  /* the cards' photos load as the section comes near, not as each slides in */
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const card =
    "group relative isolate flex h-full max-h-[640px] shrink-0 snap-start flex-col justify-end overflow-hidden rounded-[28px] bg-black text-white";

  /* a photo filling its card, a little wider than the card so it can drift */
  const photo = (i, src, alt, pos, sizes) => (
    <div
      ref={(el) => {
        parallax.current[i] = el;
      }}
      className="absolute inset-y-0 -inset-x-[9%] -z-10 will-change-transform"
    >
      <Image
        src={src}
        alt={alt}
        fill
        loading={near ? "eager" : "lazy"}
        sizes={sizes}
        style={{ objectPosition: pos }}
        className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
      />
    </div>
  );

  return (
    <section aria-labelledby="proptech-title" className="relative w-full">
      {/* the track sets how long the row holds the screen: one screen, plus
          however far the row has to travel */}
      <div
        ref={track}
        className="relative"
        style={
          reduced
            ? undefined
            : { height: geo ? `calc(100svh + ${geo.distance}px)` : "100svh" }
        }
      >
        <div
          ref={stage}
          className={`flex flex-col overflow-clip ${
            reduced ? "relative py-14 md:py-20" : "sticky top-0 h-[100svh] pb-[116px] pt-10 md:pt-14"
          }`}
        >
          {/* ================= the row ================= */}
          <div
            ref={row}
            className={`relative flex w-max items-center gap-4 px-4 md:gap-5 md:px-[max(2rem,calc((100vw_-_80rem)/2_+_2rem))] ${
              reduced
                ? "h-[640px] w-auto snap-x snap-mandatory overflow-x-auto pb-4"
                : "min-h-0 flex-1 will-change-transform"
            }`}
          >
            {/* the pitch. From md up it is as tall as the cards: heading
                and copy along their tops, the index of cards along
                their bottoms, level with the cards' captions. On phones it is
                one block. */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="flex w-[84vw] shrink-0 snap-start flex-col justify-center self-center pr-2 sm:w-[60vw] md:h-full md:max-h-[640px] md:w-[44vw] md:justify-between md:py-8 md:pr-10 lg:w-[420px] xl:w-[460px]"
            >
              <div>
                <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  PropTech
                </span>
                <h2
                  id="proptech-title"
                  className="mt-4 text-[30px] font-bold leading-[1.08] text-foreground sm:text-[38px] lg:text-[44px]"
                  style={{ ...DISPLAY, letterSpacing: "-0.04em" }}
                >
                  Transforming real estate with{" "}
                  <span className={`${displayThinItalic.className} whitespace-nowrap tracking-[-0.03em] text-foreground/80`}>
                    next-gen PropTech.
                  </span>
                </h2>
                <p className="mt-5 max-w-[380px] text-[15px] leading-[1.65] text-muted-foreground [@media(max-height:820px)]:mt-3">
                  One platform for developers and brokers, so buyers explore,
                  shortlist and enquire before they ever visit the site.
                </p>
              </div>

              {/* the index of cards; the one in view stays dark, the
                  others step back */}
              <nav aria-label="PropTech capabilities" className="mt-8 md:mt-6">
                <ol className="border-t border-border">
                  {INDEX.map(({ title }, i) => {
                    const on = active === i;
                    return (
                      <li key={title}>
                        <button
                          type="button"
                          onClick={() => jumpTo(i)}
                          aria-current={on ? "true" : undefined}
                          className={`group/ix flex w-full items-center gap-4 border-b py-2.5 text-left text-[14px] font-semibold transition-colors duration-300 [@media(max-height:820px)]:py-1.5 ${
                            on
                              ? "border-foreground text-foreground"
                              : "border-border text-foreground/40 hover:text-foreground"
                          }`}
                        >
                          <span className="w-6 shrink-0 text-[12px] tabular-nums tracking-[0.16em]">
                            {pad2(i + 1)}
                          </span>
                          <span className="flex-1">{title}</span>
                          <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover/ix:translate-x-1" />
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>
            </motion.div>

            {/* the capabilities */}
            {SLIDES.map(({ title, description, image, size }, i) => (
              <article key={title} data-card className={`${card} ${size.box}`}>
                {photo(i, image.src, image.alt, image.pos, size.sizes)}
                <Shade />

                <div className="p-6 sm:p-8">
                  <span className="text-[12px] font-semibold tabular-nums tracking-[0.16em] text-white/60">
                    {pad2(i + 1)}
                  </span>
                  <h3
                    className="mt-2 text-[24px] font-bold leading-[1.08] sm:text-[28px]"
                    style={{ ...DISPLAY, letterSpacing: "-0.035em" }}
                  >
                    {title}
                  </h3>
                  <p className="mt-3 max-w-[380px] text-[14px] leading-relaxed text-white/75">
                    {description}
                  </p>
                </div>
              </article>
            ))}

            {/* the closing card: everything on one platform */}
            <article
              data-card
              className={`${card} w-[92vw] sm:w-[80vw] lg:w-[860px] xl:w-[900px]`}
            >
              {photo(
                SLIDES.length,
                CLOSING.src,
                CLOSING.alt,
                CLOSING.pos,
                "(max-width: 1024px) 96vw, 1060px",
              )}
              <Shade />

              <div className="flex flex-col gap-6 p-6 sm:p-8 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <span className="text-[12px] font-semibold tabular-nums tracking-[0.16em] text-white/60">
                    {pad2(TOTAL)}
                  </span>
                  <h3
                    className="mt-2 text-[26px] font-bold leading-[1.05] sm:text-[34px] lg:text-[38px]"
                    style={{ ...DISPLAY, letterSpacing: "-0.04em" }}
                  >
                    One platform for{" "}
                    <span className={`${displayThinItalic.className} tracking-[-0.03em] text-white/80`}>
                      every launch.
                    </span>
                  </h3>
                </div>
                <Link
                  href="/contact-us"
                  className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-lumen px-5 py-2.5 text-[14px] font-semibold text-lumen-foreground transition-colors hover:bg-lumen/90"
                >
                  Book a demo
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </article>
          </div>

          {/* ================= the counter and hairline ================= */}
          {!reduced && (
            <div className="mx-auto mt-6 flex w-full max-w-7xl items-center gap-5 px-4 md:px-8">
              <span className="text-[12px] font-medium tabular-nums text-foreground">
                {pad2(active + 1)}
                <span className="text-muted-foreground"> / {pad2(TOTAL)}</span>
              </span>
              <div className="relative h-px flex-1 bg-border">
                <motion.div
                  className="absolute inset-0 origin-left bg-foreground"
                  style={{ scaleX: scrollYProgress }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default MainProduct;
