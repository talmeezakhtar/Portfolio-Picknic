"use client";

import { motion } from "framer-motion";
import { person, stickers } from "@/content/site";

const STICKER_STYLES = [
  { bg: "#fff", fg: "#2347c9", font: "var(--font-serif)" },
  { bg: "#d8352a", fg: "#fff", font: "var(--font-sans)" },
  { bg: "#1c1a17", fg: "#f2c230", font: "var(--font-mono)" },
  { bg: "#ef8fae", fg: "#1c1a17", font: "var(--font-hand)" },
  { bg: "#3f9a52", fg: "#fff", font: "var(--font-serif)" },
  { bg: "#fff", fg: "#d8352a", font: "var(--font-hand)" },
];

const links = [
  { label: "Email me", href: `mailto:${person.email}`, bg: "#2347c9", fg: "#fff" },
  { label: "Instagram", href: person.instagram, bg: "#fff", fg: "#c13584" },
  { label: "LinkedIn", href: person.linkedin, bg: "#fff", fg: "#0a66c2" },
  { label: "Résumé ↓", href: person.resume, bg: "#fbf6ea", fg: "#1c1a17" },
];

export function SayHi() {
  return (
    <div className="mx-auto flex max-w-5xl justify-center">
      <motion.section
        className="relative w-full max-w-[880px] overflow-hidden rounded-[22px] bg-[#f2c230] shadow-[0_30px_60px_-20px_rgba(40,10,10,.6)]"
        initial={{ y: 60, opacity: 0, rotate: -2 }}
        animate={{ y: 0, opacity: 1, rotate: -0.6 }}
        transition={{ type: "spring", stiffness: 110, damping: 15 }}
      >
        {/* scalloped header band */}
        <header
          className="relative bg-[#2347c9] px-6 pb-7 pt-5 text-center text-white"
          style={{
            WebkitMask: "radial-gradient(14px at 50% 100%, #0000 98%, #000) 50% 100% / 28px 100% repeat-x, linear-gradient(#000 0 0) top / 100% calc(100% - 13px) no-repeat",
            mask: "radial-gradient(14px at 50% 100%, #0000 98%, #000) 50% 100% / 28px 100% repeat-x, linear-gradient(#000 0 0) top / 100% calc(100% - 13px) no-repeat",
          }}
        >
          <p className="font-hand text-4xl font-bold md:text-5xl">✦ Let&apos;s make something together ✦</p>
        </header>

        <div className="grid gap-8 p-6 md:grid-cols-[1.3fr_1fr] md:p-10">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[.2em]">Places I&apos;ve left a mark</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {stickers.map((s, i) => {
                const st = STICKER_STYLES[i % STICKER_STYLES.length];
                return (
                  <motion.span
                    key={s}
                    className="cursor-default rounded-xl border-[3px] border-white px-3 py-1.5 text-lg font-bold shadow-[0_3px_6px_rgba(0,0,0,.25)] md:text-xl"
                    style={{ background: st.bg, color: st.fg, fontFamily: st.font }}
                    initial={{ scale: 0, rotate: -30 }}
                    animate={{ scale: 1, rotate: ((i * 11) % 13) - 6 }}
                    whileHover={{ rotate: 0, scale: 1.12, y: -4, boxShadow: "0 10px 14px rgba(0,0,0,.3)" }}
                    transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.3 + i * 0.07 }}
                  >
                    {s}
                  </motion.span>
                );
              })}
              <span className="rounded-xl border-[3px] border-dashed border-black/40 px-3 py-1.5 font-hand text-xl text-black/60">
                + your brand here?
              </span>
            </div>
          </div>

          <div>
            <p className="font-hand text-3xl leading-tight">Hiring for social or marketing? Want a singer for your café? Say hi.</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              {links.map((l) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="rounded-xl border-[3px] border-ink px-3 py-3 text-center font-bold shadow-[3px_3px_0_#1c1a17]"
                  style={{ background: l.bg, color: l.fg }}
                  whileHover={{ x: -2, y: -2, boxShadow: "5px 5px 0 #1c1a17" }}
                  whileTap={{ x: 2, y: 2, boxShadow: "0 0 0 #1c1a17" }}
                >
                  {l.label}
                </motion.a>
              ))}
            </div>
            <p className="mt-4 break-all font-mono text-sm">{person.email}</p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
