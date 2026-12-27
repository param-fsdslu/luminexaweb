import React from "react";
import DifferenceFilm from "./DifferenceFilm";

/**
 * Home · The Luminexa difference. The whole section is the pinned film: it
 * fills the screen, plays with the scroll and becomes the wordmark, and that
 * then makes way for "Why Luminexa" and the six capabilities.
 * The section clips with overflow-clip, not -hidden, so the pin can stick.
 */
const FeatureSection = () => {
  return (
    <section
      id="features"
      className="relative w-full overflow-clip"
    >
      <DifferenceFilm />
    </section>
  );
};

export default FeatureSection;
