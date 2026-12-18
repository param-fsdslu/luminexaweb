"use client";

/**
 * Home · What's New — "Fresh out of the studio."
 *
 * The latest releases as full-bleed image cards side by side. On large
 * screens the card you point at (or tab to) opens: it widens while the other
 * narrows, its photo eases in, and its description and call to action
 * rise into view. The first card starts open. Below lg the cards stack and
 * every card shows everything. Each card is one link to its service page.
 */

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "./motion/SectionHeader";

const UPDATES = [
  {
    tag: "June 2026",
    kicker: "New capability",
    title: "3D Immersive Experience",
    description:
      "Explore apartments and villas in 3D before construction is complete. Discover interior customization, project routing, and immersive walkthroughs.",
    image: "/assets/immersive/3d-immersive.webp",
    imageAlt: "3D immersive view of an apartment development with live unit availability",
    ctaText: "Explore 3D",
    ctaLink: "/services/3d-visualization",
  },
  {
    tag: "Real Estate",
    kicker: "Just shipped",
    title: "AI Integrations for Real Estate Maps",
    description:
      "Interactive project maps that think. AI-powered plot insights, pricing intelligence, and smart search layered directly onto your layouts.",
    image: "/map3d.jpg",
    imageAlt: "AI-highlighted 3D map of a real estate development",
    ctaText: "Explore Mapping",
    ctaLink: "/services/mapping",
  },
];

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const WhatsNew = () => {
  const [open, setOpen] = useState(0);

  return (
    <section className="w-full py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeader
          title="Fresh out"
          italic="of the studio."
          inline
          description="Two new capabilities just landed — built to make property and product experiences feel alive."
          className="max-w-3xl"
        />

        <div className="mt-10 flex flex-col gap-4 md:mt-14 lg:h-[560px] lg:flex-row">
          {UPDATES.map((update, i) => {
            const isOpen = i === open;
            return (
              <Link
                key={update.title}
                href={update.ctaLink}
                onMouseEnter={() => setOpen(i)}
                onFocus={() => setOpen(i)}
                className={`group relative isolate block h-[460px] overflow-hidden rounded-[28px] bg-black text-white outline-none transition-[flex-grow] duration-700 ${EASE} focus-visible:ring-2 focus-visible:ring-lumen focus-visible:ring-offset-2 sm:h-[500px] lg:h-auto lg:min-w-0 lg:basis-0 ${
                  isOpen ? "lg:grow-[1.75]" : "lg:grow"
                }`}
              >
                {/* photo, easing in on the open card */}
                <Image
                  src={update.image}
                  alt={update.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className={`-z-10 object-cover transition-transform duration-[1400ms] ${EASE} ${
                    isOpen ? "lg:scale-[1.04]" : "scale-100"
                  }`}
                />
                {/* legibility from the bottom; the closed card sits a shade darker */}
                <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
                <div
                  className={`absolute inset-0 -z-10 bg-black/35 transition-opacity duration-700 max-lg:opacity-0 ${
                    isOpen ? "opacity-0" : "opacity-100"
                  }`}
                />

                {/* top: release badge, and the way in */}
                <div className="absolute inset-x-5 top-5 flex items-start justify-between gap-3 sm:inset-x-7 sm:top-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-lumen px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-lumen-foreground">
                    <span className="lumen-pulse size-1.5 rounded-full bg-lumen-foreground" />
                    New · {update.tag}
                  </span>
                  <span
                    className={`flex size-11 shrink-0 items-center justify-center rounded-full transition-all duration-500 ${EASE} group-hover:rotate-45 ${
                      isOpen ? "bg-white text-black" : "bg-white/15 text-white backdrop-blur-md max-lg:bg-white max-lg:text-black"
                    }`}
                  >
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>

                {/* bottom: what it is; details rise in on the open card */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/60">
                    {update.kicker}
                  </p>
                  <h3
                    className="mt-2 max-w-[540px] text-[26px] font-bold leading-[1.05] sm:text-[34px] lg:text-[38px]"
                    style={{
                      fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
                      letterSpacing: "-0.035em",
                    }}
                  >
                    {update.title}
                  </h3>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-700 ${EASE} max-lg:grid-rows-[1fr] max-lg:opacity-100 ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="mt-3 max-w-[480px] text-[14px] leading-relaxed text-white/75">
                        {update.description}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-lumen">
                        {update.ctaText}
                        <ArrowUpRight className="size-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhatsNew;
