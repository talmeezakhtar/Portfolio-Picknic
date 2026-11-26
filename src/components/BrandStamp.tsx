// A detailed postage stamp: engraved background, sunburst, a line illustration for the
// brand, country line, value, corner stars and an optional postmark cancel.

import type { Project } from "@/content/site";

function Motif({ kind, ink }: { kind: Project["motif"]; ink: string }) {
  const s = { stroke: ink, strokeWidth: 2.2, fill: "none", strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (kind === "dress")
    return (
      <g {...s}>
        {/* hanger */}
        <path d="M60 30 q0-6 5-6 q5 0 5 5 q0 4-5 6 v4" />
        <path d="M65 39 L44 50 h42 Z" />
        {/* dress */}
        <path d="M52 50 q-2 10 3 16 L40 100 q25 8 50 0 L75 66 q5-6 3-16" fill={ink} fillOpacity={0.12} />
        <path d="M55 66 h20" />
        {/* bow */}
        <path d="M65 66 l-7-5 v10 z M65 66 l7-5 v10 z" fill={ink} fillOpacity={0.5} />
        {/* polka dots */}
        {[
          [52, 80],
          [64, 76],
          [76, 82],
          [58, 90],
          [71, 92],
          [47, 94],
          [83, 95],
        ].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={1.8} fill={ink} stroke="none" />
        ))}
      </g>
    );
  if (kind === "hoodie")
    return (
      <g {...s}>
        <path d="M50 40 q15-14 30 0 l12 6 l8 34 l-10 3 l-4-20 v40 h-42 v-40 l-4 20 l-10-3 l8-34 z" fill={ink} fillOpacity={0.14} />
        <path d="M54 40 q11 16 22 0" />
        <path d="M60 50 v8 M70 50 v8" />
        {/* graphic print: a winged skull-ish emblem, simplified */}
        <circle cx="65" cy="76" r="7" />
        <path d="M62 75 h0.1 M68 75 h0.1" strokeWidth={3} />
        <path d="M63 80 h4" />
        <path d="M57 74 q-8-4-12 2 q6 0 12 2 M73 74 q8-4 12 2 q-6 0-12 2" />
        <path d="M54 92 q11 6 22 0" strokeDasharray="2 3" />
      </g>
    );
  return (
    <g {...s}>
      {/* retro camera with a heart */}
      <rect x="40" y="50" width="50" height="36" rx="5" fill={ink} fillOpacity={0.12} />
      <path d="M52 50 l4-7 h18 l4 7" />
      <circle cx="65" cy="68" r="11" />
      <circle cx="65" cy="68" r="6" />
      <path d="M80 56 h5" />
      <path d="M65 100 c-7-5-11-8-11-12 c0-3 4-5 7-2 l4 3 l4-3 c3-3 7-1 7 2 c0 4-4 7-11 12z" fill={ink} fillOpacity={0.55} />
    </g>
  );
}

export function BrandStamp({
  p,
  width = 120,
  cancelled = false,
  value = "25",
}: {
  p: Pick<Project, "id" | "title" | "stampColor" | "motif">;
  width?: number;
  cancelled?: boolean;
  value?: string;
}) {
  const id = `st-${p.id}`;
  const c = p.stampColor;
  const ink = `color-mix(in srgb, ${c} 45%, #1c1a17)`;
  return (
    <span className="perf block" style={{ width: width + 14 }}>
      <svg viewBox="0 0 130 160" width={width} height={(width * 160) / 130} className="block" aria-label={`${p.title} stamp`}>
        <defs>
          <pattern id={`${id}-eng`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
            <path d="M0 0 V4" stroke="rgba(0,0,0,.18)" strokeWidth="1.2" />
          </pattern>
          <radialGradient id={`${id}-glow`} cx="50%" cy="45%" r="60%">
            <stop offset="0" stopColor="#fffaf0" />
            <stop offset="1" stopColor={`color-mix(in srgb, ${c} 22%, #fbf6ea)`} />
          </radialGradient>
          <clipPath id={`${id}-panel`}>
            <rect x="14" y="24" width="102" height="96" rx="2" />
          </clipPath>
        </defs>

        {/* engraved coloured field */}
        <rect width="130" height="160" fill={c} />
        <rect width="130" height="160" fill={`url(#${id}-eng)`} />
        {/* double frame line */}
        <rect x="5" y="5" width="120" height="150" fill="none" stroke="#fbf6ea" strokeWidth="1.2" />
        <rect x="8" y="8" width="114" height="144" fill="none" stroke="#fbf6ea" strokeWidth="0.6" strokeDasharray="1 2" />

        {/* top inscription */}
        <text x="65" y="19" textAnchor="middle" fontSize="8" fontWeight="700" letterSpacing="2.2" fill="#fbf6ea" style={{ fontFamily: "var(--font-mono)" }}>
          भारत · INDIA
        </text>

        {/* illustration panel with sunburst */}
        <rect x="14" y="24" width="102" height="96" rx="2" fill={`url(#${id}-glow)`} />
        <g clipPath={`url(#${id}-panel)`} opacity="0.35">
          {Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2;
            return <path key={i} d={`M65 72 L${(65 + Math.cos(a) * 90).toFixed(2)} ${(72 + Math.sin(a) * 90).toFixed(2)}`} stroke={c} strokeWidth={i % 2 ? 0.6 : 1.4} />;
          })}
        </g>
        <rect x="14" y="24" width="102" height="96" rx="2" fill="none" stroke={ink} strokeWidth="1.4" />
        <Motif kind={p.motif} ink={ink} />

        {/* corner stars */}
        {[
          [18, 28],
          [112, 28],
          [18, 116],
          [112, 116],
        ].map(([x, y]) => (
          <path key={`${x}${y}`} d={`M${x} ${y - 3} l1 2 2 1 -2 1 -1 2 -1 -2 -2 -1 2 -1z`} fill={c} />
        ))}

        {/* bottom: brand name + value */}
        <text x="14" y="140" fontSize="11" fontWeight="800" fill="#fbf6ea" style={{ fontFamily: "var(--font-serif)" }}>
          {p.title.length > 14 ? p.title.slice(0, 14) + "…" : p.title}
        </text>
        <text x="14" y="150" fontSize="5.5" letterSpacing="1.4" fill="#fbf6ea" opacity="0.85" style={{ fontFamily: "var(--font-mono)" }}>
          SOCIAL · CONTENT
        </text>
        <circle cx="106" cy="138" r="13" fill="#fbf6ea" />
        <circle cx="106" cy="138" r="11" fill="none" stroke={c} strokeWidth="0.8" />
        <text x="106" y="142.5" textAnchor="middle" fontSize="12" fontWeight="900" fill={ink} style={{ fontFamily: "var(--font-serif)" }}>
          ₹{value}
        </text>

        {/* postmark cancel */}
        {cancelled && (
          <g opacity="0.72" fill="none" stroke="#1c1a17" strokeWidth="1.3">
            <circle cx="96" cy="44" r="19" />
            <circle cx="96" cy="44" r="14" strokeWidth="0.7" />
            <text x="96" y="42" textAnchor="middle" fontSize="6" fill="#1c1a17" stroke="none" style={{ fontFamily: "var(--font-mono)" }}>
              DELHI
            </text>
            <text x="96" y="50" textAnchor="middle" fontSize="5" fill="#1c1a17" stroke="none" style={{ fontFamily: "var(--font-mono)" }}>
              2026
            </text>
            {[34, 42, 50].map((y) => (
              <path key={y} d={`M2 ${y + 6} q8 -6 16 0 t16 0 t16 0 t16 0`} />
            ))}
          </g>
        )}
      </svg>
    </span>
  );
}
