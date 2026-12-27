"use client";

/**
 * The cookie notice, until a choice has been made: a white card in the lower
 * right corner, or right above the bottom bar (nav/Dock.js) where the two would
 * meet. "Customize" opens the kinds of cookies, with a switch
 * for those that are optional.
 *
 * The choice is kept in localStorage under "cookieConsent", where
 * src/lib/siteAnalytics.js reads it.
 */

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { displayThinItalic } from "@/components/services/displayFonts";

const COOKIE_KEY = "cookieConsent";

const KINDS = [
  { key: "necessary", name: "Necessary", what: "Required for core features." },
  { key: "analytics", name: "Analytics", what: "Usage tracking." },
  { key: "marketing", name: "Marketing", what: "Personalized ads." },
];

const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2";
const PILL = `h-9 cursor-pointer rounded-full px-4 text-[13px] font-semibold transition-colors duration-300 ${FOCUS}`;

function Switch({ name, on, onChange }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={name}
      onClick={() => onChange(!on)}
      className={`flex h-6 w-10 shrink-0 cursor-pointer items-center rounded-full p-1 transition-colors duration-300 ${FOCUS} ${
        on ? "bg-lumen" : "bg-black/15"
      }`}
    >
      <span
        className={`size-4 rounded-full transition-transform duration-300 ${on ? "translate-x-4 bg-black" : "bg-white"}`}
      />
    </button>
  );
}

export default function CookieNotice() {
  const still = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [prefs, setPrefs] = useState({ necessary: true, analytics: true, marketing: false });

  useEffect(() => {
    const stored = localStorage.getItem(COOKIE_KEY);
    if (!stored) setIsVisible(true);
  }, []);

  const save = (nextPrefs) => {
    localStorage.setItem(COOKIE_KEY, JSON.stringify(nextPrefs));
    setIsVisible(false);
  };
  const acceptAll = () => save({ necessary: true, analytics: true, marketing: true });
  const rejectAll = () => save({ necessary: true, analytics: false, marketing: false });
  const savePrefs = () => save({ ...prefs, necessary: true });

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: still ? 0 : 32 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      role="dialog"
      aria-labelledby="cookie-title"
      data-lenis-prevent
      className="fixed inset-x-4 bottom-[calc(max(16px,env(safe-area-inset-bottom))+64px)] z-[9999] max-h-[calc(100svh-108px)] overflow-y-auto rounded-[22px] bg-white p-4 text-black shadow-[0_2px_6px_rgba(0,0,0,0.05),0_24px_70px_-16px_rgba(0,0,0,0.4)] sm:bottom-[calc(max(16px,env(safe-area-inset-bottom))+68px)] sm:left-auto sm:right-6 sm:w-[330px] sm:p-5 xl:bottom-6"
    >
      <h2
        id="cookie-title"
        className="text-[17px] font-bold leading-[1.1] tracking-[-0.03em]"
        style={{ fontFamily: "var(--font-display, 'Montserrat', sans-serif)" }}
      >
        Cookie <span className={`${displayThinItalic.className} text-black/80`}>Preferences</span>
      </h2>

      <p className="mt-2 text-pretty text-[13px] leading-[1.5] text-black/65">
        We use cookies to improve your experience and analyze usage. Read our{" "}
        <Link href="/privacy-policy" className={`rounded-sm text-black underline underline-offset-4 ${FOCUS}`}>
          Privacy Policy
        </Link>
        .
      </p>

      <div
        id="cookie-kinds"
        className={`grid transition-[grid-template-rows,visibility] duration-500 ease-out motion-reduce:transition-none ${
          showSettings ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <ul className="-mx-1 min-h-0 overflow-hidden px-1">
          {KINDS.map(({ key, name, what }) => (
            <li key={key} className="flex items-center justify-between gap-4 pt-3 first:pt-4 last:pb-1">
              <span>
                <span className="block text-[13px] font-semibold leading-tight">{name}</span>
                <span className="mt-0.5 block text-[12px] text-black/60">{what}</span>
              </span>
              {key === "necessary" ? (
                <span className="shrink-0 text-[12px] font-medium text-black/60">Always on</span>
              ) : (
                <Switch name={name} on={prefs[key]} onChange={(on) => setPrefs((p) => ({ ...p, [key]: on }))} />
              )}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          aria-expanded={showSettings}
          aria-controls="cookie-kinds"
          onClick={() => setShowSettings((s) => !s)}
          className={`-ml-2 mr-auto h-9 cursor-pointer rounded-full px-2 text-[13px] font-medium text-black/65 transition-colors hover:text-black ${FOCUS}`}
        >
          {showSettings ? "Hide" : "Customize"}
        </button>
        <button type="button" onClick={rejectAll} className={`${PILL} bg-black/[0.06] hover:bg-black/[0.12]`}>
          Reject
        </button>
        <button
          type="button"
          onClick={showSettings ? savePrefs : acceptAll}
          className={`${PILL} bg-lumen text-lumen-foreground hover:bg-black hover:text-white`}
        >
          {showSettings ? "Save" : "Accept"}
        </button>
      </div>
    </motion.div>
  );
}
