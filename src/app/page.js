/**
 * Homepage — a server component, so it exports its own metadata and the site's
 * Organization + WebSite JSON-LD. Every section below is a client component.
 */

import React from "react";
import HeroSection from "@/components/HeroSection";
import WhatsNew from "@/components/WhatsNew";
import LogoSection from "@/components/LogoSection";
import FeatureSection from "@/components/FeatureSection";
import WorkingSection from "@/components/WorkingSection";
import ServicesOverview from "@/components/services/ServicesOverview";
import Blog from "@/app/blogs/BlogPage";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import MainProduct from "@/components/MainProduct";
import { pageMetadata, jsonLd, ORGANIZATION_SCHEMA, WEBSITE_SCHEMA } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Immersive Technology, 360° Virtual Tours & Mapping | Luminexa",
  description:
    "Luminexa Technologies, Bangalore, specializes in 360° virtual tours, interactive real estate mapping, 3D immersive solutions, VR web apps and digital twins across India.",
  path: "/",
  openGraph: {
    description:
      "Explore interactive real estate mapping, 360° virtual tours, 3D immersive solutions, VR web applications and digital twin technology.",
  },
  twitter: {
    title: "Luminexa Technologies | Immersive Technology Solutions",
    description:
      "360° virtual tours, interactive mapping, 3D immersive solutions and VR web application development.",
  },
});

const HOME_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [ORGANIZATION_SCHEMA, WEBSITE_SCHEMA],
};

export default function LandingPage() {
  return (
    <main className="flex-1 relative">
      <script {...jsonLd(HOME_SCHEMA)} />

      {/* Hero — scroll-scrubbed sci-fi film under the taglines + industries
          strip. The sections below carry no number / label row above their
          titles (on this page only; FAQ keeps its label on /faq). */}
      <HeroSection />

      {/* Why Luminexa — animated counters */}
      <LogoSection />

      {/* What's New — latest updates */}
      <WhatsNew />

      {/* Flagship product — visualization platform */}
      <MainProduct />

      {/* Services overview */}
      <ServicesOverview variant="preview" />

      {/* Capabilities */}
      <FeatureSection />

      {/* Process timeline (scroll-driven) */}
      <WorkingSection />

      {/* FAQ */}
      <FAQSection labelled={false} />

      {/* Latest from the blog */}
      <Blog limit={3} showNewsletter={false} />

      {/* Final CTA */}
      <CTASection />
    </main>
  );
}
