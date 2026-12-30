"use client";

/**
 * The links at the bottom of the screen, below the hero of every page: the logo,
 * for the home page, in a short white pill of its own, and beside it a wide white
 * bar of black icons that ends in a lime pill with an arrow, for the Get
 * Started page. The one pointed at grows a little. The names are for screen readers and
 * the browser's own tooltip. On phones it is as wide as the page's text, and
 * the icons share the width.
 */

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Images, Shapes, UsersRound } from "lucide-react";

const ITEMS = [
  { href: "/services", label: "Capabilities", icon: Shapes },
  { href: "/portfolio", label: "Our Work", icon: Images },
  { href: "/about-us", label: "About Nex", icon: UsersRound },
];

const SHELL =
  "rounded-full bg-white p-1.5 shadow-[0_2px_6px_rgba(0,0,0,0.05),0_14px_40px_-10px_rgba(0,0,0,0.22)] sm:p-2";
const LINK =
  "group relative flex h-9 items-center justify-center rounded-full text-[#0b0b0b] focus-visible:!outline-2 focus-visible:!outline-black max-sm:before:absolute max-sm:before:inset-x-0 max-sm:before:-inset-y-1.5";
const GROW = "transition-transform duration-300 group-hover:scale-[1.18]";

export default function Dock({ visible, isActive }) {
  const names = (href, label) => ({
    href,
    title: label,
    "aria-label": label,
    "aria-current": isActive(href) ? "page" : undefined,
  });

  return (
    <motion.nav
      aria-label="Quick links"
      initial={false}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      inert={!visible}
      style={{ x: "-50%", pointerEvents: visible ? "auto" : "none" }}
      className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-1/2 z-[60] w-[calc(100%-32px)] max-w-[440px] sm:w-auto sm:max-w-none"
    >
      <ul className="flex items-center gap-2 sm:gap-2.5">
        <li className={SHELL}>
          <Link {...names("/", "Home")} className={`${LINK} w-[17vw] max-w-[70px] sm:w-[60px] sm:max-w-none`}>
            {/* the triangle's middle is below its box's: lifted to look centred */}
            <span className="-translate-y-0.5">
              <Image
                src="/logo3-icon.png"
                alt=""
                width={56}
                height={56}
                className={`size-[22px] object-contain sm:size-6 ${GROW}`}
              />
            </span>
          </Link>
        </li>
        <li className="min-w-0 flex-1 sm:flex-none">
          <ul className={`flex items-center ${SHELL}`}>
            {ITEMS.map(({ href, label, icon: Icon }) => (
              <li key={href} className="flex-1 sm:flex-none">
                <Link {...names(href, label)} className={`${LINK} sm:w-[68px]`}>
                  <Icon aria-hidden strokeWidth={2.5} className={`size-[19px] sm:size-5 ${GROW}`} />
                </Link>
              </li>
            ))}
            <li className="flex-[1.35] sm:ml-2 sm:flex-none">
              <Link {...names("/getstarted", "Get Started")} className={`${LINK} bg-lumen sm:w-[58px]`}>
                <ArrowUpRight
                  aria-hidden
                  strokeWidth={2.8}
                  className="size-[17px] transition-transform duration-300 sm:size-[18px] group-hover:rotate-45"
                />
              </Link>
            </li>
          </ul>
        </li>
      </ul>
    </motion.nav>
  );
}
