"use client";

import { useEffect, useRef, useState } from "react";
import { reveal } from "@/lib/revealed";
import { LOGO_SCRIPT, LOGO_SECONDS } from "./loader/logoExtrude";
import { BACK, OPENING, openingStyle } from "./loader/opening";

/**
 * Full-screen loading screen: the Luminexa logo is traced on a floor grid, rises
 * into blocks, and turns to face the visitor, on white, which then clears onto
 * the page.
 *
 * It never waits for the page's scripts. The animation is written into the HTML
 * and starts as soon as it is read, and the overlay opens and goes by itself in
 * CSS (lxDone) once it has played, however late the scripts arrive. They then only
 * remove it and give the scroll back.
 *
 * Always black on plain white: the site has no dark palette.
 */
const PLAY = 2300; // ms the logo plays for
const PAUSE = 150; // ms it stands finished
const FADE = 300; // with reduced motion it only fades

const HTML = `
<style>
  .logo-reveal { animation:lxDone 1ms linear ${PLAY + PAUSE + OPENING}ms both }
  .logo-reveal luminexa-logo { position:relative; display:block; width:min(50vw,220px); aspect-ratio:5/2 }
${openingStyle(PLAY + PAUSE)}
  @keyframes lxDone { to { opacity:0; visibility:hidden } }
  @media (prefers-reduced-motion:reduce) { .logo-reveal { animation-duration:${FADE}ms; animation-delay:700ms } }
</style>
${BACK}
<luminexa-logo role="img" aria-label="Luminexa" speed="${(LOGO_SECONDS / (PLAY / 1000)).toFixed(2)}"></luminexa-logo>
<script>${LOGO_SCRIPT}
// led by the overlay's own clock, so that it has always finished when that opens
// (looked up as it plays: the browser has not made the fade yet at this point)
(function () {
  var overlay = document.querySelector(".logo-reveal"), fade;
  if (!overlay || !overlay.getAnimations) return;
  overlay.querySelector("luminexa-logo").clock = function () {
    fade = fade || overlay.getAnimations()[0];
    return ((fade && fade.currentTime) || 0) / 1000;
  };
})();
</script>`;

// One object for good: given a new one, React writes the contents again on the
// next render and the logo starts over.
const CONTENTS = { __html: HTML };

let played = false; // once per visit, not again if the page's frame is remounted

const Loader = () => {
  const [done, setDone] = useState(() => played);
  const overlayRef = useRef(null);

  useEffect(() => {
    if (done) return;
    const root = document.documentElement;
    document.body.style.overflow = "hidden";
    root.style.overflow = "hidden";

    // It began with the page's HTML, so some of it, or all, is over by now:
    // wait only for the rest.
    const fade = overlayRef.current?.getAnimations?.().find((animation) => animation.animationName === "lxDone");
    const left = fade ? fade.effect.getComputedTiming().endTime - (fade.currentTime ?? 0) : PLAY + PAUSE + OPENING;
    const timer = setTimeout(() => {
      played = true;
      reveal();
      setDone(true);
    }, Math.max(left, 0) + 30);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = "";
      root.style.overflow = "";
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      ref={overlayRef}
      role="status"
      aria-label="Loading"
      className="logo-reveal fixed inset-0 z-[10000] flex items-center justify-center"
      dangerouslySetInnerHTML={CONTENTS}
    />
  );
};

export default Loader;
