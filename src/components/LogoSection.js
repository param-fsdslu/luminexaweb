"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import { FaStar, FaFire, FaCheck, FaMobileAlt } from "react-icons/fa";
import Counter from "./motion/Counter";

const LogoSection = () => {
  const highlights = useMemo(
    () => [
      { value: 60, suffix: "+", text: "Projects Delivered", sub: "Across industries", icon: FaCheck },
      { value: 99, suffix: "%", text: "Success Rate", sub: "Client satisfaction", icon: FaStar },
      { value: 10, suffix: "+", text: "Industries", sub: "Sectors served", icon: FaFire },
      { value: null, text: "Immersive UX", sub: "AR · 3D · AI", icon: FaMobileAlt },
    ],
    []
  );

  return (
    <section className="w-full border-b border-border/60">
      {/* ── Stats grid ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-border border-t border-border">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: i * 0.07, duration: 0.4, ease: "easeOut" }}
                className="@container group px-6 py-8 transition-colors duration-300 cursor-default hover:bg-foreground hover:text-background"
              >
                {/* Icon */}
                <div className="mb-4 h-10 w-10 rounded-xl border border-border bg-foreground flex items-center justify-center transition-colors duration-300 group-hover:bg-lumen group-hover:border-lumen">
                  <Icon size={16} className="text-background transition-colors duration-300 group-hover:text-lumen-foreground" />
                </div>

                {/* Big animated number / text: the same type as the section
                    titles below (<SectionHeader>) */}
                <p
                  className="mb-2 text-[30px] font-bold leading-none sm:text-[38px] lg:text-[44px]"
                  style={{ fontFamily: "var(--font-display, 'Montserrat', sans-serif)", letterSpacing: "-0.04em" }}
                >
                  {item.value !== null ? (
                    <Counter value={item.value} suffix={item.suffix} />
                  ) : (
                    // ~4.3em wide: shrinks only where the cell is too narrow
                    // for it (phones, and four across on small tablets)
                    <span className="whitespace-nowrap" style={{ fontSize: "min(1em, 22cqw)" }}>
                      AR·3D·AI
                    </span>
                  )}
                </p>

                {/* label and description: the section descriptions' size */}
                <p className="text-[13px] font-bold leading-snug sm:text-[14px]">{item.text}</p>
                <p className="text-[13px] leading-relaxed text-muted-foreground transition-colors duration-300 group-hover:text-background/60 sm:text-[14px]">
                  {item.sub}
                </p>

                {/* hover line */}
                <div className="mt-4 h-[2px] w-0 group-hover:w-8 bg-lumen transition-all duration-300 rounded-full" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LogoSection;
