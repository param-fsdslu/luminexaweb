"use client";

/**
 * 3D Immersive (/services/3d-visualization).
 *
 * Copy lives in src/data/immersive3d.js (the server route reads SEO and FAQs from
 * there too). The shared editorial shell renders the standard sections; the
 * page-specific ones (platform, interiors, routing, devices, locations) are built
 * here with the same primitives and slotted in through `extraSections`.
 */

import React from "react";
import Image from "next/image";
import { Laptop, Smartphone, Tablet } from "lucide-react";
import EditorialServicePage from "./editorial/EditorialServicePage";
import { Mono, NumberedGrid, Reveal, SectionIntro as Intro } from "./editorial/shell";
import CONTENT from "@/data/immersive3d";
import { CITIES } from "@/data/seoIndia";

const DEVICE_ICONS = { laptop: Laptop, tablet: Tablet, mobile: Smartphone };

const Footnote = ({ children }) => (
  <p className="mt-6 border-t border-[var(--im-line)] pt-5 text-sm leading-[1.6] text-[var(--im-dim)]">
    {children}
  </p>
);

const { platform, customization, routing, compatibility, locations } = CONTENT;

const EXTRA_SECTIONS = [
  {
    id: "platform",
    after: "modules",
    label: platform.label,
    note: platform.note,
    title: platform.title,
    body: (
      <>
        <Intro title={platform.title} description={platform.description} />
        <NumberedGrid items={platform.items} className="mt-8 md:mt-10" />
      </>
    ),
  },
  {
    id: "interiors",
    after: "modules",
    label: customization.label,
    note: customization.note,
    title: customization.title,
    body: (
      <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
        <Reveal className="min-w-0">
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[var(--im-line-strong)] lg:aspect-auto lg:h-full lg:min-h-[420px]">
            <Image
              src={customization.image}
              alt={customization.imageAlt}
              fill
              sizes="(max-width: 1023px) 100vw, 460px"
              className="object-cover object-[65%_center]"
            />
          </div>
        </Reveal>
        <div className="min-w-0">
          <Intro title={customization.title} description={customization.description} />
          <div className="mt-7 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {customization.options.map((option) => (
              <div key={option.title} className="min-w-0 border-t border-[var(--im-line-strong)] pt-4">
                <h3 className="font-[family-name:var(--im-display)] text-base font-semibold text-[var(--im-ink)]">
                  {option.title}
                </h3>
                <p className="mt-1.5 text-sm leading-[1.6] text-[var(--im-muted)]">{option.description}</p>
              </div>
            ))}
          </div>
          <Footnote>{customization.footnote}</Footnote>
        </div>
      </div>
    ),
  },
  {
    id: "routing",
    after: "modules",
    label: routing.label,
    note: routing.note,
    title: routing.title,
    body: (
      <>
        <Intro title={routing.title} description={routing.description} />
        <Reveal className="mt-8 md:mt-10">
          <div className="overflow-hidden rounded-xl border border-[var(--im-line-strong)]">
            <Image
              src={routing.image}
              alt={routing.imageAlt}
              width={routing.imageWidth}
              height={routing.imageHeight}
              sizes="(max-width: 768px) 100vw, 960px"
              className="h-auto w-full"
            />
          </div>
        </Reveal>
        <ol className="mt-8 grid gap-5 md:mt-10 md:grid-cols-3 md:gap-7">
          {routing.steps.map((step, i) => (
            <li
              key={step.title}
              className="min-w-0 pt-3.5 md:pt-5"
              style={{ borderTop: `2px solid ${i === 0 ? "var(--lumen)" : "rgba(17,19,21,0.18)"}` }}
            >
              <Mono className={`text-[10px] md:text-[11px] ${i === 0 ? "text-[var(--im-deep)]" : "text-[var(--im-dim)]"}`}>
                Step {String(i + 1).padStart(2, "0")}
              </Mono>
              <h3 className="mt-2 font-[family-name:var(--im-display)] text-lg font-semibold text-[var(--im-ink)] md:mt-3">
                {step.title}
              </h3>
              <p className="mt-1.5 text-sm leading-[1.6] text-[var(--im-muted)] md:mt-2.5 md:text-[15px]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
        <Footnote>{routing.footnote}</Footnote>
      </>
    ),
  },
  {
    id: "devices",
    after: "modules",
    label: compatibility.label,
    note: compatibility.note,
    title: compatibility.title,
    body: (
      <>
        <Intro title={compatibility.title} description={compatibility.description} />
        <div className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-5">
          {compatibility.devices.map((device) => {
            const Icon = DEVICE_ICONS[device.key];
            return (
              <article
                key={device.key}
                className="min-w-0 rounded-xl border border-[var(--im-line-strong)] bg-[var(--im-panel)] p-5 md:p-6"
              >
                <Icon className="size-6 text-[var(--im-deep)]" aria-hidden="true" />
                <h3 className="mt-4 font-[family-name:var(--im-display)] text-lg font-semibold text-[var(--im-ink)]">
                  {device.title}
                </h3>
                <p className="mt-2 text-sm leading-[1.6] text-[var(--im-muted)] md:text-[15px]">
                  {device.description}
                </p>
              </article>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {compatibility.highlights.map((item) => (
            <Mono
              key={item}
              className="rounded border border-[var(--im-line-strong)] px-2.5 py-1.5 text-[11px] text-[var(--im-muted)] md:text-xs"
            >
              {item}
            </Mono>
          ))}
        </div>
      </>
    ),
  },
  {
    id: "locations",
    after: "useCases",
    label: locations.label,
    note: locations.note,
    title: locations.title,
    body: (
      <>
        <Intro title={locations.title} description={locations.description} />
        <ul className="mt-8 flex flex-wrap gap-2" aria-label="Cities we serve">
          {CITIES.map((city) => (
            <li key={city.name}>
              <Mono className="block rounded border border-[var(--im-line-strong)] px-2.5 py-1.5 text-[11px] text-[#262A2E] md:text-xs">
                {city.alternateName && city.name === "Bengaluru"
                  ? `${city.name} (${city.alternateName})`
                  : city.name}
              </Mono>
            </li>
          ))}
        </ul>
      </>
    ),
  },
];

const ThreeDVisualizationPage = ({ service }) => (
  <EditorialServicePage
    content={CONTENT}
    extraSections={EXTRA_SECTIONS}
    breadcrumb={service?.title?.trim() || "3D Immersive"}
  />
);

export default ThreeDVisualizationPage;
