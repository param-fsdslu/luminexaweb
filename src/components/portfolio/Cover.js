/**
 * A drawn cover for a project whose picture is not in /public yet: a corner of the
 * model town from "How we work", with a route to a pin. Each project gets a part of
 * the town and a palette of its own. It is an illustration, not the project's map.
 */

import React, { useMemo } from "react";
import Town from "@/components/process/Town";
import { onScreen, routePath, walk } from "@/components/process/modelMap";

const W = 960;
const H = 720;
const LOOKS = [
  { look: "field", green: 0.62, trees: true },
  { look: "day", green: 0.3, trees: true },
  { look: "night", green: 0.14 },
  { look: "lime", green: 0.2 },
  { look: "coast", green: 0.4, trees: true },
];
const WAYS = ["RRrRRrrRr", "rrRrrRRrR", "RrrRRrrRr"];

export default function Cover({ seed }) {
  const look = LOOKS[(seed - 1) % LOOKS.length];
  const { view, points, d, pin } = useMemo(() => {
    const from = [seed * 7 - 3, seed * 4];
    const size = { cx: 104, cy: 59 };
    const [x, y] = onScreen({ x: 0, y: 0, ...size }, from);
    const at = { x: 20 - x, y: 400 - y, ...size };
    const way = walk(WAYS[seed % WAYS.length], from);
    return { view: at, points: way, d: routePath(at, way), pin: onScreen(at, way[6]) };
  }, [seed]);
  const fit = { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: "xMidYMid slice" };

  return (
    <span aria-hidden className="absolute inset-0 block">
      <Town view={view} points={points} width={W} height={H} {...look} {...fit} className="size-full" />
      <svg {...fit} className="absolute inset-0 size-full" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={d} stroke="#ffffff" strokeWidth="26" />
        <path d={d} stroke={look.look === "lime" ? "#0c0e0d" : "#c8f63c"} strokeWidth="13" />
        <g transform={`translate(${pin[0]} ${pin[1]}) scale(1.7)`}>
          <path d="M0 0 C-4 -12 -22 -20 -22 -38 A22 22 0 0 1 22 -38 C22 -20 4 -12 0 0 Z" fill="#0c0e0d" stroke="#ffffff" strokeWidth="2.5" />
          <circle cy="-38" r="9" fill="#c8f63c" />
        </g>
      </svg>
    </span>
  );
}
