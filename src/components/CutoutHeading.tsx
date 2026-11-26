"use client";

import { motion } from "framer-motion";

// Letters cut from magazines: each tile gets its own paper, ink, font and tilt.
const TILES = [
  { bg: "#fbf6ea", fg: "#1c1a17", font: "var(--font-serif)", weight: 900 },
  { bg: "#2347c9", fg: "#fbf6ea", font: "var(--font-sans)", weight: 800 },
  { bg: "#f2c230", fg: "#1c1a17", font: "var(--font-mono)", weight: 700 },
  { bg: "#d8352a", fg: "#fbf6ea", font: "var(--font-serif)", weight: 600 },
  { bg: "#1c1a17", fg: "#f2c230", font: "var(--font-sans)", weight: 800 },
  { bg: "#ef8fae", fg: "#1c1a17", font: "var(--font-serif)", weight: 900 },
  { bg: "#3f9a52", fg: "#fbf6ea", font: "var(--font-mono)", weight: 700 },
  { bg: "#fbf6ea", fg: "#d8352a", font: "var(--font-sans)", weight: 800 },
];

const tilt = (i: number) => ((i * 37) % 13) - 6;

export function CutoutHeading({ text, className = "" }: { text: string; className?: string }) {
  let n = 0;
  return (
    <h2 className={`flex flex-wrap items-end justify-center gap-y-2 ${className}`} aria-label={text}>
      {text.split(" ").map((word, wi) => (
        <span key={wi} className="mx-1.5 flex md:mx-3" aria-hidden>
          {word.split("").map((ch) => {
            const i = n++;
            const t = TILES[(i * 5 + wi) % TILES.length];
            return (
              <motion.span
                key={i}
                className="mx-[1px] inline-block px-1.5 py-0.5 text-[26px] leading-none shadow-[0_2px_3px_rgba(30,5,5,.3)] md:px-2 md:text-[44px]"
                style={{
                  background: t.bg,
                  color: t.fg,
                  fontFamily: t.font,
                  fontWeight: t.weight,
                  textTransform: i % 3 === 0 ? "uppercase" : "none",
                  clipPath: `polygon(${2 + (i % 3)}% 0, 100% ${i % 4}%, ${97 - (i % 2)}% 100%, 0 ${96 + (i % 3)}%)`,
                }}
                initial={{ y: -60, opacity: 0, rotate: tilt(i) * 3 }}
                animate={{ y: (i % 3) - 1, opacity: 1, rotate: tilt(i) }}
                transition={{ type: "spring", stiffness: 420, damping: 14, delay: 0.05 * i }}
              >
                {ch}
              </motion.span>
            );
          })}
        </span>
      ))}
    </h2>
  );
}
