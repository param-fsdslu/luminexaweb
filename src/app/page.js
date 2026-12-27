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
import ServicesPreview from "@/components/services/ServicesPreview";
import services from "@/data/serviceData";
import { SERVICE_NAMES } from "@/data/serviceNames";
import Blog from "@/app/blogs/BlogPage";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import MainProduct from "@/components/MainProduct";
import SkylineLayer from "@/components/skyline/SkylineLayer";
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

/* only what the services section shows (large, so not the software service's own
   photo: it is of another company's website) */
const SERVICES = Object.keys(SERVICE_NAMES).map((slug) => {
  const { title, description, image } = services.find((s) => s.slug === slug);
  return { slug, title, description, image: slug === "website-app-development" ? "/cus.jpg" : image };
});

export default function LandingPage() {
  return (
    <>
    {/* The city from above, on this page only: it shows where there is a
        <SkylineSpot>. MainProduct holds one, and Footer.js one behind the
        wordmark. */}
    <SkylineLayer />
    <main className="flex-1 relative">
      <script {...jsonLd(HOME_SCHEMA)} />

      {/* Hero — scroll-flown 3D city with the titles, fading into
          cloud and the page as it leaves. The sections below carry no number / label row above their
          titles (on this page only; FAQ keeps its label on /faq). */}
      <HeroSection />

      {/* Why Luminexa — industries line and numbers */}
      <LogoSection />

      {/* What's New — latest updates */}
      <WhatsNew />

      {/* PropTech — over the city, half of it under cloud (scroll-driven) */}
      <MainProduct />

      {/* Services overview */}
      <ServicesPreview services={SERVICES} />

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
    </>
  );
}
