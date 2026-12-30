"use client";

/**
 * Home · PropTech — "Transforming real estate with next-gen PropTech.", told
 * over a city.
 *
 * The section holds the screen while the reader scrolls. It opens on the whole
 * city from above (components/skyline, the same one that ends the page in the
 * footer), edge to edge and without a word. Then clouds close over one half
 * and the pitch slides in there, on plain white; for each capability after it
 * clouds and text change sides, while the camera flies on over the city. Last,
 * the clouds open on the whole city again, with the closing line and its call
 * to action in the middle. Below lg there is no room for sides: the clouds
 * close from the bottom and the texts take turns there.
 *
 * Text and picture both trail the scroll a little, at the same pace (FOLLOW),
 * so a text is only ever seen where the clouds are closed (the closing line
 * brings its own bit of cloud). What moves with the
 * scroll is set straight on the elements, not through React state.
 */

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FOLLOW, SkylineSpot } from "@/components/skyline/SkylineLayer";
import { displayThinItalic } from "@/components/services/displayFonts";
import { INNER, PAD, THEME } from "@/components/services/editorial/shell";

const CAPABILITIES = [
  {
    title: "Interactive site plans",
    description: "Tap any plot or unit for size, price, availability and documents.",
  },
  {
    title: "3D digital twins",
    description: "Photoreal towers and future phases, explorable before they're built.",
  },
  {
    title: "360° virtual tours",
    description: "Walk show flats and amenities remotely, on any device.",
  },
];
/* the stops of the scroll: the whole city, the pitch, each capability, the close */
const STEPS = CAPABILITIES.length + 2;
const isLeft = (stop) => stop % 2 === 1;
/* at the first and the last the whole city shows, side to side */
const isOpen = (stop) => stop === 0 || stop === STEPS;

/* where the camera is at each stop; it always turns the same way */
const STOPS = [
  { x: 0, y: 0, z: -100, dist: 4300, heading: 0, pitch: 74, fov: 32, mist: 1, depth: 4500, ground: 0, opacity: 0.94, rich: 1 },
  { x: -350, z: 450, dist: 3000, heading: 22, pitch: 64 },
  { x: -250, z: 250, dist: 2600, heading: 44, pitch: 58 },
  // down among the towers, for the digital twins
  { x: -100, y: 50, z: 70, dist: 760, heading: 66, pitch: 26, depth: 1500 },
  { x: 150, y: 0, z: -150, dist: 2300, heading: 88, pitch: 52, depth: 4500 },
  { x: 0, z: -100, dist: 3900, heading: 110, pitch: 72 },
];
const viewsWith = (aside) => STOPS.map((view, i) => ({ at: i / STEPS, ...view, aside: aside(i) }));
const WIDE_VIEWS = viewsWith((i) => (isOpen(i) ? 0 : isLeft(i) ? -0.12 : 0.12));
const TALL_VIEWS = viewsWith(() => 0);

/* the clouds stay as they are for a while round every stop, and change between */
const HOLD = 0.3;
const cloudsWith = (sides) =>
  STOPS.flatMap((_, i) => [
    { at: (i - HOLD) / STEPS, ...sides(i) },
    { at: (i + HOLD) / STEPS, ...sides(i) },
  ]);
const OPEN = [-0.5, 0.26];
const CLOSED = [0.44, 0.26];
const EDGE = [0, 0.2];
const WIDE_CLOUDS = cloudsWith((i) => ({
  left: !isOpen(i) && isLeft(i) ? CLOSED : OPEN,
  right: !isOpen(i) && !isLeft(i) ? CLOSED : OPEN,
  top: EDGE,
  bottom: EDGE,
}));
const TALL_CLOUDS = cloudsWith((i) => ({ top: EDGE, bottom: isOpen(i) ? EDGE : [0.5, 0.22] }));

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (t) => t * t * (3 - 2 * t);

const TITLE = "font-[family-name:var(--im-display)] font-bold";
const THIN = `${displayThinItalic.className} tracking-[-0.03em] text-foreground/80`;
const COPY = "mt-3 text-[15px] leading-[1.6] text-[var(--im-muted)] lg:mt-5 lg:text-[18px]";

/* white, thinning out evenly to nothing before its box ends */
const CLOUD =
  "radial-gradient(closest-side, rgb(255 255 255 / 0.94) 0%, rgb(255 255 255 / 0.9) 38%, rgb(255 255 255 / 0.62) 60%, rgb(255 255 255 / 0.24) 80%, rgb(255 255 255 / 0) 100%)";

/* the capabilities are numbered, on lime */
const Step = ({ n }) => (
  <span className="mb-4 inline-flex size-10 items-center justify-center rounded-full bg-lumen text-[14px] font-semibold tabular-nums text-lumen-foreground lg:mb-5 lg:size-12 lg:text-[16px]">
    {String(n).padStart(2, "0")}
  </span>
);

/* one text, on its side of the screen */
const Panel = ({ stop, set, children }) => (
  <div
    ref={set}
    className={`absolute inset-x-0 top-0 flex h-svh items-end pb-28 opacity-0 lg:items-center lg:pb-10 ${PAD}`}
    style={{ visibility: "hidden" }}
  >
    <div className={`${INNER} flex h-[calc(50svh-7rem)] w-full items-center lg:h-auto ${isLeft(stop) ? "" : "lg:justify-end"}`}>
      <div className="w-full max-w-[520px] lg:max-w-[460px]">{children}</div>
    </div>
  </div>
);

export default function MainProduct() {
  const track = useRef(null);
  const panels = useRef([]);

  useEffect(() => {
    const el = track.current;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = 0;
    let now = null;
    const way = () => {
      const { top, height } = el.getBoundingClientRect();
      return clamp01(-top / Math.max(height - el.firstElementChild.offsetHeight, 1)) * STEPS;
    };
    const place = () => {
      panels.current.forEach((panel, i) => {
        if (!panel) return;
        const off = now - (i + 1); // how far from this text's stop, in stops
        const shown = 1 - smooth(clamp01((Math.abs(off) - 0.24) / 0.17));
        const from = isOpen(i + 1) || window.innerWidth < 1024 ? 0 : isLeft(i + 1) ? -1 : 1;
        panel.style.visibility = shown > 0.01 ? "visible" : "hidden";
        panel.style.opacity = shown;
        panel.style.transform = still ? "" : `translate3d(${from * (1 - shown) * 70}px, ${from ? 0 : (1 - shown) * 16}px, 0)`;
      });
    };
    const tick = (time) => {
      const want = way();
      const dt = Math.min((time - last) / 1000, 0.1);
      last = time;
      const next = now === null || still ? want : now + (want - now) * (1 - Math.exp(-FOLLOW * dt));
      const settled = Math.abs(want - next) < 0.002 ? want : next;
      if (settled !== now) {
        now = settled;
        place();
      }
      frame = requestAnimationFrame(tick);
    };
    const near = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    });
    near.observe(el);
    return () => {
      near.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const set = (i) => (node) => {
    panels.current[i] = node;
  };

  return (
    <section
      id="proptech"
      aria-labelledby="proptech-title"
      ref={track}
      data-skyline-track
      className="relative mt-16 h-[520vh] font-[family-name:var(--im-body)] text-[var(--im-ink)] antialiased"
      style={THEME}
    >
      {/* as tall as the screen gets without a phone browser's bars, so that no strip
          opens under it as they go; the texts keep to what is always in view */}
      <div className="sticky top-0 h-lvh overflow-hidden">
        <SkylineSpot
          along="track"
          className="absolute inset-0 hidden lg:block"
          soft={[0, 0, 0, 0]}
          clouds={WIDE_CLOUDS}
          views={WIDE_VIEWS}
        />
        <SkylineSpot
          along="track"
          className="absolute inset-0 lg:hidden"
          soft={[0, 0, 0, 0]}
          clouds={TALL_CLOUDS}
          views={TALL_VIEWS}
        />

        <Panel stop={1} set={set(0)}>
          <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-[var(--im-muted)]">
            PropTech
          </span>
          <h2
            id="proptech-title"
            className={`mt-3 text-[30px] leading-[1.08] tracking-[-0.04em] sm:text-[38px] lg:mt-4 lg:text-[44px] ${TITLE}`}
          >
            Transforming real estate with{" "}
            <span className={`${THIN} whitespace-nowrap`}>next-gen PropTech.</span>
          </h2>
          <p className={`max-w-[420px] ${COPY}`}>
            One platform for developers and brokers, so buyers explore,
            shortlist and enquire before they ever visit the site.
          </p>
        </Panel>

        {CAPABILITIES.map(({ title, description }, i) => (
          <Panel key={title} stop={i + 2} set={set(i + 1)}>
            <Step n={i + 1} />
            <h3 className={`text-[26px] leading-[1.1] tracking-[-0.03em] sm:text-[32px] lg:text-[38px] ${TITLE}`}>
              {title}
            </h3>
            <p className={`max-w-[400px] ${COPY}`}>{description}</p>
          </Panel>
        ))}

        {/* the closing line, in the middle, on a soft bit of cloud */}
        <div
          ref={set(STEPS - 1)}
          className={`absolute inset-0 flex items-center justify-center pb-10 text-center opacity-0 ${PAD}`}
          style={{ visibility: "hidden" }}
        >
          <div className="relative">
            <div
              aria-hidden
              className="absolute -inset-x-24 -inset-y-28 lg:-inset-x-64 lg:-inset-y-36"
              style={{ background: CLOUD }}
            />
            <div className="relative">
              <h3 className={`text-[30px] leading-[1.08] tracking-[-0.04em] sm:text-[38px] lg:text-[44px] ${TITLE}`}>
                One platform for
                <br />
                <span className={`${THIN} whitespace-nowrap`}>every launch.</span>
              </h3>
              <Link
                href="/contact-us"
                className="mt-6 inline-flex w-fit items-center gap-1.5 rounded-full bg-lumen px-5 py-2.5 text-[14px] font-semibold text-lumen-foreground transition-colors hover:bg-lumen/90 lg:mt-8"
              >
                Book a demo
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
