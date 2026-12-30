"use client";

/**
 * Home · services — "Technology built for real-world impact."
 *
 * The title appears alone in the middle of the screen and fades as the page
 * scrolls on. Then the services come up as a checkerboard, like the steps in
 * WorkingSection: each a photo and, beside it, its name and line, changing sides
 * from row to row, two services a row on large screens. The rows roll with the
 * scroll as if they lay on a big drum: up from behind the foot of the screen,
 * flat while they are read, and away over the top. On screens too low
 * to hold the title still (a phone on its side) it simply stands above them.
 *
 * `services`: [{ slug, title, description, image }], picked in src/app/page.js so
 * that the page does not load every service's content.
 */

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import CutCorner from "@/components/CutCorner";
import { servicePath } from "@/data/servicePaths";
import { displayThinItalic } from "./displayFonts";
import { INNER, PAD } from "./editorial/shell";

const clamp = (n) => Math.min(Math.max(n, 0), 1);

const DISPLAY = {
  fontFamily: "var(--font-display, 'Montserrat', sans-serif)",
  letterSpacing: "-0.03em",
};
const THIN = `${displayThinItalic.className} tracking-[-0.03em] text-foreground/80`;

const Arrow = () => (
  <span className="flex size-10 items-center justify-center rounded-full bg-lumen text-lumen-foreground">
    <ArrowUpRight className="size-[18px] transition-transform duration-300 group-hover:rotate-45" />
  </span>
);

/* which side the photo is on, in the wider of the two columns: it changes with
   every service where they stand one to a row, and with every second one where
   they stand in pairs. A pair turns about the middle of the page, as one row */
const LEFT = "[--photo:0] [--cols:1.3fr_1fr]";
const RIGHT = "[--photo:2] [--cols:1fr_1.3fr]";
const LEFT_LG = "lg:[--photo:0] lg:[--cols:1.3fr_1fr]";
const RIGHT_LG = "lg:[--photo:2] lg:[--cols:1fr_1.3fr]";
const sideOf = (i) =>
  `${i % 2 ? RIGHT : LEFT} ${Math.floor(i / 2) % 2 ? RIGHT_LG : LEFT_LG} [--axis:50%] ${i % 2 ? "lg:[--axis:-20px]" : "lg:[--axis:calc(100%+20px)]"}`;

/* The roll. `p` is how far a row has crossed the screen, from its foot (0) to
   its top (1). It lies flat between FLAT; before that its lower edge is turned
   away, after that its upper one. */
const FLAT = [0.42, 0.76];
const UP = 68; // degrees
const OVER = 50;
const turned = (p) => {
  const before = clamp((FLAT[0] - p) / (FLAT[0] - 0.04)) ** 1.2;
  const after = clamp((p - FLAT[1]) / (1 - FLAT[1])) ** 1.2;
  return { before, after };
};

function Service({ service: { slug, title, description, image }, i }) {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const roll = useTransform(scrollYProgress, (p) => {
    const { before, after } = turned(p);
    return `${(after * OVER - before * UP).toFixed(2)}deg`;
  });
  const hinge = useTransform(scrollYProgress, (p) => (p < 0.5 ? "0%" : "100%"));
  const shown = useTransform(scrollYProgress, (p) => {
    const { before, after } = turned(p);
    return 1 - 0.85 * before - 0.7 * after;
  });

  return (
    <motion.li
      ref={ref}
      style={still ? undefined : { "--roll": roll, "--hinge": hinge, "--shown": shown }}
      className={`${sideOf(i)} [--hinge:0%] [--roll:0deg] [--shown:1]`}
    >
      <Link
        href={servicePath(slug)}
        onFocus={(e) =>
          e.currentTarget.matches(":focus-visible") && e.currentTarget.scrollIntoView({ block: "center" })
        }
        className="group grid min-h-[220px] origin-[var(--axis)_var(--hinge)] grid-cols-2 gap-x-5 opacity-(--shown) [transform:perspective(1500px)_rotateX(var(--roll))] md:min-h-[320px] md:grid-cols-[var(--cols)] md:gap-x-8 lg:min-h-[clamp(280px,42svh,360px)] lg:gap-x-6 xl:gap-x-8"
      >
        <span className="relative order-(--photo) block">
          <span className="absolute inset-0 overflow-hidden rounded-[24px] md:rounded-[28px]">
            <Image
              src={image}
              alt=""
              fill
              sizes="(min-width: 1024px) 360px, 60vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />
          </span>
          <CutCorner small>
            <Arrow />
          </CutCorner>
        </span>

        <span className="order-1 flex flex-col justify-center py-2">
          <span
            className="block text-balance text-[19px] font-bold leading-[1.12] text-foreground md:text-[32px] lg:text-[22px] xl:text-[26px]"
            style={DISPLAY}
          >
            {title}
          </span>
          <span className="mt-2 block text-pretty text-[13px] leading-[1.5] text-muted-foreground md:mt-3 md:text-[17px] lg:text-[14px] xl:text-[15px]">
            {description}
          </span>
        </span>
      </Link>
    </motion.li>
  );
}

export default function ServicesPreview({ services }) {
  const titleRef = useRef(null);
  const still = useReducedMotion();

  /* how far the title's part has come up the screen, and then how much of the
     time it holds still has gone by */
  const { scrollYProgress: entry } = useScroll({ target: titleRef, offset: ["start end", "start start"] });
  const { scrollYProgress: held } = useScroll({ target: titleRef, offset: ["start start", "end end"] });
  const titleIn = useTransform(entry, (up) => clamp((up - 0.62) / 0.3));
  const titleGone = useTransform(held, (at) => clamp((at - 0.35) / 0.45));

  return (
    <section id="services" className={`overflow-x-clip bg-background ${PAD} py-14 [@media(min-height:640px)]:pt-0 md:pb-20`}>
      <div className={INNER}>
        <div ref={titleRef} className="pointer-events-none [@media(min-height:640px)]:h-[150svh]">
          <motion.div
            /* it appears in the middle of the screen, not of the section still coming up */
            style={{ "--entry": entry, "--in": titleIn, "--gone": titleGone, "--rise": still ? "0svh" : "9svh" }}
            className="text-center [@media(min-height:640px)]:sticky [@media(min-height:640px)]:top-0 [@media(min-height:640px)]:flex [@media(min-height:640px)]:h-svh [@media(min-height:640px)]:translate-y-[calc((var(--entry)-1)*100svh-var(--gone)*var(--rise))] [@media(min-height:640px)]:items-center [@media(min-height:640px)]:justify-center [@media(min-height:640px)]:opacity-[calc(var(--in)-var(--gone))]"
          >
            <h2 className="text-[30px] font-bold leading-[1.08] text-foreground sm:text-[38px] lg:text-[44px]" style={DISPLAY}>
              Technology built
              <br />
              <span className={THIN}>for real-world impact.</span>
            </h2>
          </motion.div>
        </div>

        {/* they start to come up while the title fades */}
        <ul className="relative mt-8 grid gap-y-5 md:gap-y-7 lg:grid-cols-2 lg:gap-x-10 [@media(min-height:640px)]:-mt-[40svh]">
          {services.map((service, i) => (
            <Service key={service.slug} service={service} i={i} />
          ))}
          <li className="flex items-center pt-4 lg:justify-center lg:pt-0">
            <Link href="/services" className="group inline-flex items-center gap-5 md:gap-6">
              <span className="block text-[24px] leading-[1.08] text-foreground md:text-[30px] xl:text-[36px]" style={DISPLAY}>
                <span className="block font-bold">All {services.length}</span>
                <span className={`${THIN} block`}>services</span>
              </span>
              <span className="flex h-12 w-[84px] items-center justify-center rounded-full bg-lumen text-lumen-foreground">
                <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:rotate-45" strokeWidth={2.6} />
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
