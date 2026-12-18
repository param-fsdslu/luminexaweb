"use client";

/**
 * Home · process — "From brief to launch, one clear route."
 *
 * A clean white panel (inset like the hero's film frame) read as you scroll:
 *   - left, pinned on large screens: the heading, and a big solid counter for
 *     the step in focus ("03 / 06") over a six-part progress bar;
 *   - right: the six steps as editorial rows on a vertical rail, their titles
 *     a step below the section heading. The step crossing the middle of the
 *     screen is in focus (the others dim), the rail fills up to it, and its
 *     node lights lime: the only lime here (the panel itself is plain), with
 *     lines and the counter in ink.
 *
 * Everything is driven from one scroll handler that reads positions directly,
 * so the content is always rendered and visible: nothing waits on an
 * IntersectionObserver or an animation frame to appear. Without JS the first
 * step is simply the one in focus.
 */

import React, { useCallback, useEffect, useRef, useState } from "react";
import { displayThinItalic } from "@/components/services/displayFonts";

/* -------------------------------------------------------------------------- */
/*  Real delivery process                                                      */
/* -------------------------------------------------------------------------- */
const steps = [
  {
    title: "Discover",
    tag: "Workshops · Research",
    description:
      "We dig into your goals, users, and market — so every decision after this is grounded in what actually matters.",
  },
  {
    title: "Strategize",
    tag: "Roadmap · Architecture",
    description:
      "We map the solution: scope, architecture, milestones, and the fastest route from idea to measurable impact.",
  },
  {
    title: "Design",
    tag: "UI/UX · Prototypes",
    description:
      "Interfaces, 3D scenes, and interactions are prototyped early — you see and feel the product before a line of code.",
  },
  {
    title: "Build",
    tag: "Sprints · Weekly demos",
    description:
      "Agile sprints with weekly demos. AR, AI, mapping, or web — engineered for performance and scale from day one.",
  },
  {
    title: "Launch",
    tag: "QA · Deployment",
    description:
      "Hardened, tested, and deployed. We handle infrastructure, analytics, and a smooth, zero-drama go-live.",
  },
  {
    title: "Evolve",
    tag: "Support · Optimization",
    description:
      "Post-launch we monitor, optimize, and iterate — your product keeps getting faster, smarter, and sharper.",
  },
];

const DISPLAY = {
  fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
  letterSpacing: "-0.03em",
};

const pad = (n) => String(n).padStart(2, "0");

/* where, down the viewport, a step comes into focus */
const FOCUS_LINE = 0.55;

export default function WorkingSection() {
  const [active, setActive] = useState(0);
  const listRef = useRef(null);
  const railRef = useRef(null);
  const fillRef = useRef(null);
  const rowRefs = useRef([]);
  const nodeRefs = useRef([]);

  /* Focus, rail length and rail fill, all from the rows' current positions. */
  const update = useCallback(() => {
    const list = listRef.current;
    const rail = railRef.current;
    const fill = fillRef.current;
    const nodes = nodeRefs.current;
    if (!list || !rail || !fill || !nodes[0] || !nodes[steps.length - 1]) return;

    const line = window.innerHeight * FOCUS_LINE;
    let focus = 0;
    rowRefs.current.forEach((row, i) => {
      if (row && row.getBoundingClientRect().top < line) focus = i;
    });
    setActive(focus);

    // the rail runs from the first node to the last one
    const listTop = list.getBoundingClientRect().top;
    const centre = (el) => {
      const r = el.getBoundingClientRect();
      return r.top + r.height / 2;
    };
    const start = centre(nodes[0]);
    const length = centre(nodes[steps.length - 1]) - start;
    for (const el of [rail, fill]) {
      el.style.top = `${start - listTop}px`;
      el.style.height = `${length}px`;
    }
    const filled = length > 0 ? Math.min(Math.max((line - start) / length, 0), 1) : 0;
    fill.style.transform = `scaleY(${filled})`;
  }, []);

  useEffect(() => {
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [update]);

  return (
    <section className="w-full px-2 py-10 sm:px-3 md:px-4 md:py-14">
      {/* `overflow-clip`, not `overflow-hidden`: a hidden overflow would make
          this the scroll container and stop the left column from pinning */}
      <div className="relative overflow-clip rounded-[22px] bg-white text-foreground sm:rounded-[28px]">
        {/* Inside the 16px inset, max-w-[1248px] px-4 lands the content on the
            home sections' max-w-7xl px-8 edge. */}
        <div className="relative mx-auto max-w-[1248px] px-4 py-16 md:py-24 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* ================= LEFT · pinned ================= */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 className="text-[30px] font-bold leading-[1.08] sm:text-[38px] lg:text-[44px]" style={DISPLAY}>
              From brief to launch,
              <br />
              <span className={`${displayThinItalic.className} tracking-[-0.03em] text-foreground/80`}>
                one clear route.
              </span>
            </h2>
            <p className="mt-5 max-w-[340px] text-[13.5px] leading-relaxed text-muted-foreground">
              Six steps, one straight line. Every engagement runs the same
              disciplined path — from the first workshop to continuous
              optimization.
            </p>

            {/* counter for the step in focus */}
            <div className="mt-14 hidden lg:block" aria-hidden>
              <div className="flex items-end gap-4">
                <div className="relative h-[168px] w-[230px] overflow-hidden">
                  {steps.map((step, i) => (
                    <span
                      key={step.title}
                      className={`absolute inset-x-0 bottom-0 text-[168px] font-extrabold leading-[0.8] text-foreground transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        i === active
                          ? "translate-y-0 opacity-100"
                          : i < active
                            ? "-translate-y-10 opacity-0"
                            : "translate-y-10 opacity-0"
                      }`}
                      style={{ ...DISPLAY, letterSpacing: "-0.06em" }}
                    >
                      {pad(i + 1)}
                    </span>
                  ))}
                </div>
                <div className="pb-2">
                  <div className="text-[13px] font-semibold text-muted-foreground" style={DISPLAY}>
                    / {pad(steps.length)}
                  </div>
                  <div className="mt-1 text-[18px] font-bold text-foreground" style={DISPLAY}>
                    {steps[active].title}
                  </div>
                </div>
              </div>

              <div className="mt-8 flex max-w-[340px] gap-1.5">
                {steps.map((step, i) => (
                  <span
                    key={step.title}
                    className={`h-[3px] flex-1 rounded-full transition-colors duration-500 ${
                      i <= active ? "bg-foreground" : "bg-foreground/12"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* ================= RIGHT · the route ================= */}
          <ol ref={listRef} className="relative mt-12 lg:mt-0">
            {/* rail, and its fill (both placed by `update`) */}
            <span ref={railRef} aria-hidden className="absolute left-[10px] w-[2px] rounded-full bg-foreground/10" />
            <span
              ref={fillRef}
              aria-hidden
              className="absolute left-[10px] w-[2px] origin-top rounded-full bg-foreground"
              style={{ transform: "scaleY(0)" }}
            />

            {steps.map((step, i) => {
              const state = i === active ? "focus" : i < active ? "done" : "next";
              return (
                <li
                  key={step.title}
                  ref={(el) => {
                    rowRefs.current[i] = el;
                  }}
                  className={`relative py-10 pl-12 transition-opacity duration-500 md:py-14 md:pl-16 ${
                    i > 0 ? "border-t border-foreground/[0.08]" : ""
                  } ${state === "focus" ? "opacity-100" : "opacity-40 lg:opacity-30"}`}
                >
                  {/* node on the rail, level with the step label */}
                  <span
                    ref={(el) => {
                      nodeRefs.current[i] = el;
                    }}
                    aria-hidden
                    className={`absolute left-[11px] top-[calc(2.5rem+8px)] size-[12px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[background-color,box-shadow] duration-500 md:top-[calc(3.5rem+8px)] ${
                      state === "next"
                        ? "bg-white shadow-[inset_0_0_0_2px_rgba(8,8,8,0.22)]"
                        : state === "focus"
                          ? "bg-lumen shadow-[0_0_0_7px_rgba(200,246,60,0.45)]"
                          : "bg-foreground"
                    }`}
                  />

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-[11px] font-semibold uppercase leading-4 tracking-[0.16em]">
                    <span className="text-foreground">Step {pad(i + 1)}</span>
                    <span className="text-muted-foreground">{step.tag}</span>
                  </div>
                  <h3 className="mt-3 text-[22px] font-bold leading-tight sm:text-[26px] lg:text-[30px]" style={DISPLAY}>
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-[480px] text-[14px] leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
