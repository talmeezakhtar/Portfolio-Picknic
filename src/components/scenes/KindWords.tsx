"use client";

import { motion } from "framer-motion";
import { kindWords } from "@/content/site";
import { CutoutHeading } from "../CutoutHeading";

// jagged torn-paper edge, deterministic per note
function torn(seed: number) {
  const pts: string[] = [];
  const n = 22;
  for (let k = 0; k <= n; k++) pts.push(`${(k / n) * 100}% ${((k * 7 + seed * 3) % 5) * 0.55}%`);
  for (let k = n; k >= 0; k--) pts.push(`${(k / n) * 100}% ${100 - ((k * 5 + seed) % 6) * 0.45}%`);
  return `polygon(${pts.join(",")})`;
}

export function KindWords() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center">
      <CutoutHeading text="Kind words" />
      <div className="mt-12 flex flex-col items-center gap-10">
        {kindWords.map((k, i) => (
          <motion.figure
            key={i}
            className="relative w-[min(88vw,520px)]"
            initial={{ opacity: 0, y: 50, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            whileHover={{ rotate: 0, y: -4 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 110, damping: 14 }}
            style={{ filter: "drop-shadow(2px 4px 3px rgba(40,10,10,.2)) drop-shadow(10px 24px 22px rgba(40,10,10,.35))" }}
          >
            <div className="paper-bg px-8 pb-8 pt-10 md:px-12" style={{ clipPath: torn(i + 2) }}>
              {/* café receipt header */}
              <p className="text-center font-mono text-[11px] uppercase tracking-[.3em] text-ink-soft">☕ Chords & Coffee ♪</p>
              <p className="mt-1 text-center font-mono text-[10px] text-ink-soft">- - - - - - - - - - - - - - - - - -</p>
              <span className="mt-2 block font-serif text-6xl leading-none text-[var(--rose)]">“</span>
              {k.quote ? (
                <blockquote className="-mt-4 font-hand text-[28px] leading-snug">{k.quote}</blockquote>
              ) : (
                <blockquote className="-mt-4 font-hand text-[26px] leading-snug text-ink-soft">
                  A note from the owner of Chords & Coffee is on its way ✿
                </blockquote>
              )}
              <figcaption className="mt-6 flex items-end justify-between border-t border-dashed border-black/25 pt-3">
                <span>
                  <b className="block text-sm">{k.name}</b>
                  <span className="text-sm text-ink-soft">{k.role}</span>
                </span>
                {/* café rubber stamp */}
                <span className="rotate-[-10deg] rounded-full border-[3px] border-double border-[var(--tomato)] px-3 py-1.5 text-center font-mono text-[9px] font-bold uppercase leading-tight text-[var(--tomato)] opacity-80">
                  live music
                  <br />
                  every week
                </span>
              </figcaption>
            </div>
            <span className="tape -top-2 left-1/2 -translate-x-1/2 rotate-[-3deg]" />
          </motion.figure>
        ))}
      </div>
    </div>
  );
}
