/**
 * Root layout — a server component, so site-wide SEO goes through Next's `metadata`
 * export and individual pages can override it.
 *
 * This file used to be `"use client"` with a hand-written <head>. That meant every
 * route emitted the same <title> and the same
 * `<link rel="canonical" href="https://luminexa.in/">`, which tells search engines
 * that every URL is a duplicate of the homepage — and any page-level metadata was
 * appended rather than replacing it, producing two <title> tags per page.
 *
 * Note there is deliberately no site-wide `alternates.canonical`: metadata is
 * inherited by child routes, so a root canonical would reapply the same bug. Every
 * public route declares its own through pageMetadata() in src/lib/seo.js.
 *
 * The Organization + WebSite JSON-LD is on the homepage (src/app/page.js); other
 * pages' schema points at it by @id.
 */

import { Geist, Geist_Mono, Space_Grotesk, Montserrat } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import SiteChrome from "./SiteChrome";
import { SITE, SITE_NAME, LOCALE, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { KEYWORDS } from "@/lib/keywords";

/* -------------------------------------------------------------------------- */
/*  Fonts                                                                      */
/* -------------------------------------------------------------------------- */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Montserrat — primary / display & heading font. The variable font: one file
   for every weight, in-between ones included. */
const montserrat = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

/* Space Grotesk — secondary / body font */
const spaceGrotesk = Space_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

/* -------------------------------------------------------------------------- */
/*  Metadata                                                                   */
/* -------------------------------------------------------------------------- */
/* Site-wide fallbacks only. Every public route sets its own title, description,
   canonical and share card through pageMetadata() in src/lib/seo.js. */
const SITE_TITLE = "Immersive Technology, 360° Virtual Tours & Mapping | Luminexa";
const SITE_DESCRIPTION =
  "Luminexa Technologies, Bangalore, specializes in 360° virtual tours, interactive real estate mapping, 3D immersive solutions, VR web apps and digital twins across India.";

export const metadata = {
  metadataBase: new URL(SITE),
  /* Pages supply complete titles, so the template passes them through unchanged. */
  title: { default: SITE_TITLE, template: "%s" },
  description: SITE_DESCRIPTION,
  keywords: KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  /* index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1.
     Noindexed routes replace this whole object with { index: false }. */
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
    "max-video-preview": -1,
  },
  /* No og:url here: a route that forgot its own Open Graph block would otherwise
     claim to be the homepage. */
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: LOCALE,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  /* favicon.ico and apple-icon.png sit in src/app, so Next emits their tags. */
  appleWebApp: { capable: true, title: "Luminexa" },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#000000",
};

/* -------------------------------------------------------------------------- */
/*  Root Layout                                                                */
/* -------------------------------------------------------------------------- */
export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${montserrat.variable} ${spaceGrotesk.variable} antialiased`}
      >
        <SiteChrome>{children}</SiteChrome>

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-3CM0LCLPFT"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-3CM0LCLPFT');
          `}
        </Script>
      </body>
    </html>
  );
}
