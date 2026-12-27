"use client";

/**
 * Client-side site chrome: loader, smooth scroll, scroll progress, navbar, footer
 * and the cookie banner.
 *
 * Split out of layout.js so the root layout can stay a server component and export
 * real `metadata`. Previously the layout was `"use client"` and hardcoded a <head>
 * block, which meant every route shipped the same <title> and — worse — the same
 * `<link rel="canonical" href="https://luminexa.in/">`, telling search engines that
 * every page was a duplicate of the homepage.
 */

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "@/components/theme-provider";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import SmoothScroll from "@/components/motion/SmoothScroll";
import ScrollProgress from "@/components/motion/ScrollProgress";
import CookieNotice from "@/components/CookieNotice";
import { trackPageview, startEngagementTracking } from "@/lib/siteAnalytics";

/* -------------------------------------------------------------------------- */
/*  Site chrome                                                                */
/* -------------------------------------------------------------------------- */
export default function SiteChrome({ children }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname();

  // Navbar scroll
  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // GA page tracking (SPA)
  useEffect(() => {
    if (typeof window !== "undefined" && window.gtag) {
      window.gtag("config", "G-3CM0LCLPFT", { page_path: pathname });
    }
  }, [pathname]);

  // First-party tracking, in parallel with GA. GA's data can only be read back
  // from Google as aggregates, so the CRM's Website Traffic page is fed from
  // our own /api/track instead. Mounted once; the pageview fires per route.
  useEffect(() => startEngagementTracking(), []);

  useEffect(() => {
    trackPageview(pathname);
  }, [pathname]);

  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <Loader />
      <SmoothScroll />
      <ScrollProgress />
      <Navbar isScrolled={isScrolled} mounted={mounted} />
      {children}
      <CookieNotice />
      {/* The 3D Immersive "new launch" popup (components/WelcomePopup.js) is
          switched off; mount <WelcomePopup /> here again to bring it back. */}
      <Footer />
    </ThemeProvider>
  );
}
