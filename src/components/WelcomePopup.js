"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Building2, Footprints, Rotate3d, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const SEEN_KEY = "welcomePopupSeen";
const DELAY_MS = 4500;

// Pages where the visitor is already converting — don't interrupt them.
const SKIP_PATHS = ["/getstarted", "/contact-us", "/privacy-policy"];

const features = [
  { icon: Rotate3d, label: "3D Tour" },
  { icon: Footprints, label: "Virtual Walkthrough" },
  { icon: Building2, label: "Real-time Inventory Exploration" },
];

/**
 * "New launch" announcement for 3D Immersive services — shown once per browser
 * session, ~4.5s after the visitor lands. The CTA goes straight to /getstarted.
 */
export default function WelcomePopup() {
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (SKIP_PATHS.some((p) => pathname?.startsWith(p))) return;

    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {}
    if (seen) return;

    const t = setTimeout(() => {
      setOpen(true);
      try {
        sessionStorage.setItem(SEEN_KEY, "1");
      } catch {}
    }, DELAY_MS);

    return () => clearTimeout(t);
  }, [pathname]);

  // staggered entrance for the copy
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.2 } },
  };
  const item = reduceMotion
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
      };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        // Radix auto-focuses the first non-link control on open ("Maybe later"),
        // and with no prior click the browser paints its focus ring on it.
        // Focus the dialog panel itself instead; Tab still reaches every control.
        onOpenAutoFocus={(e) => {
          e.preventDefault();
          e.currentTarget?.focus?.();
        }}
        overlayClassName="z-[10000] bg-black/45 backdrop-blur-md"
        className="z-[10001] block gap-0 outline-none overflow-hidden rounded-[28px] border border-black/5 bg-white p-0 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.45)] sm:max-w-xl md:max-w-[960px] [&>button:last-child]:right-5 [&>button:last-child]:top-5 [&>button:last-child]:rounded-full [&>button:last-child]:bg-white/80 [&>button:last-child]:p-2 [&>button:last-child]:text-neutral-900 [&>button:last-child]:opacity-100 [&>button:last-child]:shadow-md [&>button:last-child]:backdrop-blur-md [&>button:last-child]:hover:bg-white"
      >
        <div className="relative min-h-[540px] w-full md:min-h-[520px]">
          {/* Background image — pushed to the right on desktop so the copy sits on white */}
          <div className="lp-image-fade absolute inset-0 overflow-hidden md:left-[26%]">
            <Image
              src="/assets/immersive/3d-immersive.webp"
              alt="3D immersive visualization"
              fill
              sizes="(min-width: 768px) 720px, 100vw"
              className="lp-kenburns object-cover object-[70%_center]"
            />
          </div>

          {/* Legibility scrims — bottom-up on mobile, left-to-right on desktop */}
          <div className="absolute inset-0 bg-gradient-to-t from-white from-35% via-white/85 to-white/0 md:bg-gradient-to-r md:from-white md:from-30% md:via-white/70 md:to-white/0" />
          <div className="pointer-events-none absolute -left-24 -top-24 size-72 rounded-full bg-lumen/35 blur-3xl" />
          <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-black/5" />

          {/* Copy */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="relative z-10 flex min-h-[540px] max-w-[520px] flex-col justify-end p-7 text-neutral-900 md:min-h-[520px] md:justify-center md:p-14"
          >
            <motion.div variants={item}>
              <span className="lp-sheen relative inline-flex items-center gap-1.5 overflow-hidden rounded-full bg-lumen px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-lumen-foreground">
                <Sparkles className="size-3" />
                New launch
              </span>
            </motion.div>

            <motion.div variants={item}>
              <DialogTitle className="mt-5 text-[2.1rem] font-semibold leading-[1.05] tracking-tight text-neutral-900 md:text-[3.25rem]">
                3D Immersive
                <br />
                <span className="relative inline-block">
                  <span className="absolute inset-x-0 bottom-1 -z-10 h-[38%] rounded-sm bg-lumen" />
                  Experiences.
                </span>
              </DialogTitle>
            </motion.div>

            <motion.div variants={item}>
              <DialogDescription className="mt-4 max-w-md text-sm leading-relaxed text-neutral-600 md:text-base">
                Bring products, spaces and projects to life with interactive 3D,
                virtual tours and AR — built for the web, ready for every device.
              </DialogDescription>
            </motion.div>

            <motion.ul variants={item} className="mt-6 flex flex-wrap gap-2">
              {features.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white/80 px-3 py-1.5 text-[12px] font-medium text-neutral-800 shadow-sm backdrop-blur-md md:text-[13px]"
                >
                  <Icon className="size-3.5 text-neutral-900" />
                  {label}
                </li>
              ))}
            </motion.ul>

            <motion.div variants={item} className="mt-7 flex items-center gap-4">
              <Link
                href="/getstarted"
                onClick={() => setOpen(false)}
                className="group inline-flex items-center gap-2.5 rounded-full bg-neutral-900 py-2 pl-5 pr-2 text-sm font-semibold text-white shadow-xl transition hover:bg-neutral-800 active:scale-[0.98]"
              >
                Let&apos;s start
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-lumen text-lumen-foreground transition-transform duration-200 group-hover:translate-x-1">
                  <ArrowRight className="size-4" />
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-neutral-500 underline-offset-4 transition hover:text-neutral-900 hover:underline"
              >
                Maybe later
              </button>
            </motion.div>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
