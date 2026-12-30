/**
 * A lime bar with one line and one way on, at the foot of a page: /getstarted and
 * /contact-us. (The home page closes with its own, CTASection.js.)
 *
 * `title` is the bold part of the line, `thin` the light one after it.
 */

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { displayThinItalic } from "@/components/services/displayFonts";

export default function CtaBar({ title, thin, text, href, label }) {
  return (
    <section className="flex flex-col items-start gap-7 rounded-[24px] bg-lumen px-6 py-9 text-lumen-foreground sm:px-10 md:flex-row md:items-center md:justify-between md:gap-12 md:rounded-[28px] md:py-11 lg:px-14">
      <div>
        <h2
          className="text-[28px] font-bold leading-[1.08] tracking-[-0.03em] sm:text-[34px] lg:text-[40px]"
          style={{ fontFamily: "var(--font-display, 'Montserrat', sans-serif)" }}
        >
          {title} <span className={`${displayThinItalic.className} whitespace-nowrap`}>{thin}</span>
        </h2>
        <p className="mt-3 max-w-[520px] text-[16px] leading-[1.55]">{text}</p>
      </div>
      <Link
        href={href}
        className="group inline-flex h-14 shrink-0 items-center justify-between gap-6 rounded-full bg-black pl-7 pr-2 text-[16px] font-semibold text-white outline-offset-4 focus-visible:outline-2 focus-visible:outline-black"
      >
        {label}
        <span className="grid size-10 place-items-center rounded-full bg-lumen text-black">
          <ArrowUpRight
            aria-hidden
            strokeWidth={2.4}
            className="size-5 transition-[rotate] duration-300 group-hover:rotate-45 motion-reduce:transition-none"
          />
        </span>
      </Link>
    </section>
  );
}
