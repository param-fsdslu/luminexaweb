/**
 * The top right corner of a photo card, cut away in a curve down to the page.
 * What it holds, a round or pill button, stands in the gap. The card is
 * `relative` and must not clip this (clip the photo in a box of its own
 * instead), so that no sliver of photo shows at the edge.
 *
 * As it is, it suits a button 48px high on a card with a radius of 28px.
 * `small` is for narrow cards: tighter curves, for a 40px button.
 */

import React from "react";

/* the curve where the cut meets the card's edge: page colour outside a
   quarter circle */
const Curve = ({ radius, style }) => (
  <span
    className="absolute"
    style={{
      background: `radial-gradient(circle at 0% 100%, transparent ${radius - 0.5}px, var(--background) ${radius + 0.5}px)`,
      ...style,
    }}
  />
);

export default function CutCorner({ children, small = false, className = "" }) {
  const r = small ? 20 : 28;
  return (
    <div
      aria-hidden
      className={`absolute -right-0.5 -top-0.5 bg-background pr-0.5 pt-0.5 ${small ? "pb-2 pl-2" : "pb-2.5 pl-2.5"} ${className}`}
      style={{ borderBottomLeftRadius: r }}
    >
      <Curve radius={r} style={{ left: -r, top: 0, width: r + 1, height: r + 2 }} />
      <Curve radius={r} style={{ right: 0, bottom: -r, width: r + 2, height: r + 1 }} />
      {children}
    </div>
  );
}

/**
 * The same cut at the bottom left, for a line of text in the page's own
 * colours. It is as big as its text and stands in the flow, so whatever holds
 * it has to put it at the card's bottom left (2px past the edges, as above).
 */
export function CutFoot({ children, className = "" }) {
  const r = 20;
  const curve = {
    width: r + 2,
    height: r + 2,
    background: `radial-gradient(circle at 100% 0%, transparent ${r - 0.5}px, var(--background) ${r + 0.5}px)`,
  };
  return (
    <div className={`relative bg-background text-foreground ${className}`} style={{ borderTopRightRadius: r }}>
      <span aria-hidden className="absolute left-0" style={{ ...curve, bottom: "calc(100% - 1px)" }} />
      <span aria-hidden className="absolute bottom-0" style={{ ...curve, left: "calc(100% - 1px)" }} />
      {children}
    </div>
  );
}
