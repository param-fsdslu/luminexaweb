"use client";

/**
 * Home · closing call to action — "Innovating beyond boundaries."
 *
 * One panel at the content width over a photo: the Earth from orbit, the sun
 * just over the horizon. The headline is in the sky on the left, clear of the
 * sun; the copy, the two ways in and the three reassurances are at the foot.
 * The photo is a single frame of public/assets/hero/film/earth-orbit.
 */

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { displayThinItalic } from "@/components/services/displayFonts";

const DISPLAY = { fontFamily: "var(--font-display, 'Montserrat', sans-serif)" };
const POINTS = ["No obligation", "Strategy-first", "Built to scale"];

export default function CTASection() {
  return (
    <section className="w-full py-14 md:py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="relative isolate flex min-h-[540px] flex-col overflow-hidden rounded-[28px] bg-black text-white md:min-h-[440px]">
          <div aria-hidden className="absolute inset-0 -z-10">
            {/* below lg the picture keeps to the top, so that the text stands
                under the sun and the horizon, not on them */}
            <div className="absolute inset-x-0 top-0 h-[62%] [mask-image:linear-gradient(black_55%,transparent)] sm:h-[80%] lg:h-full lg:[mask-image:none]">
            <Image
              src="/assets/hero/film/earth-orbit/120.webp"
              alt=""
              fill
              sizes="(max-width: 768px) 1200px, 1216px"
              className="object-cover object-[55%_50%] sm:object-[74%_50%]"
            />
            </div>
            {/* shade behind the texts, at the top left and along the foot */}
            <div className="absolute inset-0 bg-[radial-gradient(90%_70%_at_0%_0%,rgba(0,0,0,0.7),transparent)]" />
            <div className="absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-black via-black/75 to-transparent sm:h-3/5 sm:via-black/70" />
          </div>

          <div className="flex w-full flex-1 flex-col justify-between gap-10 px-5 pb-5 pt-8 sm:px-8 sm:pb-8 sm:pt-9 lg:px-12 lg:pb-10 lg:pt-11">
            <h2
              className="text-[34px] font-bold leading-[1.04] tracking-[-0.04em] sm:text-[44px] lg:text-[56px]"
              style={DISPLAY}
            >
              Innovating beyond
              <span className={`block ${displayThinItalic.className} tracking-[-0.04em]`}>
                boundaries.
              </span>
            </h2>

            <div className="flex flex-col gap-7 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
              <div>
                <p className="max-w-[480px] text-[15px] leading-[1.6] text-white/85">
                  From immersive WebAR to intelligent platforms and future-ready
                  digital products, we help brands turn bold ideas into
                  meaningful, scalable experiences.
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                  {POINTS.map((point) => (
                    <li key={point} className="inline-flex items-center gap-2 text-[14px] font-medium text-white/85">
                      <Check aria-hidden className="size-4 text-lumen" strokeWidth={2.5} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <nav aria-label="Get started" className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link
                  href="/getstarted"
                  className="group inline-flex h-14 items-center justify-between gap-6 rounded-full bg-lumen pl-7 pr-2 text-[16px] font-semibold text-lumen-foreground"
                >
                  Start a project
                  <span className="grid size-10 place-items-center rounded-full bg-black text-white">
                    <ArrowUpRight aria-hidden className="size-5 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </Link>
                <Link
                  href="/contact-us"
                  className="group inline-flex h-14 items-center justify-between gap-6 rounded-full bg-white pl-7 pr-2 text-[16px] font-semibold text-black"
                >
                  Book a creative demo
                  <span className="grid size-10 place-items-center rounded-full bg-black text-white">
                    <ArrowUpRight aria-hidden className="size-5 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
