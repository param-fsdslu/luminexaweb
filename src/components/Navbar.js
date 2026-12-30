"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu } from "lucide-react";
import { Button } from "./ui/button";
import DesktopMenu from "./nav/DesktopMenu";
import MobileMenu from "./nav/MobileMenu";
import Dock from "./nav/Dock";
import { servicePath } from "@/data/servicePaths";

// Pages whose hero fills the screen under the bar (it carries
// [data-hero-screen]): there the bar is clear, with white text.
const CLEAR_NAV_PATHS = ["/", servicePath("360-virtual-tour")];

// Pages that need the frosted background on even at scroll-top, so the dark nav
// text stays legible. (None now.)
const SOLID_NAV_PATHS = [];

const Navbar = ({ isScrolled }) => {
  const pathname = usePathname();
  const solidNav = SOLID_NAV_PATHS.includes(pathname);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showDock, setShowDock] = useState(false);
  // the drop-down on large screens
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

  // a new page closes the menus
  useEffect(() => {
    setMenuOpen(false);
    setMobileMenuOpen(false);
  }, [pathname]);

  // so do Escape and scrolling on
  useEffect(() => {
    if (!menuOpen && !mobileMenuOpen) return undefined;
    const from = window.scrollY;
    const close = () => {
      setMenuOpen(false);
      setMobileMenuOpen(false);
    };
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      close();
      menuButtonRef.current?.focus();
    };
    const onScroll = () => {
      if (Math.abs(window.scrollY - from) > 80) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [menuOpen, mobileMenuOpen]);

  // Hide/Show top navbar based on scroll direction
  const [hideTopNav, setHideTopNav] = useState(false);
  const lastYRef = useRef(0);
  const heroRef = useRef(null);

  // Where the hero fills the screen under the bar: while it is there the bar is
  // clear, with white text. Over the open menu, which is ink, it is too.
  const [heroBehind, setHeroBehind] = useState(true);
  const clear = menuOpen || (CLEAR_NAV_PATHS.includes(pathname) && heroBehind);

  useEffect(() => {
    // a new page brings a new hero
    heroRef.current = null;
    const findHero = () =>
      document.querySelector("[data-hero]") || document.querySelector("main section");

    const onScroll = () => {
      const y = window.scrollY || 0;

      // Until the page's hero has scrolled out of view (on the home page: until
      // the scroll-played film is over) the top bar stays put and the bottom
      // pill stays hidden. A page without a hero counts one screen of scrolling.
      if (!heroRef.current?.isConnected) heroRef.current = findHero();
      const hero = heroRef.current;
      const heroGone = hero ? hero.getBoundingClientRect().bottom <= 0 : y > window.innerHeight;
      setShowDock(heroGone);
      const screen = document.querySelector("[data-hero-screen]");
      // (the home hero's last stretch has faded into the page: dark text again by
      // then; a "solid" one stays dark until it has left the bar)
      const until = screen?.dataset.heroScreen === "solid" ? 48 : window.innerHeight * 0.3;
      setHeroBehind(!screen || screen.getBoundingClientRect().bottom > until);

      const lastY = lastYRef.current;
      const delta = y - lastY;

      // past the hero, the top bar hides on the way down and returns on the way up
      if (!heroGone) setHideTopNav(false);
      else if (Math.abs(delta) > 8) setHideTopNav(delta > 0);

      lastYRef.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname?.startsWith(href);
  };

  return (
    <>
      {/* behind the open drop-down: a click anywhere closes it */}
      <div
        aria-hidden
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 hidden bg-black/50 transition-opacity duration-300 lg:block ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      {/* TOP NAVBAR: no line under it, on any page */}
      <motion.header
        initial={false}
        animate={{ y: hideTopNav && !menuOpen ? -90 : 0, opacity: hideTopNav && !menuOpen ? 0.2 : 1 }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        className={`sticky top-0 z-50 w-full px-4 transition-[background-color] duration-300 md:px-10 ${
          clear ? "" : `backdrop-blur-lg ${isScrolled || solidNav ? "bg-background/80" : ""}`
        }`}
      >
        {/* a soft shade that keeps the white text readable over the hero */}
        <div
          aria-hidden
          className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-black/55 to-transparent transition-opacity duration-300 ${
            clear ? "opacity-100" : "opacity-0"
          }`}
        />

        <div className="flex h-16 items-center justify-between">
          {/* Logo icon + tagline */}
          <Link href="/" aria-label="Luminexa home" className="flex shrink-0 items-center gap-3">
            <Image
              src="/logo3-icon.png"
              width={32}
              height={32}
              alt="Luminexa"
              className={`size-8 object-contain transition duration-300 ${clear ? "invert" : ""}`}
              priority
            />
            <span
              className={`whitespace-nowrap text-xs transition-colors duration-300 ${
                clear ? "text-white/75" : "text-muted-foreground"
              }`}
            >
              • Elevate with AI
            </span>
          </Link>

          {/* Large screens: Get Started (an arrow), there only while the menu is
              open, and the bars that drop the menu */}
          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/getstarted"
              aria-label="Get Started"
              className={`group flex h-10 w-[72px] items-center justify-center rounded-full bg-lumen outline-offset-4 transition-[opacity,scale,visibility] duration-300 focus-visible:!outline-2 motion-reduce:transition-none ${
                menuOpen ? "" : "invisible scale-90 opacity-0"
              } ${
                clear ? "focus-visible:!outline-white" : "focus-visible:!outline-foreground"
              }`}
            >
              <ArrowUpRight
                aria-hidden
                strokeWidth={2.8}
                className="size-5 text-lumen-foreground transition-[rotate] duration-300 group-hover:rotate-45 motion-reduce:transition-none"
              />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen((open) => !open)}
              className={`group -mr-2 flex size-11 items-center justify-center rounded-md transition-colors duration-300 focus-visible:!outline-2 focus-visible:!outline-current ${
                clear ? "text-white" : "text-foreground"
              }`}
            >
              {/* two bars that cross into an X; the short one fills out when pointed at */}
              <span aria-hidden className="relative block h-3.5 w-7">
                <span
                  className={`absolute right-0 h-[2px] w-7 bg-current transition-all duration-300 ${
                    menuOpen ? "top-1.5 rotate-45" : "top-0.5"
                  }`}
                />
                <span
                  className={`absolute right-0 h-[2px] bg-current transition-all duration-300 ${
                    menuOpen ? "top-1.5 w-7 -rotate-45" : "top-2.5 w-[18px] group-hover:w-7"
                  }`}
                />
              </span>
            </button>
          </div>

          {/* Phones and tablets */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
              className={`-mr-2 rounded-full ${clear ? "text-white hover:bg-white/15 hover:text-white" : ""}`}
            >
              <Menu className="size-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </div>
        </div>

        <DesktopMenu id="site-menu" open={menuOpen} onClose={() => setMenuOpen(false)} isActive={isActive} />
      </motion.header>

      <AnimatePresence>
        {mobileMenuOpen && <MobileMenu onClose={() => setMobileMenuOpen(false)} isActive={isActive} />}
      </AnimatePresence>

      {/* always mounted, so its icons are there before it first slides in */}
      <Dock visible={showDock && !mobileMenuOpen && !menuOpen} isActive={isActive} />
    </>
  );
};

export default Navbar;
