"use client";

/**
 * Home · process — from brief to launch.
 *
 * A checkerboard: each of the six steps is a photo and, beside it, its text in a
 * square of the same size, and the two change sides from row to row. Two steps a
 * row on large screens, one below that. Each comes up softly as it is reached.
 *
 * The photos (public/assets/process) are from Unsplash, free under its
 * licence; the photographers are named beside each.
 */

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { displayThinItalic } from "@/components/services/displayFonts";

/* -------------------------------------------------------------------------- */
/*  Real delivery process                                                      */
/* -------------------------------------------------------------------------- */
const steps = [
  {
    title: "Discover",
    image: "/assets/process/discover-sketches.webp", // UX Indonesia
    at: "52% 50%",
    line: "workshops, research.",
    description:
      "We dig into your goals, users, and market — so every decision after this is grounded in what actually matters.",
  },
  {
    title: "Strategize",
    image: "/assets/process/strategize.webp", // Daniel McCullough
    at: "32% 50%",
    line: "roadmap, architecture.",
    description:
      "We map the solution: scope, architecture, milestones, and the fastest route from idea to measurable impact.",
  },
  {
    title: "Design",
    image: "/assets/process/design-tablet.webp", // Kelly Sikkema
    at: "38% 50%",
    line: "UI/UX, prototypes.",
    description:
      "Interfaces, 3D scenes, and interactions are prototyped early — you see and feel the product before a line of code.",
  },
  {
    title: "Build",
    image: "/assets/process/build.webp", // Caspar Camille Rubin
    at: "55% 50%",
    line: "sprints, weekly demos.",
    description:
      "Agile sprints with weekly demos. AR, AI, mapping, or web — engineered for performance and scale from day one.",
  },
  {
    title: "Launch",
    image: "/assets/process/launch.webp", // Kurt Cotoaga
    at: "43% 50%",
    line: "QA, deployment.",
    description:
      "Hardened, tested, and deployed. We handle infrastructure, analytics, and a smooth, zero-drama go-live.",
  },
  {
    title: "Evolve",
    image: "/assets/process/evolve.webp", // Luke Chesser
    at: "30% 50%",
    line: "support, optimization.",
    description:
      "Post-launch we monitor, optimize, and iterate — your product keeps getting faster, smarter, and sharper.",
  },
];

const DISPLAY = {
  fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
  letterSpacing: "-0.03em",
};

/* which side the photo is on: it changes with every step where they stand one
   to a row, and with every second one where they stand in pairs */
const sideOf = (i) =>
  `${i % 2 ? "order-last" : ""} ${Math.floor(i / 2) % 2 ? "lg:order-last" : "lg:order-none"}`;

export default function WorkingSection() {
  const still = useReducedMotion();

  return (
    <section className="bg-background px-4 py-14 md:px-8 md:py-20">
      <div className="mx-auto max-w-[1216px]">
        {/* not shown, for search engines and screen readers */}
        <h2 className="sr-only">From brief to launch, one clear route.</h2>

        <ol className="grid gap-y-4 md:gap-y-5 lg:grid-cols-2 lg:gap-x-10 xl:gap-x-14">
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={still ? false : { opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 2) * 0.1 }}
              className="group grid min-h-[190px] grid-cols-2 gap-x-5 md:min-h-[240px] md:gap-x-8 lg:min-h-[220px] lg:gap-x-6"
            >
              <div className={`relative overflow-hidden rounded-[24px] md:rounded-[28px] ${sideOf(i)}`}>
                <Image
                  src={step.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 340px, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  style={{ objectPosition: step.at }}
                />
              </div>

              <div className="flex flex-col justify-center py-2">
                <span
                  aria-hidden
                  className="mb-3 flex size-7 items-center justify-center rounded-full bg-lumen text-[13px] font-bold tabular-nums text-lumen-foreground md:mb-4 md:size-8 md:text-[14px]"
                  style={{ ...DISPLAY, letterSpacing: 0 }}
                >
                  {i + 1}
                </span>
                <h3 className="text-foreground" style={DISPLAY}>
                  <span className="block text-[22px] font-bold leading-[1.1] md:text-[30px] lg:text-[26px] xl:text-[30px]">
                    {step.title}
                  </span>
                  <span
                    className={`${displayThinItalic.className} mt-0.5 block text-[14px] leading-[1.25] tracking-[-0.03em] [-webkit-text-stroke:0.25px] md:text-[20px] lg:text-[17px] xl:text-[20px]`}
                  >
                    {step.line}
                  </span>
                </h3>
                <p className="mt-2 text-pretty text-[13px] leading-[1.5] text-muted-foreground md:mt-3 md:text-[15px] lg:text-[14px]">
                  {step.description}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
