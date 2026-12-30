"use client";

/**
 * Portfolio — the projects, three in a row on a large screen: a wide picture with its
 * corner cut for the link, and the name. What was built, and the links, come up over
 * the picture when it is pointed at or reached with the keyboard; on a touch screen,
 * which has no hover, a tap on it or on "Details" does the same.
 * No categories or filters, as asked. The projects are in src/data/portfolioData.js.
 */

import React, { useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CtaBar from "@/components/CtaBar";
import CutCorner from "@/components/CutCorner";
import Cover from "@/components/portfolio/Cover";
import { displayThinItalic } from "@/components/services/displayFonts";
import { portfolioContent } from "@/data/portfolioData";

const DISPLAY = {
  fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
  letterSpacing: "-0.03em",
};
const FOCUS = "focus-visible:outline-2 focus-visible:outline-foreground";
const LINK =
  "text-[13px] font-semibold text-lumen underline decoration-lumen/50 underline-offset-4 outline-offset-2 hover:decoration-lumen focus-visible:outline-2 focus-visible:outline-lumen";
const AWAY = { target: "_blank", rel: "noopener noreferrer" };
const touch = () => window.matchMedia("(hover: none)").matches;

const Project = ({ project }) => {
  const { id, title, image, client, location, size, description, services, liveUrl, website, more } = project;
  const [open, setOpen] = useState(false);
  const details = useId();
  const main = liveUrl
    ? { href: liveUrl, label: portfolioContent.liveDemoText, ...AWAY }
    : website
      ? { href: website, label: "Visit the project", ...AWAY }
      : null;
  const { label, ...way } = main ?? { href: more.href, label: more.label };

  return (
    <div data-open={open} className="group">
      <div className="relative aspect-[16/9] max-[379px]:aspect-[4/3] sm:aspect-[4/3] md:aspect-[3/2] xl:aspect-[16/9]" onClick={() => touch() && setOpen((was) => !was)}>
        <div className="absolute inset-0 overflow-hidden rounded-[20px] bg-neutral-100">
          <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none">
            {image ? (
              <Image
                src={image}
                alt={title}
                fill
                sizes="(min-width: 1024px) 390px, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <Cover seed={id} />
            )}
          </div>
          <div
            id={details}
            className="pointer-events-none absolute inset-0 bg-[#0c0e0d]/90 p-4 text-white opacity-0 transition-opacity duration-300 group-hover:pointer-events-auto group-hover:opacity-100 group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:opacity-100 group-data-[open=true]:pointer-events-auto group-data-[open=true]:opacity-100 motion-reduce:transition-none"
          >
            <div className="flex h-full translate-y-2 flex-col transition-transform duration-300 group-hover:translate-y-0 group-has-[:focus-visible]:translate-y-0 group-data-[open=true]:translate-y-0 motion-reduce:transition-none">
              <div className="text-[13px] leading-[1.45] text-white/90">
                {/* the words go round the cut corner */}
                <span aria-hidden className="float-right h-10 w-10" />
                <p>{description}</p>
                <p className="mt-1.5 text-[12px] leading-[1.45] text-white/70">
                  <span className="font-semibold text-white">What we built: </span>
                  {services.join(", ")}.
                </p>
              </div>
              <p className="mt-auto flex flex-wrap gap-x-4 gap-y-1">
                {main ? (
                  <a {...way} className={LINK} onClick={(e) => e.stopPropagation()}>
                    {label}
                  </a>
                ) : null}
                <Link href={more.href} className={LINK} onClick={(e) => e.stopPropagation()}>
                  {more.short}
                </Link>
              </p>
            </div>
          </div>
        </div>
        {/* the same link as the first one below, for the mouse and the finger */}
        <CutCorner small>
          <a
            {...way}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            className="flex size-10 items-center justify-center rounded-full bg-lumen text-lumen-foreground"
          >
            <ArrowUpRight strokeWidth={2.4} className="size-4 transition-[rotate] duration-300 group-hover:rotate-45 motion-reduce:transition-none" />
          </a>
        </CutCorner>
      </div>

      <div className="mt-3.5 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-[17px] font-bold leading-[1.25] text-foreground" style={{ ...DISPLAY, letterSpacing: "-0.02em" }}>
            {title}
          </h2>
          {client || location ? (
            <p className="mt-0.5 text-[13px] leading-[1.45] text-muted-foreground">
              {[client, location, size].filter(Boolean).join(" · ")}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={details}
          onClick={() => setOpen((was) => !was)}
          className={`hidden shrink-0 py-0.5 text-[13px] font-semibold text-foreground underline decoration-lumen decoration-2 underline-offset-[5px] [@media(hover:none)]:block ${FOCUS}`}
        >
          {open ? "Close" : "Details"}
        </button>
      </div>
    </div>
  );
};

export default function PortfolioPage({ projects }) {
  const still = useReducedMotion();
  const [bold, thin] = portfolioContent.heading.split(" ");

  return (
    <main className="bg-background px-4 pb-16 pt-8 md:px-8 md:pb-24 md:pt-14">
      <div className="mx-auto max-w-[1216px]">
        <h1 className="text-[32px] font-bold leading-[1.1] text-foreground sm:text-[38px] lg:text-[44px]" style={DISPLAY}>
          {bold} <span className={`${displayThinItalic.className} tracking-[-0.03em]`}>{thin.toLowerCase()}</span>
        </h1>
        <p className="mt-3 max-w-[460px] text-pretty text-[15px] leading-[1.6] text-muted-foreground">
          {portfolioContent.description}
        </p>

        <ul className="mt-8 grid gap-x-5 gap-y-9 sm:grid-cols-2 md:mt-10 lg:grid-cols-3 lg:gap-x-6 lg:gap-y-11">
          {projects.map((project, i) => (
            <motion.li
              key={project.id}
              className="min-w-0"
              initial={still ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: (i % 3) * 0.07 }}
            >
              <Project project={project} />
            </motion.li>
          ))}
        </ul>

        <div className="mt-16 md:mt-24">
          <CtaBar title="Yours could be" thin="next." text="Tell us about your project." href="/getstarted" label="Get started" />
        </div>
      </div>
    </main>
  );
}
