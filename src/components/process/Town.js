/**
 * The model town (modelMap.js), drawn. It stands still in itself, so it is drawn
 * once. `look` is one of the palettes below; see `buildTown` for the rest.
 */

import React, { memo, useMemo } from "react";
import { buildTown } from "./modelMap";

const LOOKS = {
  day: { street: "#eceee8", block: "#f7f8f5", park: "#e4efc8", water: "#d9e9f0", left: "#e6e9e0", right: "#d6dace", top: "#ffffff", tree: "#a9c95a" },
  night: { street: "#0c0e0d", block: "#181b18", park: "#222b14", water: "#13303c", left: "#343a33", right: "#22271f", top: "#474e44", tree: "#6f9229" },
  field: { street: "#eee9d8", block: "#dfe9bb", park: "#c5dc85", water: "#b5dbe8", left: "#ece8dc", right: "#d3cdbb", top: "#ffffff", tree: "#7ea636" },
  coast: { street: "#e4eef2", block: "#f5f9fa", park: "#d6e7ab", water: "#8fcde8", left: "#dbe6ea", right: "#bfd0d7", top: "#ffffff", tree: "#89b440" },
  lime: { street: "#b9e730", block: "#c8f63c", park: "#abd725", water: "#ffffff", left: "#eef3dc", right: "#d0dba9", top: "#ffffff", tree: "#6d9118" },
};

const Town = memo(function Town({ view, points, width, height, clear, green, trees, look = "day", className = "", ...rest }) {
  const { ground, rows } = useMemo(
    () => buildTown(view, points, width, height, { clear, green, trees }),
    [view, points, width, height, clear, green, trees],
  );
  const c = LOOKS[look];
  return (
    <svg aria-hidden width={width} height={height} className={`pointer-events-none absolute left-0 top-0 ${className}`} {...rest}>
      <rect width={width} height={height} fill={c.street} />
      <path d={ground.block} fill={c.block} />
      <path d={ground.park} fill={c.park} />
      <path d={ground.water} fill={c.water} />
      <path d={ground.shadow} fill="#2a3318" fillOpacity="0.07" />
      {ground.trees.map(([x, y]) => (
        <circle key={`${x} ${y}`} cx={x} cy={y - 5} r="6" fill={c.tree} />
      ))}
      {rows.map(([row, { left, right, top }]) => (
        <g key={row}>
          <path d={left} fill={c.left} />
          <path d={right} fill={c.right} />
          <path d={top} fill={c.top} />
        </g>
      ))}
    </svg>
  );
});

export default Town;
