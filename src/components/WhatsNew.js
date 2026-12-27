"use client";

/**
 * Home · What's New at Luminexa: the latest releases, nothing but the cards
 * (the section's title is for screen readers only).
 *
 * Two full-bleed photos side by side. The top right corner of each is cut
 * away in a curve, down to the page, and holds the button. On large screens
 * the card you point at (or tab to) opens: it widens while the other narrows,
 * its photo comes closer and drifts a little with the pointer, its button
 * spells out where it leads and its description rises into view. The first
 * card starts open. Below lg the cards stack and both show their description.
 * Each card is one link to its service page.
 */

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import CutCorner from "./CutCorner";

const UPDATES = [
  {
    tag: "June 2026",
    kicker: "New capability",
    title: "3D Immersive Experience",
    description:
      "Explore apartments and villas in 3D before construction is complete. Discover interior customization, project routing, and immersive walkthroughs.",
    image: "/assets/whats-new/immersive-pavilion.webp",
    imageAlt: "3D render of a modern pavilion among flower gardens, with a stone path leading up to it",
    // the building stays in the frame when the card is narrow
    crop: "object-[52%_50%]",
    ctaText: "Explore 3D",
    ctaLink: "/services/3d-visualization",
  },
  {
    tag: "Real Estate",
    kicker: "Just shipped",
    title: "AI Integrations for Real Estate Maps",
    description:
      "Interactive project maps that think. AI-powered plot insights, pricing intelligence, and smart search layered directly onto your layouts.",
    image: "/assets/whats-new/nexmap.webp",
    imageAlt: "nexMap on a laptop: a plotted masterplan with an AI chat listing the plots that match",
    crop: "object-[18%_0%]",
    ctaText: "Explore Mapping",
    ctaLink: "/services/mapping",
  },
];

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const MOVE = `transition-[transform,opacity,background-color,grid-template-columns,grid-template-rows,margin] duration-700 ${EASE} motion-reduce:transition-none`;

const WhatsNew = () => {
  const [open, setOpen] = useState(0);

  /* where the pointer is on the card, -1 to 1 each way; the photo leans on it */
  const lean = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", ((e.clientX - box.left) / box.width) * 2 - 1);
    e.currentTarget.style.setProperty("--py", ((e.clientY - box.top) / box.height) * 2 - 1);
  };

  return (
    <section aria-labelledby="whats-new-title" className="w-full pb-16 pt-2 md:pb-24 md:pt-4">
      <h2 id="whats-new-title" className="sr-only">
        What&apos;s New at Luminexa
      </h2>
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="flex flex-col gap-4 lg:h-[600px] lg:flex-row lg:gap-5">
          {UPDATES.map((update, i) => {
            const isOpen = i === open;
            return (
              <Link
                key={update.title}
                href={update.ctaLink}
                onMouseEnter={() => setOpen(i)}
                onMouseMove={lean}
                onFocus={() => setOpen(i)}
                className={`group relative isolate block h-[460px] rounded-[28px] text-white outline-none transition-[flex-grow] duration-700 ${EASE} focus-visible:ring-2 focus-visible:ring-lumen focus-visible:ring-offset-2 motion-reduce:transition-none sm:h-[520px] lg:h-auto lg:min-w-0 lg:basis-0 ${
                  isOpen ? "lg:grow-[1.9]" : "lg:grow"
                }`}
              >
                <div className="absolute inset-0 -z-10 overflow-hidden rounded-[28px] bg-neutral-200">
                  {/* photo: closer on the open card, leaning on the pointer */}
                  <div className={`absolute -inset-4 ${MOVE} ${isOpen ? "lg:scale-[1.04]" : ""}`}>
                    <div
                      className="absolute inset-0 transition-transform duration-500 ease-out motion-reduce:transform-none"
                      style={{
                        transform:
                          "translate3d(calc(var(--px, 0) * -10px), calc(var(--py, 0) * -10px), 0)",
                      }}
                    >
                      <Image
                        src={update.image}
                        alt={update.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 110vw, 1000px"
                        className={`object-cover ${update.crop}`}
                      />
                    </div>
                  </div>
                  {/* legibility, only where the text is */}
                  <div className="absolute inset-x-0 bottom-0 h-[70%] bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
                </div>

                <CutCorner>
                  <span
                    className={`flex h-12 items-center rounded-full ${MOVE} ${
                      isOpen
                        ? "bg-lumen text-lumen-foreground"
                        : "bg-foreground text-background max-lg:bg-lumen max-lg:text-lumen-foreground"
                    }`}
                  >
                    <span
                      className={`grid ${MOVE} max-lg:hidden ${isOpen ? "grid-cols-[1fr]" : "grid-cols-[0fr]"}`}
                    >
                      <span className="min-w-0 overflow-hidden whitespace-nowrap text-[15px] font-semibold">
                        <span className="pl-5">{update.ctaText}</span>
                      </span>
                    </span>
                    <span className="flex size-12 shrink-0 items-center justify-center">
                      <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </CutCorner>

                {/* what it is; the description rises in on the open card */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 lg:p-10">
                  <p className="text-[13px] font-medium text-white/80">
                    {update.kicker}
                    <span aria-hidden className="mx-2.5 inline-block size-1.5 rounded-full bg-lumen align-middle" />
                    {update.tag}
                  </p>
                  <h3
                    className="mt-3 max-w-[560px] text-balance text-[26px] font-bold leading-[1.08] sm:text-[34px] lg:text-[38px]"
                    style={{
                      fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
                      letterSpacing: "-0.035em",
                    }}
                  >
                    {update.title}
                  </h3>
                  <div
                    className={`grid ${MOVE} max-lg:grid-rows-[1fr] max-lg:opacity-100 ${
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="mt-3 max-w-[520px] text-[15px] leading-[1.6] text-white/85 lg:mt-4 lg:w-[520px]">
                        {update.description}
                      </p>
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
