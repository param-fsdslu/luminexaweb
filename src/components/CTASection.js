"use client";

/**
 * Home · closing call to action — "Innovating beyond boundaries."
 *
 * A plain black panel at the content width, laid out like an index rather
 * than a banner: the heading on the left with the copy beside it, then the
 * two ways in as full-width numbered rows (the whole row is the link, and
 * it slides on hover), and the three reassurances underneath as a quiet
 * checklist. Lime marks only the row numbers, the first row's arrow and
 * the ticks.
 */

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { displayThinItalic } from "@/components/services/displayFonts";

const DISPLAY = {
  fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
  letterSpacing: "-0.04em",
};
const EASE = [0.22, 1, 0.36, 1];

const ACTIONS = [
  { label: "Start a project", note: "Tell us about your idea", href: "/getstarted", primary: true },
  { label: "Book a creative demo", note: "A walkthrough of our work", href: "/contact-us" },
];
const POINTS = ["No obligation", "Strategy-first", "Built to scale"];

const CTASection = () => (
  <section className="w-full py-14 md:py-20">
    <div className="mx-auto max-w-7xl px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="rounded-[24px] bg-black px-6 py-9 text-white sm:rounded-[28px] sm:px-10 sm:py-12 lg:px-14 lg:py-14"
      >
        {/* heading, with the copy beside it */}
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
              <span className="size-1.5 rounded-full bg-lumen" />
              Let&rsquo;s build
            </span>
            <h2
              className="mt-5 text-[30px] font-bold leading-[1.08] sm:text-[38px] lg:text-[44px]"
              style={DISPLAY}
            >
              Innovating beyond
              <span className={`block ${displayThinItalic.className} tracking-[-0.03em] text-white/70`}>
                boundaries.
              </span>
            </h2>
          </div>
          <p className="max-w-[440px] text-[14px] leading-relaxed text-white/55 sm:text-[15px] lg:justify-self-end lg:pb-1.5">
            From immersive WebAR to intelligent platforms and future-ready
            digital products, we help brands turn bold ideas into
            meaningful, scalable experiences.
          </p>
        </div>

        {/* the two ways in, as numbered rows */}
        <nav aria-label="Get started" className="mt-10 border-t border-white/15 md:mt-14">
          {ACTIONS.map((action, i) => (
            <Link
              key={action.href}
              href={action.href}
              className="group flex items-center gap-4 border-b border-white/15 py-5 sm:gap-6 md:py-7"
            >
              <span className="w-7 shrink-0 text-[11px] font-semibold tabular-nums tracking-[0.16em] text-lumen sm:w-9">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span
                className="min-w-0 flex-1 text-[20px] font-semibold leading-tight transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-2 sm:text-[26px] lg:text-[30px]"
                style={{ ...DISPLAY, letterSpacing: "-0.03em" }}
              >
                {action.label}
              </span>
              <span className="hidden text-[13px] text-white/45 md:block">{action.note}</span>
              <span
                className={`grid size-11 shrink-0 place-items-center rounded-full transition-colors duration-300 md:size-14 ${
                  action.primary
                    ? "bg-lumen text-lumen-foreground"
                    : "border border-white/25 text-white group-hover:border-white group-hover:bg-white group-hover:text-black"
                }`}
              >
                <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" />
              </span>
            </Link>
          ))}
        </nav>

        {/* the reassurances, as a quiet checklist */}
        <ul className="mt-6 flex flex-wrap gap-x-7 gap-y-2 md:mt-8">
          {POINTS.map((point) => (
            <li key={point} className="inline-flex items-center gap-2 text-[13px] font-medium text-white/70">
              <Check className="size-3.5 text-lumen" strokeWidth={2.5} />
              {point}
            </li>
          ))}
        </ul>
      </motion.div>
    </div>
  </section>
);

export default CTASection;
