"use client";

/**
 * Home · industries and numbers, straight under the hero.
 *
 * The industries are one large line that glides sideways with the scroll, on
 * from the hero's clouds. The figures under it keep still, to be read:
 * they have no motion, colour or frame, and sit on the page's own background.
 */

import React, { useEffect, useRef } from "react";

const STATS = [
  { figure: "60+", text: "Projects Delivered", sub: "Transforming ideas into experiences" },
  { figure: "99%", text: "Success Rate", sub: "Client satisfaction" },
  { figure: "10+", text: "Industries Served", sub: "Technology across diverse sectors" },
  { figure: "End-to-End", text: "Technology Solutions", sub: "From concept to deployment" },
];

const INDUSTRIES = [
  "Healthcare",
  "Manufacturing",
  "Retail & e-commerce",
  "Education",
  "Logistics",
  "Hospitality",
  "Finance",
  "Energy",
  "Media",
  "Government",
  "Agriculture",
  "Real estate",
];

const DISPLAY = { fontFamily: "var(--font-display, 'Montserrat', sans-serif)", letterSpacing: "-0.04em" };

const LogoSection = () => {
  const windowRef = useRef(null);
  const railRef = useRef(null);

  /* First industry to last while the line crosses the screen, bottom to top. */
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const update = () => {
      const view = windowRef.current;
      const rail = railRef.current;
      if (!view || !rail) return;
      const { top, height } = view.getBoundingClientRect();
      const along = Math.min(Math.max((window.innerHeight - top) / (window.innerHeight + height), 0), 1);
      const travel = Math.max(rail.scrollWidth - view.clientWidth, 0);
      rail.style.transform = `translate3d(${(-along * travel).toFixed(1)}px, 0, 0)`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="w-full" aria-label="Luminexa in numbers">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-10 md:px-8 md:pb-20 md:pt-14">
        {/* the same edges as the sections below */}
        <p className="text-[14px] text-muted-foreground">Built for every industry</p>
        <div
          ref={windowRef}
          className="mt-3 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_4%,black_94%,transparent)] motion-reduce:[mask-image:none]"
        >
          <ul ref={railRef} className="flex w-max items-center px-[4%] motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:px-0">
            {INDUSTRIES.map((item, i) => (
              <li
                key={item}
                className="flex items-center whitespace-nowrap text-[24px] font-bold leading-[1.4] sm:text-[30px]"
                style={DISPLAY}
              >
                {i > 0 && <span aria-hidden className="mx-4 size-2 shrink-0 rounded-full bg-lumen sm:mx-6" />}
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* all four figures at the size of the page's section titles; the last, the widest, has a wider column */}
        <div className="@container mt-14 md:mt-20">
          <dl className="grid grid-cols-[2fr_3fr] gap-x-4 gap-y-10 md:grid-cols-[1fr_1fr_1fr_1.7fr] md:gap-x-10">
            {STATS.map(({ figure, text, sub }) => (
              <div key={text} className="flex min-w-0 flex-col-reverse justify-end">
                <dt>
                  <span className="block text-[14px] font-bold leading-snug sm:text-[17px]">{text}</span>
                  <span className="mt-1 block text-[14px] text-muted-foreground sm:text-[15px]">{sub}</span>
                </dt>
                <dd
                  className="mb-4 whitespace-nowrap text-[length:min(30px,9.8cqw)] sm:text-[38px] font-bold leading-none md:mb-5 md:text-[length:min(38px,5.1cqw)] lg:text-[44px]"
                  style={DISPLAY}
                >
                  {figure}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
};

export default LogoSection;
