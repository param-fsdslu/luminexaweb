"use client";

/**
 * The menu on phones and tablets: a sheet over the whole screen, in the same
 * ink and lime as the drop-down on large ones (DesktopMenu). The pages as one
 * plain list, then the two ways to start, then contact details.
 */

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ChevronRight, Mail, MapPin, MessageCircle, Phone, X } from "lucide-react";
import { CONTACT, DISPLAY, NAV_ITEMS } from "./links";

const sheet = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.18 } },
  exit: { opacity: 0, transition: { duration: 0.16 } },
};

const panel = {
  hidden: { y: 24, opacity: 0, scale: 0.985 },
  visible: { y: 0, opacity: 1, scale: 1, transition: { duration: 0.22, ease: "easeOut" } },
  exit: { y: 24, opacity: 0, scale: 0.985, transition: { duration: 0.18, ease: "easeIn" } },
};

const row = {
  hidden: { opacity: 0, y: 10 },
  visible: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.2, ease: "easeOut" } }),
};

const MORE = [
  { href: "/faq", label: "FAQ" },
  { href: "/contact-us", label: "Support" },
  { href: "/about-us", label: "Company" },
];

/* Render inside <AnimatePresence>, while open. */
export default function MobileMenu({ onClose, isActive }) {
  return (
    <motion.div
      variants={sheet}
      initial="hidden"
      animate="visible"
      exit="exit"
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-0 z-[80] lg:hidden"
    >
      <button aria-label="Close menu" onClick={onClose} className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      <motion.div
        variants={panel}
        className="absolute inset-3 flex flex-col overflow-hidden rounded-3xl bg-[#080808] text-white shadow-2xl"
      >
        {/* header */}
        <div className="flex items-center justify-between px-6 pb-3 pt-5">
          <Link href="/" onClick={onClose} className="flex items-center gap-3">
            <Image src="/logo3-icon.png" alt="" width={30} height={30} className="size-[30px] object-contain invert" />
            <span className="leading-tight">
              <span className="block text-[15px] font-semibold">Luminexa</span>
              <span className="block text-[12px] text-white/55">AI • Mapping • XR • 3D Experiences</span>
            </span>
          </Link>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="-mr-2 flex size-11 items-center justify-center rounded-full transition-colors hover:bg-white/10"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* pages */}
        <nav aria-label="Main" data-lenis-prevent className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-2">
          <ul className="divide-y divide-white/10">
            {NAV_ITEMS.map(({ href, label, desc }, i) => {
              const active = isActive(href);
              return (
                <motion.li key={href} custom={i} variants={row}>
                  <Link
                    href={href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <span>
                      <span
                        className={`block text-[21px] font-semibold leading-tight ${active ? "text-lumen" : ""}`}
                        style={DISPLAY}
                      >
                        {label}
                      </span>
                      <span className="mt-1 block text-[13px] text-white/55">{desc}</span>
                    </span>
                    <ChevronRight aria-hidden className={`size-5 shrink-0 ${active ? "text-lumen" : "text-white/40"}`} />
                  </Link>
                </motion.li>
              );
            })}
          </ul>
        </nav>

        {/* start, and the rest */}
        <div className="px-6 pb-5 pt-4">
          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href="/getstarted"
              onClick={onClose}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-lumen text-[14px] font-semibold text-lumen-foreground"
            >
              Get Started <ArrowRight aria-hidden className="size-4" />
            </Link>
            <Link
              href="/contact-us"
              onClick={onClose}
              className="flex h-12 items-center justify-center gap-2 rounded-full bg-white/10 text-[14px] font-semibold"
            >
              Connect <MessageCircle aria-hidden className="size-4" />
            </Link>
          </div>

          <div className="mt-3 flex justify-between text-[13px] text-white/70">
            {MORE.map(({ href, label }) => (
              <Link key={label} href={href} onClick={onClose} className="py-2">
                {label}
              </Link>
            ))}
            <a href={CONTACT.phone} className="flex items-center gap-1.5 py-2">
              <Phone aria-hidden className="size-3.5" /> Call
            </a>
            <a href={CONTACT.email} className="flex items-center gap-1.5 py-2">
              <Mail aria-hidden className="size-3.5" /> Email
            </a>
          </div>
          <p className="mt-1 flex items-center gap-1.5 text-[12px] text-white/50">
            <MapPin aria-hidden className="size-3.5" /> {CONTACT.place}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
