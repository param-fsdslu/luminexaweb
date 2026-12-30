"use client";

/**
 * Bespoke page for /solutions/360-virtual-tour-bangalore (once /services/360-virtual-tour).
 *
 * Rendered by the generic service route, which short-circuits to this component
 * for the `360-virtual-tour` slug and hands over the matching `serviceData`
 * record (used by the hero breadcrumb).
 *
 * Content is written to match the service's real offering in
 * src/data/serviceData.js: 360° interior, drone and 3D rendered tours,
 * hotspots, multimedia, branding, and web + VR support. The service has no
 * sub-pages any more; it is this one page.
 *
 * Visuals in /public/assets/360/tour:
 *  - the four transparent PNG cutouts (overview tablet + headset, the two
 *    integration models) were generated with Higgsfield and kept at the
 *    client's request; they float free, with no box or border;
 *  - the photos are free Unsplash stock (Unsplash License, commercial use OK).
 * The hero panorama and the CTA's little planet come from a real tour.
 *
 * Deliberately does not render a navbar or footer — the root layout already does.
 */

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Gauge,
  Glasses,
  Globe2,
  GraduationCap,
  Layers3,
  LayoutList,
  MapPin,
  MessageCircle,
  MonitorPlay,
  MousePointer2,
  Navigation,
  Palette,
  QrCode,
  Share2,
  Smartphone,
  X,
} from "lucide-react";
import PanoramaHero from "./PanoramaHero";
import { displayThinItalic } from "./displayFonts";
import { faqs } from "@/data/virtualTourFaqs";

/* ── content ─────────────────────────────────────────────────────────────── */

const TOUR = "/assets/360/tour";

const IMG = {
  // transparent PNG cutouts (Higgsfield)
  tablet: `${TOUR}/tablet-plots.png`,
  headset: `${TOUR}/headset-vr.png`,
  plotsModel: `${TOUR}/plots-model.png`,
  apartmentModel: `${TOUR}/apartment-model.png`,
  // stock photos (Unsplash)
  aerial: `${TOUR}/villas-aerial.webp`,
  villas: `${TOUR}/villas-golf.webp`,
  resort: `${TOUR}/resort-palms.webp`,
  interior: `${TOUR}/living-room.webp`,
  // from the real tour
  planet: "/assets/360/little-planet.webp",
};

const stats = [
  { icon: Smartphone, value: "Any device", text: "Mobile, tablet and desktop browsers" },
  { icon: Glasses, value: "VR ready", text: "Step inside on a standalone VR headset", highlight: true },
  { icon: Gauge, value: "Fast loading", text: "Optimized media delivered over a CDN" },
  { icon: Globe2, value: "No app", text: "Opens straight from a link or QR code" },
  { icon: MousePointer2, value: "Easy to explore", text: "Drag, tap or glide between scenes" },
  { icon: Clock3, value: "24/7", text: "Your site visit never closes" },
];

/* where a finished tour gets used: one tour, every channel buyers already use */
const placements = [
  {
    icon: Globe2,
    title: "Your website",
    text: "Embed it on project and property pages, so visitors explore before they enquire.",
  },
  {
    icon: LayoutList,
    title: "Listings & portals",
    text: "Add the tour link to property listings so yours stands out from the photo-only ones.",
  },
  {
    icon: QrCode,
    title: "QR codes on print",
    text: "Brochures, hoardings and site boards open the tour in a single scan.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp & email",
    text: "Send it in campaigns and follow-ups; buyers open it straight from the chat.",
  },
  {
    icon: Share2,
    title: "Social media",
    text: "Posts and ads link straight into the tour instead of a static gallery.",
  },
  {
    icon: MonitorPlay,
    title: "Sales office & expos",
    text: "Run it on a big screen or a VR headset at the sales office and property expos.",
  },
];

/* hotspot pins on the overhead plot view — positions are % of the image */
const hotspots = [
  { x: 58, y: 56, label: "Pool villas" },
  { x: 30, y: 78, label: "Landscaped park" },
  { x: 82, y: 42, label: "Main avenue", labelLeft: true },
];

const features = [
  {
    icon: MousePointer2,
    title: "Interactive hotspots",
    text: "Information, images, video, brochures and enquiry actions placed directly inside the view.",
  },
  {
    icon: Navigation,
    title: "Guided navigation",
    text: "A clear route between rooms, amenities and key locations — from the approach road to the show villa.",
  },
  {
    icon: Palette,
    title: "Your brand throughout",
    text: "Logo, colours, labels and buttons styled to match your brand.",
  },
  {
    icon: Glasses,
    title: "VR mode",
    text: "One tap switches the tour to VR, so visitors can stand inside the space on a headset.",
  },
];

const featuredUseCases = [
  {
    title: "Real estate & plotted layouts",
    text: "Show villas, apartments and plots together with the roads, amenities and views around them.",
    image: IMG.villas,
    alt: "Street of modern villas in a gated community",
  },
  {
    title: "Hotels & resorts",
    text: "Turn rooms, facilities and surroundings into a booking journey guests can explore.",
    image: IMG.resort,
    alt: "Resort infinity pool overlooking green hills",
  },
  {
    title: "Interiors & show homes",
    text: "Let buyers step into finished interiors and model units before they ever visit.",
    image: IMG.interior,
    alt: "Bright show-home living room with a garden view",
  },
];

const moreUseCases = [
  {
    icon: GraduationCap,
    title: "Campuses",
    text: "Guide students and visitors through buildings and facilities.",
  },
  {
    icon: Building2,
    title: "Commercial spaces",
    text: "Present offices, retail units and shared facilities with clarity.",
  },
  {
    icon: CalendarDays,
    title: "Events & exhibitions",
    text: "Extend a physical event into a shareable digital experience.",
  },
];

const comparison = [
  {
    topic: "Availability",
    before: "Office hours and booked appointments",
    after: "Open 24/7 from a link, QR code or your website",
  },
  {
    topic: "Reach",
    before: "Buyers travel to the site to see it",
    after: "Explore from any city, on any device",
  },
  {
    topic: "Information",
    before: "Brochures, PDFs and phone calls, all separate",
    after: "Details, media and enquiry actions inside the view",
  },
  {
    topic: "First visits",
    before: "Many visits from buyers who are still unsure",
    after: "Visitors arrive already knowing the space",
  },
  {
    topic: "Updates",
    before: "Reprint and resend for every change",
    after: "Update hotspots and content at any time",
  },
  {
    topic: "Presentation",
    before: "Generic listing photos",
    after: "A premium experience under your own brand",
  },
];

const integrations = [
  {
    icon: MapPin,
    title: "Image Mapping integration",
    text: "Connect 360° scenes to an interactive master layout with clickable plots, live availability, pricing, brochures and enquiries.",
    image: IMG.plotsModel,
    alt: "Model of a plotted master plan with available plots highlighted",
  },
  {
    icon: Layers3,
    title: "3D immersive web app",
    text: "Blend panoramic scenes with interactive 3D models, guided camera movement, unit selection and rich project content.",
    image: IMG.apartmentModel,
    alt: "Cutaway model of an apartment building with one unit highlighted",
  },
];


/* ── shared bits ─────────────────────────────────────────────────────────── */

const reveal = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" },
  },
};

// Light tones only: the page alternates white and a soft grey, with no black
// bands.
const tones = {
  light: "bg-background text-foreground",
  muted: "border-y border-border bg-muted text-foreground",
};

/**
 * One shell for every content section — same container width, gutters and
 * vertical rhythm — so each heading and the grid beneath it share one left
 * edge. Tones alternate down the page.
 */
const Section = ({ id, tone = "light", children }) => (
  <section id={id} className={`scroll-mt-24 ${tones[tone]}`}>
    <div className="mx-auto max-w-7xl px-4 py-20 md:px-8 md:py-28">{children}</div>
  </section>
);

/**
 * Section header: a bold line, then a thin italic line (the same pairing as
 * the hero and the CTA), with the supporting copy beside it on large screens
 * and stacked on small ones. No number chip, label or top rule. Every title on
 * this page is set like the home page's section titles (<SectionHeader>):
 * 30 → 38 → 44px, bold.
 */
const SectionHead = ({ title, italic, text }) => (
  <header>
    <div className="grid gap-5 lg:grid-cols-12 lg:items-end lg:gap-10">
      <h2 className="text-[30px] font-bold leading-[1.08] tracking-[-.04em] sm:text-[38px] lg:text-[44px] lg:col-span-7">
        {title}
        {italic ? (
          <>
            <br />
            <span className={`${displayThinItalic.className} tracking-[-.03em] text-foreground/80`}>
              {italic}
            </span>
          </>
        ) : null}
      </h2>
      {text ? (
        <p className="max-w-xl text-sm leading-7 text-muted-foreground lg:col-span-5">{text}</p>
      ) : null}
    </div>
  </header>
);

/* hotspot marker — static, with a soft halo */
const Pin = () => (
  <span className="block size-3.5 rounded-full border-2 border-white bg-lumen shadow-[0_0_0_5px_rgba(200,246,60,.28)]" />
);

/*
 * A transparent cutout, placed straight on the section background: no panel,
 * border or box around it. The only thing added is a soft drop shadow that
 * follows the object's own outline. `pad` keeps it off the edges of its
 * layout slot.
 */
const Cutout = ({ src, alt, sizes, pad = "p-4 sm:p-6", className = "" }) => (
  <Image
    src={src}
    alt={alt}
    fill
    sizes={sizes}
    className={`object-contain ${pad} drop-shadow-[0_24px_26px_rgba(15,23,42,0.13)] ${className}`}
  />
);

/* ── sections ────────────────────────────────────────────────────────────── */

const OverviewSection = () => (
  <Section id="overview">
    <SectionHead
      title="A site visit"
      italic="that never closes."
      text="Our 360° virtual tours let buyers and guests explore every room, plot and amenity on their own time — from a link, a QR code or your website. Built in Bangalore for projects across India, with clear navigation and well-placed details that make the tour useful, not just impressive."
    />

    <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
      {/* devices, free on the section background: the tour on a tablet, with
          a VR headset in front */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={reveal}
        className="relative min-h-[300px] sm:min-h-[440px] lg:col-span-7"
      >
        <div className="absolute inset-x-0 bottom-[20%] top-[2%]">
          <Cutout
            src={IMG.tablet}
            alt="360° tour of a plotted layout running on a tablet"
            sizes="(max-width:1024px) 92vw, 54vw"
            pad="p-0"
          />
        </div>
        <div className="absolute bottom-0 right-0 aspect-square w-[40%] sm:w-[36%]">
          <Cutout
            src={IMG.headset}
            alt="VR headset for viewing 360° virtual tours"
            sizes="(max-width:1024px) 40vw, 22vw"
            pad="p-0"
          />
        </div>
      </motion.div>

      {/* stats */}
      <div className="divide-y divide-border rounded-[28px] border border-border bg-background lg:col-span-5">
        {stats.map(({ icon: Icon, value, text, highlight }) => (
          <div key={value} className="flex items-center gap-4 px-5 py-4 sm:px-6">
            <span
              className={`flex size-11 shrink-0 items-center justify-center rounded-2xl ${
                highlight ? "bg-lumen text-lumen-foreground" : "bg-muted text-foreground"
              }`}
            >
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <div className="text-lg font-semibold tracking-tight">{value}</div>
              <div className="text-xs leading-5 text-muted-foreground">{text}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </Section>
);

const PlacementsSection = () => (
  <Section tone="muted">
    <SectionHead
      title="One tour,"
      italic="everywhere buyers look."
      text="Build it once and put it to work wherever your buyers already are: online, in print and at the sales office."
    />

    {/* free-standing items: no cards or borders */}
    <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {placements.map(({ icon: Icon, title, text }) => (
        <motion.li
          key={title}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={reveal}
          className="flex gap-4"
        >
          <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-lumen text-lumen-foreground">
            <Icon className="size-5" />
          </span>
          <div>
            <h3 className="text-lg font-semibold tracking-[-.02em]">{title}</h3>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{text}</p>
          </div>
        </motion.li>
      ))}
    </ul>
  </Section>
);

const FeaturesSection = () => (
  <Section>
    <SectionHead
      title="Every interaction"
      italic="has a purpose."
      text="A focused set of tools that helps visitors explore naturally — and take the next step with confidence."
    />

    <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
      {/* one tour scene with labelled hotspots */}
      <motion.figure
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        variants={reveal}
        className="lg:col-span-7"
      >
        <div className="relative aspect-[3/2] overflow-hidden rounded-[24px] border border-border bg-background">
          <Image
            src={IMG.aerial}
            alt="Drone tour scene of a villa layout with hotspots"
            fill
            className="object-cover"
            sizes="(max-width:1024px) 100vw, 58vw"
          />
          {/* the pin's centre sits on (x, y); labels near the right edge flip left */}
          {hotspots.map(({ x, y, label, labelLeft }) => (
            <div
              key={label}
              className="absolute flex items-center gap-2"
              style={{
                left: `${x}%`,
                top: `${y}%`,
                flexDirection: labelLeft ? "row-reverse" : "row",
                transform: labelLeft
                  ? "translate(calc(-100% + 7px), -50%)"
                  : "translate(-7px, -50%)",
              }}
            >
              <Pin />
              <span className="whitespace-nowrap rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-neutral-900 shadow-sm backdrop-blur">
                {label}
              </span>
            </div>
          ))}
        </div>
        <figcaption className="mt-3 text-xs text-muted-foreground">
          Hotspots placed on an aerial scene from a drone tour.
        </figcaption>
      </motion.figure>

      {/* the four capabilities */}
      <ul className="divide-y divide-border overflow-hidden rounded-[24px] border border-border bg-background lg:col-span-5">
        {features.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex gap-4 p-5 sm:p-6">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-lumen text-lumen-foreground">
              <Icon className="size-[18px]" />
            </span>
            <div>
              <h3 className="text-lg font-semibold tracking-[-.02em]">{title}</h3>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

const UseCasesSection = () => (
  <Section tone="muted">
    <SectionHead
      title="Built for spaces"
      italic="worth exploring."
      text="Anywhere a visitor needs to understand a place before they arrive, a 360° tour does the first walkthrough for you."
    />

    <div className="mt-12 grid gap-5 md:grid-cols-3">
      {featuredUseCases.map(({ title, text, image, alt }) => (
        <motion.article
          key={title}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={reveal}
          className="group flex flex-col overflow-hidden rounded-[26px] border border-border bg-background"
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image
              src={image}
              alt={alt}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width:768px) 100vw, 33vw"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold tracking-[-.03em]">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
          </div>
        </motion.article>
      ))}
    </div>

    <div className="mt-5 grid gap-px overflow-hidden rounded-[24px] border border-border bg-border sm:grid-cols-3">
      {moreUseCases.map(({ icon: Icon, title, text }) => (
        <div key={title} className="flex items-start gap-4 bg-background p-5 sm:p-6">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">
            <Icon className="size-5" />
          </span>
          <div>
            <h3 className="text-base font-semibold tracking-[-.02em]">{title}</h3>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">{text}</p>
          </div>
        </div>
      ))}
    </div>
  </Section>
);

const BenefitsSection = () => (
  <Section>
    <SectionHead
      title="More clarity."
      italic="Better-qualified conversations."
      text="What changes for your sales and marketing team when every visitor can explore the space on their own."
    />

    <div className="mt-12 overflow-hidden rounded-[26px] border border-border bg-background">
      {/* column headings (desktop) */}
      <div className="hidden grid-cols-12 gap-6 border-b border-border px-6 py-4 text-[10px] font-semibold uppercase tracking-[.18em] text-muted-foreground md:grid">
        <div className="col-span-2" />
        <div className="col-span-5">Traditional site visit</div>
        <div className="col-span-5 flex items-center gap-2 text-foreground">
          <span className="size-2 rounded-full bg-lumen" />
          With a 360° tour
        </div>
      </div>

      <ul className="divide-y divide-border">
        {comparison.map(({ topic, before, after }) => (
          <li key={topic} className="grid gap-3 px-6 py-5 md:grid-cols-12 md:items-center md:gap-6">
            <div className="text-sm font-semibold md:col-span-2">{topic}</div>
            <div className="flex items-start gap-3 text-sm text-muted-foreground md:col-span-5">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-muted">
                <X className="size-3" />
              </span>
              {before}
            </div>
            <div className="flex items-start gap-3 text-sm font-medium md:col-span-5">
              <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-lumen text-lumen-foreground">
                <Check className="size-3" />
              </span>
              {after}
            </div>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

const IntegrationsSection = () => (
  <Section tone="muted">
    <SectionHead
      title="Connect the tour"
      italic="to your sales journey."
      text="Combine your virtual tour with interactive project tools to give customers one seamless place to explore, compare and enquire."
    />

    <div className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
      {integrations.map(({ icon: Icon, title, text, image, alt }) => (
        // no card or frame: the PNG model floats free above its copy
        <motion.article
          key={title}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          variants={reveal}
          className="group flex flex-col"
        >
          <div className="relative aspect-[4/3]">
            <Cutout
              src={image}
              alt={alt}
              sizes="(max-width:768px) 100vw, 50vw"
              pad="p-2 sm:p-4"
              className="transition-transform duration-700 group-hover:-translate-y-1.5"
            />
          </div>

          <div className="mt-6 flex flex-1 flex-col">
            <h3 className="flex items-center gap-3 text-2xl font-semibold tracking-[-.035em]">
              <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-lumen text-lumen-foreground">
                <Icon className="size-5" />
              </span>
              {title}
            </h3>
            <p className="mt-3 max-w-lg text-sm leading-6 text-muted-foreground">{text}</p>
            <Link
              href="/contact-us"
              className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-foreground underline decoration-lumen decoration-2 underline-offset-[6px]"
            >
              Build this integration
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </motion.article>
      ))}
    </div>
  </Section>
);

const FaqSection = () => (
  <Section id="faq">
    <SectionHead title="Everything" italic="you need to know." />

    <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
      <aside className="lg:col-span-4">
        <div className="overflow-hidden rounded-[22px] border border-border bg-muted lg:sticky lg:top-28">
          <div className="p-6">
            <h3 className="text-lg font-semibold tracking-[-.02em]">
              Have a project-specific question?
            </h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              We’ll help define the right experience for your space and audience.
            </p>
            <Link
              href="/contact-us"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
            >
              Talk to our team
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </aside>

      <div className="divide-y divide-border border-y border-border lg:col-span-8">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium sm:text-base">
              {faq.question}
              <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
            </summary>
            <p className="max-w-2xl pt-3 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
          </details>
        ))}
      </div>
    </div>
  </Section>
);

/*
 * The card is painted in the little planet's own sky so the globe melts into
 * it, and the planet's light horizon haze is spread out across the card.
 *
 *  - SKY_BG: #0261c8 is the image's outer sky (median at 85–97% of its radius,
 *    clouds excluded); the left edge deepens slightly behind the copy.
 *  - PLANET_MASK keeps the ground and fades the photo out inside its haze ring
 *    (62–74% of its radius), before its darker outer band.
 *  - SKY_GLOW takes over from there: it starts as a light horizon haze (a
 *    touch brighter than the photo's, so the ground keeps a glowing rim) and
 *    eases out to the card blue over ~2.4 planet radii, so the sky around the
 *    globe is one soft gradient instead of a ring. Stops are in glow radii;
 *    the glow is 2.4× the planet box, so planet radius 1.0 ≈ 42%.
 */
const SKY_BG = "linear-gradient(100deg, #0254b4 0%, #0261c8 50%)";
const PLANET_MASK = "radial-gradient(closest-side, #000 62%, transparent 74%)";
const SKY_GLOW =
  "radial-gradient(closest-side, #a3bae2 0%, #a3bae2 27%, #8eaae0 31%, #6d97da 36%, #4886d6 44%, #2472d0 58%, #0d68cb 74%, rgba(2,97,200,0) 100%)";

const ClosingCta = () => (
  // No top padding: it follows the FAQ section, which already ends with py-28.
  // Same container as <Section> and the footer (max-w-7xl, gutters inside),
  // so the card's edges line up with the content above and below it.
  <section className="pb-20 md:pb-28">
    <div className="mx-auto max-w-7xl px-4 md:px-8">
      <div
        className="relative overflow-hidden rounded-[30px] text-white"
        style={{ background: SKY_BG }}
      >
        {/* The card's height comes from the copy alone. On large screens the
            planet sits behind the right side; its faded outer sky may run past
            the card edge, which is invisible because it matches the card. */}
        <div className="relative z-10 px-6 pt-12 sm:px-12 lg:max-w-[58%] lg:py-20">
          <h2 className="text-balance text-[30px] font-bold leading-[1.08] tracking-[-.04em] sm:text-[38px] lg:text-[44px]">
            Turn every screen
            <br />
            <span className={`${displayThinItalic.className} tracking-[-.03em] text-white/85`}>
              into a site visit.
            </span>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/75 sm:text-base">
            360°, drone and 3D, scoped to your space.
          </p>
          <Link
            href="/getstarted"
            className="group mt-8 inline-flex h-12 items-center gap-3 rounded-full bg-lumen pl-6 pr-2 text-sm font-semibold text-lumen-foreground transition-transform hover:-translate-y-0.5"
          >
            Start your project
            <span className="inline-flex size-8 items-center justify-center rounded-full bg-neutral-950 text-lumen transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
        </div>
  
        {/* Below lg it follows the copy, pulled up into the padding (its outer
            ring is transparent); from lg it floats on the right. */}
        <div className="relative mx-auto -mt-4 aspect-square w-64 sm:w-72 lg:absolute lg:right-[4%] lg:top-1/2 lg:m-0 lg:w-[420px] lg:-translate-y-1/2">
          {/* the planet's sky, spread out over the card */}
          <div
            className="pointer-events-none absolute -inset-[70%]"
            style={{ background: SKY_GLOW }}
          />
          <div
            className="absolute inset-0"
            style={{
              WebkitMaskImage: PLANET_MASK,
              maskImage: PLANET_MASK,
            }}
          >
            <Image
              src={IMG.planet}
              alt="Little-planet view of the aerial panorama"
              fill
              className="object-contain"
              sizes="(min-width: 1024px) 420px, 288px"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

/* ── page ────────────────────────────────────────────────────────────────── */

/*
 * Reading order: what it is → where it's used → what it does → who it's
 * for → why it matters → how far it can go → questions → CTA.
 */
export default function VirtualTourPage({ service }) {
  return (
    // overflow-x: clip, not overflow-hidden — `hidden` makes <main> a scroll
    // container, which stops the panorama hero's sticky viewport from sticking.
    <main className="bg-background text-foreground" style={{ overflowX: "clip" }}>
      <PanoramaHero service={service} />
      <OverviewSection />
      <PlacementsSection />
      <FeaturesSection />
      <UseCasesSection />
      <BenefitsSection />
      <IntegrationsSection />
      <FaqSection />
      <ClosingCta />
    </main>
  );
}
