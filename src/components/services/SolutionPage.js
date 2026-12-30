"use client";

/**
 * A page under /solutions, from its record in src/data/solutions.js: the shared
 * editorial page, with the solution's picture beside its title and links to the
 * other solutions at the end.
 */

import React from "react";
import Image from "next/image";
import solutions from "@/data/solutions";
import EditorialServicePage from "./editorial/EditorialServicePage";
import SolutionLinks from "./SolutionLinks";

export default function SolutionPage({ slug }) {
  const { title, image, content } = solutions.find((s) => s.slug === slug);

  return (
    <EditorialServicePage
      breadcrumb={title}
      content={content}
      hero={
        <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-[var(--im-panel)] md:rounded-[28px]">
          <Image src={image} alt="" fill priority sizes="(max-width: 768px) 100vw, 580px" className="object-cover" />
        </div>
      }
      extraSections={[
        {
          id: "more-solutions",
          after: "process",
          label: "Related",
          note: "Often used together.",
          title: "More solutions.",
          body: <SolutionLinks except={slug} />,
        },
      ]}
    />
  );
}
