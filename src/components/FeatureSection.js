import React from "react";
import DifferenceFilm from "./DifferenceFilm";

/**
 * Home · The Luminexa difference. The whole section is the pinned film: it
 * opens at the hero frame's size, settles into the notched frame, and shows
 * the headline and the six capabilities inside it as the reader scrolls,
 * while the clip plays on a loop.
 * The section clips with overflow-clip, not -hidden, so the pin can stick.
 */
const FeatureSection = () => {
  return (
    <section
      id="features"
      className="relative w-full overflow-clip py-4 md:py-6"
    >
      {/* a faint grid behind the stage */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.14) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      <DifferenceFilm />
    </section>
  );
};

export default FeatureSection;
