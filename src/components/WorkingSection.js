"use client";

/**
 * Home · process — "From brief to launch, one clear route."
 *
 * The heading on the left with its short line beside it, over the six
 * delivery steps as cards, three to a row on large screens (two on tablets,
 * one on phones). Each card has a large solid numeral, the step's title and
 * tags, and a line of description. As the cards scroll up the screen, one of
 * them at a time turns ink with a lime numeral, moving from 01 to 06, so the
 * reader is walked through the route in order.
 *
 * One scroll handler reads the grid's position and picks that card, so the
 * steps are always rendered: without JS the first card is the ink one.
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
const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

/* The ink card moves from the first step to the last while the grid passes
   this line, measured down the viewport. */
const FOCUS_LINE = 0.7;

export default function WorkingSection() {
  const [active, setActive] = useState(0);
  const gridRef = useRef(null);

  const update = useCallback(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const { top, height } = grid.getBoundingClientRect();
    if (!height) return;
    const p = clamp01((window.innerHeight * FOCUS_LINE - top) / height);
    setActive(Math.min(steps.length - 1, Math.floor(p * steps.length)));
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
      {/* Inside the 16px inset, max-w-[1248px] px-4 lands the content on the
          home sections' max-w-7xl px-8 edge. */}
      <div className="mx-auto max-w-[1248px] px-4 py-16 md:py-24">
        {/* ================= heading ================= */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <h2 className="text-[30px] font-bold leading-[1.08] text-foreground sm:text-[38px] lg:text-[44px]" style={DISPLAY}>
            From brief to launch,
            <br />
            <span className={`${displayThinItalic.className} tracking-[-0.03em] text-foreground/80`}>
              one clear route.
            </span>
          </h2>
          <p className="max-w-[400px] text-[14px] leading-relaxed text-muted-foreground lg:pb-1.5">
            Six steps, one straight line. Every engagement runs the same
            disciplined path, from the first workshop to continuous
            optimization.
          </p>
        </div>

        {/* ================= the steps ================= */}
        <ol ref={gridRef} className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
          {steps.map((step, i) => {
            const ink = i === active;
            return (
              <li
                key={step.title}
                className={`flex min-h-[240px] flex-col rounded-xl p-5 transition-colors duration-500 sm:min-h-[280px] sm:rounded-2xl sm:p-6 lg:min-h-[300px] lg:p-7 ${
                  ink ? "bg-foreground text-white" : "bg-secondary text-foreground"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    aria-hidden
                    className={`text-[48px] font-extrabold leading-[0.8] tabular-nums transition-colors duration-500 sm:text-[56px] lg:text-[64px] ${
                      ink ? "text-lumen" : "text-foreground"
                    }`}
                    style={{ ...DISPLAY, letterSpacing: "-0.06em" }}
                  >
                    {pad(i + 1)}
                  </span>
                  <span
                    className={`pt-0.5 text-right text-[12px] font-medium leading-snug transition-colors duration-500 ${
                      ink ? "text-white/55" : "text-foreground/55"
                    }`}
                  >
                    {step.tag}
                  </span>
                </div>

                <div className="mt-auto pt-10">
                  <h3 className="text-[22px] font-bold leading-tight sm:text-[24px] lg:text-[26px]" style={DISPLAY}>
                    <span className="sr-only">Step {i + 1}: </span>
                    {step.title}
                  </h3>
                  <p
                    className={`mt-3 max-w-[340px] text-[14px] leading-relaxed transition-colors duration-500 ${
                      ink ? "text-white/70" : "text-muted-foreground"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
