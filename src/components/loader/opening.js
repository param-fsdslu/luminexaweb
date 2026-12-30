/**
 * What is behind the loading screen's logo, and how it opens: plain white, which
 * clears onto the page as the logo passes the visitor. Loader writes it into the
 * page's HTML, so it is there at once.
 * Only transform and opacity are animated, so it stays smooth while the page's
 * scripts load.
 */

/** The whole opening, in ms, from when the logo has finished */
export const OPENING = 1200;
const CLEAR = 620;

/* On the home page the hero's first title comes into focus as it clears, word by
   word: the .opening-word spans in HeroSection, each with its place in --word. It
   ends as the hero itself has them, and the last is there before OPENING is over. */
const WORDS = { from: 260, step: 70, last: 580 };

/** `opens`: when, in ms, the logo has finished */
export const openingStyle = (opens) => `
  .lx-back { position:absolute; inset:0; background:#fff; animation:lx-clear ${CLEAR}ms ease-in-out ${opens}ms both }
  .logo-reveal luminexa-logo { animation:lx-pass 260ms ease-in ${opens}ms both }
  .logo-reveal ~ * .opening-word { animation:lx-word ${WORDS.last}ms cubic-bezier(.2,.7,.2,1) calc(${opens + WORDS.from}ms + var(--word) * ${WORDS.step}ms) backwards }
  @keyframes lx-clear { to { opacity:0 } }
  @keyframes lx-pass { to { opacity:0; transform:scale(1.4) } }
  @keyframes lx-word { from { opacity:0; transform:translate3d(0,14px,0) scale(.95); filter:blur(10px) } }
  @media (prefers-reduced-motion:reduce) {
    .logo-reveal *, .logo-reveal ~ * .opening-word { animation:none !important }
  }`;

export const BACK = `<div class="lx-back" aria-hidden="true"></div>`;
