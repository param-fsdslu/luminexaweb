"use client";

/**
 * The general questions, on the home page and on /faq.
 *
 * Six cards, three to a row on lg, each a question in display type at the foot
 * of its card. The top right corner is cut away for the button (CutCorner, as
 * on the photo cards of What's New and the blog). A click turns the card black
 * and its button lime, and the question rises to make room for the answer; one
 * card is open at a time, the first to begin with. The cards of a row share
 * their height and have room for the answer from the start, so on lg nothing
 * below them moves. Under the cards, a line for whoever would rather ask.
 *
 * The answers are always in the page, for search engines and for find-in-page.
 */

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import SectionHeader from "./motion/SectionHeader";
import CutCorner from "./CutCorner";
import { FAQS } from "@/data/faqData";

const DISPLAY = { fontFamily: "var(--font-display, 'Montserrat', sans-serif)" };

function Question({ id, question, answer, open, onToggle }) {
  return (
    <div
      data-open={open}
      className="group relative isolate flex flex-col justify-end rounded-[28px] bg-[#f2f3f0] p-6 pt-8 text-foreground transition-colors duration-500 data-[open=true]:bg-black data-[open=true]:text-white md:min-h-[320px] md:p-7"
    >
      <h3
        className="pr-12 text-[19px] font-bold leading-[1.2] tracking-[-0.03em] md:pr-10 md:text-[24px]"
        style={DISPLAY}
      >
        {/* the button is the whole card */}
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="cursor-pointer text-left outline-none after:absolute after:inset-0 after:rounded-[28px] focus-visible:after:ring-2 focus-visible:after:ring-foreground focus-visible:after:ring-offset-2"
        >
          {question}
        </button>
      </h3>

      <div
        id={id}
        className="invisible grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]:visible group-data-[open=true]:grid-rows-[1fr] group-data-[open=true]:opacity-100"
      >
        <div className="min-h-0 overflow-hidden">
          <p className="pt-3 text-[15px] leading-[1.6] text-white/75">{answer}</p>
        </div>
      </div>

      <CutCorner>
        <span className="flex size-12 items-center justify-center rounded-full bg-black text-white transition-colors duration-500 group-hover:bg-lumen group-hover:text-lumen-foreground group-data-[open=true]:bg-lumen group-data-[open=true]:text-lumen-foreground">
          <Plus
            strokeWidth={1.75}
            className="size-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[open=true]:rotate-45"
          />
        </span>
      </CutCorner>
    </div>
  );
}

/* `labelled`: the "07 FAQ" label row, the title and the line under it. The /faq
   page shows them; the home page turns them off and goes straight to the cards
   (the title stays for screen readers). */
/* `headingAs`: "h1" on /faq, where this section is the whole page. */
export default function FAQSection({ labelled = true, headingAs = "h2" }) {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative w-full py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {labelled ? (
          <SectionHeader
            as={headingAs}
            index="07"
            label="FAQ"
            title="Frequently asked"
            italic="questions."
            description="Timelines, pricing, security and support — answered plainly."
            className="mb-10 max-w-3xl"
          />
        ) : (
          <h2 className="sr-only">Frequently asked questions</h2>
        )}

        <div className="grid gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
          {FAQS.map(({ question, answer }, i) => (
            <Question
              key={question}
              id={`faq-answer-${i + 1}`}
              question={question}
              answer={answer}
              open={open === i}
              onToggle={() => setOpen(open === i ? -1 : i)}
            />
          ))}
        </div>

        {/* ── ask a human ── */}
        <div className="mt-10 flex flex-col gap-6 md:mt-14 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div className="lg:flex lg:items-center lg:gap-10">
            <p
              className="shrink-0 text-[24px] font-bold leading-[1.15] tracking-[-0.03em] text-foreground md:text-[28px]"
              style={DISPLAY}
            >
              Still deciding?
            </p>
            <p className="mt-2 max-w-[520px] text-[15px] leading-[1.6] text-muted-foreground lg:mt-0">
              Describe what you are trying to build and we will tell you the
              approach we would take, the rough timeline, and whether we are
              genuinely the right people for it.
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href="/contact-us"
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-lumen px-6 text-[15px] font-semibold text-lumen-foreground transition-opacity hover:opacity-90"
            >
              Ask us directly
              <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/services"
              className="inline-flex h-12 items-center text-[15px] font-medium text-foreground underline-offset-4 hover:underline"
            >
              Browse services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
