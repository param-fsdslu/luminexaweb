/**
 * The pages under /solutions as a grid of photo links, without the one at `except`.
 * Uses the editorial tokens (THEME in editorial/shell.js) of the page it is on.
 */

import React from "react";
import Image from "next/image";
import Link from "next/link";
import solutions from "@/data/solutions";

export default function SolutionLinks({ except }) {
  return (
    <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
      {solutions
        .filter(({ slug }) => slug !== except)
        .map(({ slug, title, description, image }) => (
          <li key={slug} className="min-w-0">
            <Link href={`/solutions/${slug}`} className="group block">
              <span className="relative block aspect-[16/10] overflow-hidden rounded-[20px] bg-[var(--im-panel)]">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 390px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </span>
              <span className="mt-4 block font-[family-name:var(--im-display)] text-[19px] font-bold leading-[1.2] tracking-[-0.02em] text-[var(--im-ink)] md:text-[21px]">
                {title}
              </span>
              <span className="mt-1.5 block text-[15px] leading-[1.55] text-[var(--im-muted)]">{description}</span>
            </Link>
          </li>
        ))}
    </ul>
  );
}
