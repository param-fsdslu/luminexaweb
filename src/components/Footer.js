"use client";

import Link from "next/link";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_LINKS } from "@/data/serviceNames";
import { SkylineSpot } from "@/components/skyline/SkylineLayer";

const SocialIcon = ({ href, label, children }) => (
  <Link
    href={href}
    aria-label={label}
    className="group inline-flex size-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground"
  >
    {children}
    <span className="sr-only">{label}</span>
  </Link>
);

const LINK_GROUPS = [
  {
    title: "Product",
    links: [...SERVICE_LINKS, { label: "All Services", href: "/services" }],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/blogs" },
      { label: "Case Studies", href: "/case-studies" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Support", href: "/" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about-us" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact-us" },
    ],
  },
];

/* as on /contact-us */
const PHONE = { label: "+91 86604 49970", href: "tel:+918660449970" };
const EMAIL = { label: "support@luminexa.in", href: "mailto:support@luminexa.in" };

/* as on the home page (LogoSection.js) */
const STATS = [
  ["60+", "Projects"],
  ["10+", "Industries"],
  ["99%", "Success rate"],
];

const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Cookies", href: "/privacy-policy#cookies-analytics" },
];

/* The brand SVG as a mask, so the wordmark takes its colour from the theme */
const MARK_MASK = {
  maskImage: "url(/luminexaLogo.svg)",
  WebkitMaskImage: "url(/luminexaLogo.svg)",
  maskRepeat: "no-repeat",
  WebkitMaskRepeat: "no-repeat",
  maskPosition: "center",
  WebkitMaskPosition: "center",
  maskSize: "contain",
  WebkitMaskSize: "contain",
};

/*
 * Who we are on the left, where to go on the right; under them one row with
 * the company's details, the legal links and the social links. Space does the
 * dividing: no lines. The wordmark comes before that row, except on the home
 * page, where it ends the page on its city (globals.css): there the footer
 * holds still for the last stretch of scrolling (.footer-hold), while the
 * wordmark comes down out of the clouds and lands on the city.
 */
const Footer = () => {
  const boxRef = useRef(null);
  const footerRef = useRef(null);
  const holdRef = useRef(null);

  /* the footer is held by its end, so its height has to be known */
  useEffect(() => {
    const footer = footerRef.current;
    const measure = () => boxRef.current?.style.setProperty("--footer-height", `${footer.offsetHeight}px`);
    const ro = new ResizeObserver(measure);
    ro.observe(footer);
    return () => ro.disconnect();
  }, []);

  /* 0 with the wordmark up in the clouds, 1 as it touches down, a little before
     the page ends; its shadow gathers on the city and goes as they meet */
  const { scrollYProgress } = useScroll({ target: holdRef, offset: ["start 1.15", "end end"] });
  const land = useTransform(scrollYProgress, (p) => 1 - (1 - Math.min(p / 0.94, 1)) ** 1.5);
  const shade = useTransform(land, [0.25, 0.8, 1], [0, 0.42, 0]);

  return (
    <motion.div ref={boxRef} style={{ "--land": land, "--shade": shade }}>
      <footer ref={footerRef} className="site-footer relative w-full bg-background pb-14 overflow-hidden">
        <div className="footer-column max-w-7xl mx-auto px-4 pb-16 pt-16 md:px-8 md:pt-24">
          <div className="grid gap-x-8 gap-y-14 xl:grid-cols-12">
            {/* ================= BRAND ================= */}
            <div className="xl:col-span-4">
              <Image
                src="/logo3.png"
                width={120}
                height={32}
                alt="Luminexa"
                className="h-10 w-auto"
              />

              <p className="mt-6 max-w-md text-base xl:max-w-[340px] leading-relaxed text-muted-foreground">
                We design and build immersive digital platforms using AR, AI,
                visualization, and modern web technologies — crafted for scale,
                clarity, and real-world impact.
              </p>

              <dl className="mt-9 flex gap-10">
                {STATS.map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="mt-1 text-sm text-muted-foreground">{label}</dt>
                    <dd className="text-2xl font-semibold tracking-tight text-foreground">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* ================= LINK GROUPS ================= */}
            {/* on a phone the long list stands beside the two short ones, and the
                office under them */}
            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[repeat(4,auto)] md:justify-between xl:col-span-8"
            >
              {LINK_GROUPS.map((group, i) => (
                <div key={group.title} className={i === 0 ? "row-span-2 md:row-span-1" : ""}>
                  <h4 className="text-[15px] font-semibold text-foreground">{group.title}</h4>

                  <ul className="mt-5 space-y-3">
                    {group.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          className="group relative inline-block max-w-[250px] text-balance text-[15px] leading-snug text-muted-foreground transition-colors hover:text-foreground"
                        >
                          <span className="relative">
                            {link.label}
                            <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-lumen transition-all duration-300 group-hover:w-full" />
                          </span>
                          <ArrowUpRight className="absolute left-full top-1/2 ml-1 hidden size-3 -translate-y-1/2 opacity-0 transition-opacity group-hover:opacity-100 sm:block" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* ================= OFFICE ================= */}
              <div className="col-span-2 text-[15px] text-muted-foreground md:col-span-1">
                <h4 className="text-[15px] font-semibold text-foreground">Registered office</h4>
                <address className="mt-5 not-italic leading-relaxed">
                  No. 3895, 80 Feet Rd,
                  <br />
                  1st Phase Girinagar,
                  <br />
                  VHBCS Layout, BSK,
                  <br />
                  Bengaluru, <span className="whitespace-nowrap">Karnataka 560050</span>
                </address>
                <ul className="mt-4 space-y-3">
                  {[PHONE, EMAIL].map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className="transition-colors hover:text-foreground">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          </div>

          {/* ================= GIANT WORDMARK ================= */}
          <div className="footer-mark relative mt-14 select-none md:mt-20" aria-hidden>
            {/* on the home page this comes last, with the city behind it down to the
                end of the page (globals.css, skyline/SkylineLayer.js); elsewhere
                nothing draws here */}
            <SkylineSpot
              along="end"
              className="absolute bottom-[calc(var(--skyline-foot,0px)*-1)] left-1/2 h-[calc(100%+var(--skyline-sky,0px)+var(--skyline-foot,0px))] w-screen -translate-x-1/2"
              soft={[0, 0, 0, 0]}
              clouds={{ top: [0, 0.4] }}
              views={[
                { at: 0, x: 0, y: 0, z: 150, dist: 2300, heading: 200, pitch: 80, fov: 32, mist: 1, depth: 2500, ground: 0, opacity: 0.62 },
                { at: 1, dist: 1700, heading: 240, pitch: 64 },
              ]}
            />
            <div className="footer-mark-shade absolute inset-0 hidden">
              <div className="h-full w-full bg-black" style={MARK_MASK} />
            </div>
            <div className="footer-mark-face relative aspect-[2465/331] w-full bg-foreground/15" style={MARK_MASK} />
          </div>

          {/* ================= BOTTOM ROW ================= */}
          <div className="relative z-[1] mt-14 flex flex-col gap-6 text-sm text-muted-foreground md:mt-20 lg:flex-row lg:items-center lg:justify-between">
            <div className="leading-relaxed">
              <p>
                © {new Date().getFullYear()} Luminexa Technologies Pvt Ltd. All rights reserved.
              </p>
              <p>CIN: U62099KA2025PTC204174</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4">
              <div className="flex gap-6">
                {LEGAL_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* the icons' own padding hangs out, so they end on the column's edge */}
              <div className="-mx-2.5 flex">
                <SocialIcon
                  href="https://www.linkedin.com/company/luminexa-technologies"
                  label="LinkedIn"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:scale-105"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect width="4" height="12" x="2" y="9"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </SocialIcon>
                <SocialIcon
                  href="https://www.facebook.com/arluminexa/"
                  label="Facebook"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:scale-105"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </SocialIcon>
                <SocialIcon href="https://x.com/_luminexa" label="X">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" className="bi bi-twitter-x" viewBox="0 0 16 16" height="16" width="16">
                    <path d="M12.6 0.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867 -5.07 -4.425 5.07H0.316l5.733 -6.57L0 0.75h5.063l3.495 4.633L12.601 0.75Zm-0.86 13.028h1.36L4.323 2.145H2.865z" strokeWidth="1"></path>
                  </svg>
                </SocialIcon>
                <SocialIcon
                  href="https://www.instagram.com/_luminexa"
                  label="Instagram"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:scale-105"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </SocialIcon>
                <SocialIcon
                  href="https://www.youtube.com/@luminexaTechnologies"
                  label="YouTube"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:scale-105"
                  >
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                  </svg>
                </SocialIcon>
              </div>
            </div>
          </div>
        </div>
      </footer>
      <div ref={holdRef} aria-hidden className="footer-hold" />
    </motion.div>
  );
};

export default Footer;
