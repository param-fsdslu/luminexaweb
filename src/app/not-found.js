"use client";

/**
 * 404 · "This page is off the map."
 *
 * Built in the site's own editorial language instead of a generic error card:
 * an oversized solid "4 4" (solid, not .display-outline: the variable font's
 * overlapping contours show through a stroke, crossing the 4s with boxes)
 * with a lime lens standing in for the zero, a location ping
 * searching around it, and the bold + thin-italic headline pairing. The lens
 * leans a little toward the mouse.
 *
 * Under it, the way back: a lime "Back to home", "Go back", and a numbered
 * index of the main pages styled like the PropTech index on the home page.
 *
 * With prefers-reduced-motion nothing enters, pings or leans.
 */

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { displayThinItalic } from "@/components/services/displayFonts";

const DISPLAY = { fontFamily: "var(--font-display, 'Montserrat', sans-serif)" };
const EASE = [0.22, 1, 0.36, 1];

const ROUTES = [
  { href: "/services", title: "Capabilities", note: "AI, mapping, WebAR, 3D and more" },
  { href: "/portfolio", title: "Our work", note: "Projects we've delivered" },
  { href: "/case-studies", title: "Success stories", note: "Real results and launches" },
  { href: "/blogs", title: "Insights", note: "Guides, articles and updates" },
  { href: "/contact-us", title: "Contact us", note: "Tell us what you were looking for" },
];

const pad2 = (v) => String(v).padStart(2, "0");

export default function NotFoundPage() {
  const router = useRouter();
  const reduced = !!useReducedMotion();
  const lensRef = useRef(null);

  /* the address that missed; read after mount, since the 404 HTML can be
     prerendered under a different path */
  const [path, setPath] = useState("");
  useEffect(() => {
    setPath(window.location.pathname + window.location.search);
  }, []);

  /* the lens leans toward the pointer; its dot leans a little further */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const lx = useSpring(mx, { stiffness: 140, damping: 18, mass: 0.6 });
  const ly = useSpring(my, { stiffness: 140, damping: 18, mass: 0.6 });
  const dx = useTransform(lx, (v) => v * 0.9);
  const dy = useTransform(ly, (v) => v * 0.9);

  const onMove = (e) => {
    if (reduced || e.pointerType !== "mouse" || !lensRef.current) return;
    const r = lensRef.current.getBoundingClientRect();
    const ox = e.clientX - (r.left + r.width / 2);
    const oy = e.clientY - (r.top + r.height / 2);
    const d = Math.hypot(ox, oy) || 1;
    const pull = Math.min(d / 500, 1) * r.width * 0.07;
    mx.set((ox / d) * pull);
    my.set((oy / d) * pull);
  };
  const onLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const goBack = () => {
    if (window.history.length > 1) router.back();
    else router.push("/");
  };

  /* entrance helper: a fade and rise, skipped with reduced motion */
  const rise = (delay, y = 18) =>
    reduced
      ? { initial: false }
      : {
          initial: { opacity: 0, y },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, ease: EASE, delay },
        };

  return (
    <section
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative w-full overflow-hidden bg-background"
    >
      <div className="mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-center px-4 pb-[132px] pt-28 md:px-8 md:pt-32">
        {/* ================= the numeral: 4, a lime lens, 4 ================= */}
        <div
          aria-hidden="true"
          className="-ml-[0.04em] flex select-none items-center text-[clamp(120px,23vw,300px)] font-extrabold leading-[0.78]"
          style={{ ...DISPLAY, letterSpacing: "-0.04em" }}
        >
          <motion.span className="relative z-10 text-foreground" {...rise(0, 40)}>
            4
          </motion.span>

          <motion.span
            ref={lensRef}
            className="relative mx-[0.03em] inline-block size-[0.7em] shrink-0"
            initial={reduced ? false : { scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 160, damping: 14, delay: 0.3 }}
          >
            {/* the ping: two rings searching outward, in turn */}
            {!reduced &&
              [0, 1].map((k) => (
                <motion.span
                  key={k}
                  className="absolute inset-0 rounded-full border-2 border-foreground/15"
                  initial={{ scale: 1, opacity: 0 }}
                  animate={{ scale: [1, 1.9], opacity: [0.8, 0] }}
                  transition={{
                    duration: 2.8,
                    ease: "easeOut",
                    repeat: Infinity,
                    delay: 1.1 + k * 1.4,
                  }}
                />
              ))}

            <motion.span
              className="absolute inset-0 flex items-center justify-center rounded-full"
              style={{
                x: lx,
                y: ly,
                background:
                  "radial-gradient(circle at 34% 30%, #e8ffa6 0%, #c8f63c 48%, #b4e22b 100%)",
              }}
            >
              <motion.span
                className="block size-[0.11em] rounded-full bg-foreground"
                style={{ x: dx, y: dy }}
              />
            </motion.span>
          </motion.span>

          <motion.span className="relative z-10 text-foreground" {...rise(0.12, 40)}>
            4
          </motion.span>
        </div>

        {/* ================= the words and the way back ================= */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <motion.h1
              className="text-[30px] font-bold leading-[1.08] text-foreground sm:text-[38px] lg:text-[44px]"
              style={{ ...DISPLAY, letterSpacing: "-0.04em" }}
              {...rise(0.35)}
            >
              <span className="sr-only">404. </span>
              This page is
              <span
                className={`${displayThinItalic.className} block tracking-[-0.03em] text-foreground/80`}
              >
                off the map.
              </span>
            </motion.h1>

            <motion.div {...rise(0.45)}>
              <p className="mt-5 max-w-[440px] text-[15px] leading-[1.65] text-muted-foreground">
                The link may be broken, or the page has moved. Let&rsquo;s get
                you back on track.
              </p>
              {path && (
                <p className="mt-3 max-w-[440px] truncate text-[13px] text-muted-foreground">
                  Not found:{" "}
                  <span className="font-medium text-foreground/70">{path}</span>
                </p>
              )}

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1.5 rounded-full bg-lumen px-5 py-2.5 text-[14px] font-semibold text-lumen-foreground transition-colors hover:bg-lumen/90"
                >
                  Back to home
                  <ArrowUpRight className="size-4" />
                </Link>
                <button
                  type="button"
                  onClick={goBack}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-[14px] font-semibold text-foreground transition-colors hover:border-foreground"
                >
                  <ArrowLeft className="size-4" />
                  Go back
                </button>
              </div>
            </motion.div>
          </div>

          {/* the index of places to go, like the PropTech index on / */}
          <motion.nav
            aria-label="Popular pages"
            className="lg:col-span-5 lg:col-start-8"
            {...rise(0.55)}
          >
            <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-muted-foreground">
              Or head somewhere useful
            </p>
            <ol className="mt-4 border-t border-border">
              {ROUTES.map(({ href, title, note }, i) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="group flex items-center gap-4 border-b border-border py-3.5 transition-colors duration-300 hover:border-foreground"
                  >
                    <span className="w-6 shrink-0 text-[12px] tabular-nums tracking-[0.16em] text-foreground/40 transition-colors group-hover:text-foreground">
                      {pad2(i + 1)}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[15px] font-semibold text-foreground">
                        {title}
                      </span>
                      <span className="block truncate text-[13px] text-muted-foreground">
                        {note}
                      </span>
                    </span>
                    <ArrowRight className="size-4 shrink-0 text-foreground/40 transition-[transform,color] duration-300 group-hover:translate-x-1 group-hover:text-foreground" />
                  </Link>
                </li>
              ))}
            </ol>
          </motion.nav>
        </div>
      </div>
    </section>
  );
}
