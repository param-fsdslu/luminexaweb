/**
 * Line illustrations for the four Process steps on the 360° Virtual Tour page.
 *
 * One visual language for all four: 1.5px dark strokes (currentColor), muted
 * secondary lines, white fills where a shape sits on top of another, and the
 * lumen accent only as a fill (lime strokes vanish on the light panel).
 * Colours come from CSS variables via inline style so they always resolve,
 * whatever Tailwind classes the dev server has generated.
 *
 * Decorative — the step title and text carry the meaning — so aria-hidden.
 */

const LIME = { fill: "var(--lumen)" };
const PAPER = { fill: "var(--background)" };

const svgProps = {
  viewBox: "0 0 240 180",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  className: "h-full w-full",
};

/* 01 — site plan: boundary, plots, road, route to a location pin */
const Plan = () => (
  <svg {...svgProps}>
    <rect x="40" y="28" width="164" height="124" rx="12" strokeDasharray="4 5" opacity=".4" />

    {/* road */}
    <path d="M20 150 C70 150 70 90 120 90 S170 60 220 60" strokeWidth="9" opacity=".08" />
    <path d="M20 150 C70 150 70 90 120 90 S170 60 220 60" opacity=".55" />

    {/* plots */}
    {[52, 72, 92].map((x) =>
      [42, 58].map((y) => (
        <rect key={`a${x}${y}`} x={x} y={y} width="16" height="11" rx="2" style={PAPER} />
      ))
    )}
    {[130, 150, 170].map((x) =>
      [104, 120].map((y) => (
        <rect
          key={`b${x}${y}`}
          x={x}
          y={y}
          width="16"
          height="11"
          rx="2"
          style={x === 150 && y === 104 ? LIME : PAPER}
        />
      ))
    )}
    {[130, 150].map((x) => (
      <rect key={`c${x}`} x={x} y="38" width="16" height="11" rx="2" style={PAPER} />
    ))}

    {/* visitor route */}
    <path d="M20 150 C70 150 70 90 116 90" strokeWidth="2" strokeDasharray="0.5 6" />
    <circle cx="20" cy="150" r="4" style={PAPER} />

    {/* location pin */}
    <path d="M120 92 C111 81 107 76 107 69 A13 13 0 1 1 133 69 C133 76 129 81 120 92 Z" style={LIME} />
    <circle cx="120" cy="69" r="4.5" style={PAPER} />

    {/* compass */}
    <g transform="translate(214 30)">
      <circle r="10" opacity=".4" />
      <path d="M0 -6 L3 0 L0 6 L-3 0 Z" fill="currentColor" stroke="none" />
    </g>
  </svg>
);

/* 02 — capture: 360° camera on a tripod with its sweep, drone overhead */
const Capture = () => (
  <svg {...svgProps}>
    <path d="M44 158 H196" opacity=".25" />

    {/* 360° sweep */}
    <ellipse cx="120" cy="80" rx="82" ry="24" strokeDasharray="3 5" opacity=".45" />
    <path d="M120 56 A82 24 0 0 1 202 80" strokeWidth="2" />
    <path d="M196 72 L202 80 L193 82" strokeWidth="2" />

    {/* camera head */}
    <rect x="103" y="61" width="34" height="38" rx="11" style={PAPER} />
    <circle cx="120" cy="80" r="8" />
    <circle cx="120" cy="80" r="3.5" style={LIME} />

    {/* tripod */}
    <path d="M120 99 V128 M120 128 L100 158 M120 128 L140 158 M120 128 V158" />

    {/* drone */}
    <g transform="translate(52 34)">
      <ellipse cx="-17" cy="-9" rx="8" ry="1.8" opacity=".55" />
      <ellipse cx="17" cy="-9" rx="8" ry="1.8" opacity=".55" />
      <path d="M-6 -2 L-17 -8 M6 -2 L17 -8" />
      <rect x="-8" y="-4" width="16" height="9" rx="3" style={PAPER} />
      <circle cy="8" r="2.5" style={LIME} />
    </g>

    <text
      x="206"
      y="112"
      textAnchor="middle"
      fontSize="12"
      fontWeight="600"
      fill="currentColor"
      stroke="none"
    >
      360°
    </text>
  </svg>
);

/* 03 — build: tour window with a scene, hotspots, info card and navigation */
const Build = () => (
  <svg {...svgProps}>
    <rect x="28" y="24" width="184" height="132" rx="12" style={PAPER} />
    <path d="M28 44 H212" opacity=".3" />
    {[42, 51, 60].map((cx) => (
      <circle key={cx} cx={cx} cy="34" r="2.2" fill="currentColor" stroke="none" opacity=".3" />
    ))}
    <rect x="84" y="29" width="92" height="10" rx="5" opacity=".3" />

    {/* scene */}
    <circle cx="178" cy="64" r="7" opacity=".35" />
    <path d="M28 120 L66 88 L88 104 L120 72 L156 110 L176 96 L212 120" opacity=".55" />
    <path d="M28 120 H212" opacity=".25" />

    {/* hotspots */}
    <circle cx="96" cy="104" r="6.5" style={LIME} />
    <circle cx="96" cy="104" r="2" fill="currentColor" stroke="none" />
    <circle cx="160" cy="106" r="6.5" style={LIME} />
    <circle cx="160" cy="106" r="2" fill="currentColor" stroke="none" />

    {/* info card */}
    <path d="M84 84 L93 98" opacity=".5" />
    <rect x="46" y="56" width="58" height="28" rx="6" style={PAPER} />
    <path d="M54 66 H90 M54 74 H78" opacity=".4" />

    {/* navigation */}
    <rect x="102" y="130" width="36" height="16" rx="8" opacity=".35" />
    <path d="M113 140 L120 134 L127 140" />
  </svg>
);

/* 04 — launch: phone running the tour, shared by link and QR code */
const QR_DOTS = [
  [166, 98], [172, 104], [166, 110], [178, 116], [184, 122],
  [166, 128], [178, 134], [184, 110], [172, 122], [184, 134],
];

const Launch = () => (
  <svg {...svgProps}>
    {/* connectors */}
    <path d="M108 58 C124 58 122 51 138 51" strokeDasharray="2 4" opacity=".45" />
    <path d="M108 112 C124 112 124 116 140 116" strokeDasharray="2 4" opacity=".45" />

    {/* phone */}
    <rect x="44" y="22" width="64" height="136" rx="13" style={PAPER} />
    <path d="M68 31 H84" opacity=".45" />
    <rect x="52" y="40" width="48" height="90" rx="5" opacity=".3" />
    <circle cx="76" cy="84" r="15" />
    <ellipse cx="76" cy="84" rx="15" ry="5.5" opacity=".5" />
    <ellipse cx="76" cy="84" rx="5.5" ry="15" opacity=".5" />
    <circle cx="93" cy="48" r="3.5" style={LIME} />
    <path d="M68 145 H84" />

    {/* share link */}
    <rect x="138" y="40" width="74" height="22" rx="11" style={PAPER} />
    <circle cx="151" cy="51" r="4.5" style={LIME} />
    <path d="M162 51 H200" opacity=".4" />

    {/* QR code */}
    <rect x="140" y="88" width="56" height="56" rx="8" style={PAPER} />
    {[
      [147, 95],
      [177, 95],
      [147, 125],
    ].map(([x, y]) => (
      <g key={`${x}${y}`}>
        <rect x={x} y={y} width="12" height="12" rx="2" />
        <rect x={x + 4} y={y + 4} width="4" height="4" fill="currentColor" stroke="none" />
      </g>
    ))}
    {QR_DOTS.map(([x, y]) => (
      <rect key={`${x}-${y}`} x={x} y={y} width="4" height="4" fill="currentColor" stroke="none" />
    ))}
  </svg>
);

const ART = { plan: Plan, capture: Capture, build: Build, launch: Launch };

/**
 * Panel for one step: light dotted ground with the illustration centred.
 * Fills its parent; give the parent an aspect ratio.
 */
export default function ProcessArt({ name }) {
  const Art = ART[name];
  return (
    <div
      className="absolute inset-0 flex items-center justify-center bg-muted p-6 text-foreground"
      style={{
        backgroundImage: "radial-gradient(circle, rgba(10,10,10,.09) 1px, transparent 1.2px)",
        backgroundSize: "14px 14px",
      }}
    >
      {Art ? <Art /> : null}
    </div>
  );
}
