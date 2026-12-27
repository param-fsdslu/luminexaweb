"use client";

import { useEffect, useRef, useState } from "react";
import { reveal } from "@/lib/revealed";
import { LOGO_SCRIPT, LOGO_SECONDS } from "./loader/logoExtrude";

/**
 * Full-screen loading screen: the Luminexa logo is traced on a floor grid, rises
 * into blocks, and turns to face the visitor.
 *
 * It never waits for the page's scripts. The animation is written into the HTML
 * and starts as soon as it is read, and the overlay fades by itself in CSS
 * (lxDone) once it has played, however late the scripts arrive. They then only
 * remove it and give the scroll back.
 *
 * Always black on plain white: the site has no dark palette.
 */
const PLAY = 2300; // ms the logo plays for
const PAUSE = 150; // ms it stands finished
const FADE = 300;

const HTML = `
<style>
  .logo-reveal { animation:lxDone ${FADE}ms linear ${PLAY + PAUSE}ms both }
  .logo-reveal luminexa-logo { display:block; width:min(64vw,300px); aspect-ratio:5/2 }
  @keyframes lxDone { to { opacity:0; visibility:hidden } }
  @media (prefers-reduced-motion:reduce) { .logo-reveal { animation-delay:700ms } }
</style>
<luminexa-logo role="img" aria-label="Luminexa" speed="${(LOGO_SECONDS / (PLAY / 1000)).toFixed(2)}"></luminexa-logo>
<script>${LOGO_SCRIPT}
// led by the clock of the fade, so that it has always finished when that begins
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
    const left = fade ? fade.effect.getComputedTiming().endTime - (fade.currentTime ?? 0) : PLAY + PAUSE + FADE;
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
      className="logo-reveal fixed inset-0 z-[10000] flex items-center justify-center bg-white"
      dangerouslySetInnerHTML={CONTENTS}
    />
  );
};

export default Loader;
