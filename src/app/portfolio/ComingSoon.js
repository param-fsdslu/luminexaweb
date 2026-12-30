import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { displayThinItalic } from "@/components/services/displayFonts";

export default function ComingSoon() {
  return (
    <main className="flex min-h-[72svh] flex-col items-center justify-center bg-background px-4 py-20 text-center md:px-8">
      <h1
        className="text-[38px] font-bold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[48px] lg:text-[56px]"
        style={{ fontFamily: "var(--font-display, 'Montserrat', sans-serif)" }}
      >
        Coming <span className={displayThinItalic.className}>soon.</span>
      </h1>
      <p className="mt-4 max-w-[340px] text-pretty text-[15px] leading-[1.6] text-muted-foreground">
        We are putting our portfolio together.
      </p>
      <Link
        href="/getstarted"
        className="group mt-8 inline-flex h-12 items-center gap-2.5 rounded-full bg-lumen px-6 text-[15px] font-semibold text-lumen-foreground outline-offset-4 focus-visible:outline-2 focus-visible:outline-foreground"
      >
        Get started
        <ArrowUpRight
          aria-hidden
          strokeWidth={2.4}
          className="size-[18px] transition-[rotate] duration-300 group-hover:rotate-45 motion-reduce:transition-none"
        />
      </Link>
    </main>
  );
}
