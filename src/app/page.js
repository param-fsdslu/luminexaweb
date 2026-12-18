"use client";

import React from "react";
import HeroSection from "@/components/HeroSection";
import WhatsNew from "@/components/WhatsNew";
import LogoSection from "@/components/LogoSection";
import FeatureSection from "@/components/FeatureSection";
import WorkingSection from "@/components/WorkingSection";
import ServicesOverview from "@/components/services/ServicesOverview";
import Blog from "@/app/blogs/page";
import FAQSection from "@/components/FAQSection";
import CTASection from "@/components/CTASection";
import MainProduct from "@/components/MainProduct";

export default function LandingPage() {
  return (
    <main className="flex-1 relative">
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
