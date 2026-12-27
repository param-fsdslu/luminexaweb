"use client";

/**
 * The menu on large screens: an ink panel that drops down from the top over
 * three quarters of the screen, behind the navbar's own row (so it has to sit inside the
 * <header>). Pages on the left, services beside them, two featured services on
 * the widest screens, and the social profiles along the bottom.
 *
 * It is always in the page, hidden and inert while closed, so its links are
 * there for search engines and it can open without loading anything.
 */

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin } from "lucide-react";
import { CONTACT, DISPLAY, FEATURES, NAV_ITEMS, SERVICE_GROUPS, SOCIALS } from "./links";

const Heading = ({ children }) => <p className="text-[13px] text-white/50">{children}</p>;

export default function DesktopMenu({ id, open, onClose, isActive }) {
  /* the columns rise in one after another once the panel is on its way down */
  const rise = (i) => ({
    className: `transition-[opacity,translate] ease-out motion-reduce:transition-none ${
      open ? "translate-y-0 opacity-100 duration-500" : "-translate-y-4 opacity-0 duration-200"
    }`,
    style: { transitionDelay: open ? `${140 + i * 60}ms` : "0ms" },
  });

  return (
    <div
      id={id}
      inert={!open}
      className={`absolute inset-x-0 top-0 -z-10 hidden h-[max(75svh,min(480px,100svh))] overflow-hidden bg-[#080808] text-white transition-[clip-path,visibility] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none lg:block ${
        open ? "visible [clip-path:inset(0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
      }`}
    >
      <div data-lenis-prevent className="flex h-full flex-col overflow-y-auto px-10 pb-7 pt-[clamp(88px,14svh,168px)]">
        <div className="grid flex-1 content-start grid-cols-[1.3fr_1fr_1fr] gap-10 xl:grid-cols-[1.35fr_0.85fr_0.85fr_1.1fr] xl:gap-14">
          {/* pages: pointing at one dims the rest */}
          <nav aria-label="Main" {...rise(0)}>
            <ul className="group/list space-y-[17px]">
              {NAV_ITEMS.map(({ href, label }) => {
                const active = isActive(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={`inline-block whitespace-nowrap text-[26px] font-semibold leading-[1.2] xl:text-[30px] transition-[color,opacity] duration-200 hover:!opacity-100 group-hover/list:opacity-40 ${
                        active ? "text-lumen" : "text-white"
                      }`}
                      style={DISPLAY}
                    >
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* services */}
          {SERVICE_GROUPS.map(({ heading, items }, i) => (
            <div key={heading} {...rise(i + 1)}>
              <Heading>{heading}</Heading>
              <ul className="mt-4 space-y-1">
                {items.map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      onClick={onClose}
                      className="group flex items-center gap-3 text-balance py-1.5 text-[15px] font-medium leading-snug text-white/85 transition-colors hover:text-white"
                    >
                      <Icon
                        aria-hidden
                        className="size-[18px] shrink-0 text-white/50 transition-colors group-hover:text-lumen"
                      />
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* featured, where there is room */}
          <div className={`hidden xl:block ${rise(3).className}`} style={rise(3).style}>
            <Heading>Featured</Heading>
            <div className="mt-4 space-y-4">
              {FEATURES.map(({ href, image, title, desc }) => (
                <Link key={href} href={href} onClick={onClose} className="group flex items-center gap-4">
                  <span className="relative h-[76px] w-[116px] shrink-0 overflow-hidden rounded-xl">
                    <Image
                      src={image}
                      alt=""
                      fill
                      sizes="116px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5 text-[15px] font-semibold">
                      {title}
                      <ArrowUpRight
                        aria-hidden
                        className="size-4 text-white/50 transition-colors group-hover:text-lumen"
                      />
                    </span>
                    <span className="mt-1 block text-[13px] leading-snug text-white/55">{desc}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* place, social profiles, help */}
        <div
          className={`mt-[clamp(12px,3svh,56px)] flex shrink-0 items-center justify-between text-[13px] text-white/60 ${rise(4).className}`}
          style={rise(4).style}
        >
          <span className="flex items-center gap-2">
            <MapPin aria-hidden className="size-4" /> {CONTACT.place}
          </span>
          <div className="flex items-center gap-8">
            <ul className="flex items-center gap-1" aria-label="Follow us">
              {SOCIALS.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="flex size-9 items-center justify-center text-white/70 transition-colors hover:text-lumen"
                  >
                    <Icon aria-hidden className="size-[17px]" />
                  </a>
                </li>
              ))}
            </ul>
            <Link href="/faq" onClick={onClose} className="transition-colors hover:text-white">
              FAQ
            </Link>
            <Link href="/contact-us" onClick={onClose} className="transition-colors hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
