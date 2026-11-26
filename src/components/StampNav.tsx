"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";

export type SceneId = "hello" | "work" | "stage" | "sketches" | "kind" | "hi" | "colour";

const I = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 48 48" className="h-8 w-8 md:h-10 md:w-10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const STAMPS: { id: SceneId; label: string; bg: string; fg: string; icon: ReactNode }[] = [
  {
    id: "hello",
    label: "Hello",
    bg: "#f2c230",
    fg: "#1c1a17",
    icon: (
      <I>
        <rect x="9" y="8" width="30" height="32" rx="2" />
        <rect x="13" y="12" width="22" height="18" />
        <path d="M17 26 l5-6 4 4 3-3 4 5" />
      </I>
    ),
  },
  {
    id: "work",
    label: "Work",
    bg: "#2347c9",
    fg: "#fff",
    icon: (
      <I>
        <rect x="14" y="5" width="20" height="38" rx="4" />
        <path d="M21 18 l9 6 -9 6 z" />
        <path d="M21 38 h6" />
      </I>
    ),
  },
  {
    id: "stage",
    label: "On stage",
    bg: "#d8352a",
    fg: "#fff",
    icon: (
      <I>
        <rect x="18" y="5" width="12" height="20" rx="6" />
        <path d="M12 21 a12 12 0 0 0 24 0" />
        <path d="M24 33 v9 M17 42 h14" />
      </I>
    ),
  },
  {
    id: "sketches",
    label: "Sketches",
    bg: "#3f9a52",
    fg: "#fff",
    icon: (
      <I>
        <path d="M10 38 l4-12 20-20 8 8 -20 20 z" />
        <path d="M30 10 l8 8" />
        <path d="M8 43 c8-3 14 2 22-2" />
      </I>
    ),
  },
  {
    id: "kind",
    label: "Kind words",
    bg: "#ef8fae",
    fg: "#1c1a17",
    icon: (
      <I>
        <path d="M24 39 C8 29 6 19 12 13 c5-5 10-2 12 2 2-4 7-7 12-2 6 6 4 16-12 26z" />
      </I>
    ),
  },
  {
    id: "hi",
    label: "Say hi",
    bg: "#f07c2a",
    fg: "#fff",
    icon: (
      <I>
        <path d="M6 22 L42 7 L33 41 L22 29 Z" />
        <path d="M22 29 L42 7" />
        <path d="M22 29 v10 l5-6" />
      </I>
    ),
  },
  {
    id: "colour",
    label: "Colour in",
    bg: "#7b4fc9",
    fg: "#fff",
    icon: (
      <I>
        <path d="M24 6 C12 6 6 15 6 23 c0 9 7 16 15 16 3 0 4-2 3-4 -1-3 1-5 4-5 h5 c6 0 9-4 9-9 0-8-8-15-18-15z" />
        <circle cx="15" cy="21" r="2.4" />
        <circle cx="22" cy="14" r="2.4" />
        <circle cx="31" cy="15" r="2.4" />
      </I>
    ),
  },
];

function Postmark() {
  return (
    <motion.svg
      viewBox="0 0 120 70"
      className="pointer-events-none absolute -right-8 -top-3 h-14 w-24 md:-right-12 md:-top-4 md:h-20 md:w-32"
      initial={{ opacity: 0, scale: 1.6, rotate: -20 }}
      animate={{ opacity: 0.85, scale: 1, rotate: -8 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ type: "spring", stiffness: 380, damping: 18 }}
      aria-hidden
    >
      <circle cx="30" cy="35" r="22" fill="none" stroke="#c0392b" strokeWidth="3" />
      <circle cx="30" cy="35" r="16" fill="none" stroke="#c0392b" strokeWidth="1.5" />
      {[20, 32, 44].map((y) => (
        <motion.path
          key={y}
          d={`M52 ${y} q8 -6 16 0 t16 0 t16 0 t16 0`}
          fill="none"
          stroke="#c0392b"
          strokeWidth="3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.35, delay: 0.1 + y / 200 }}
        />
      ))}
    </motion.svg>
  );
}

export function StampNav({ active, onChange }: { active: SceneId; onChange: (id: SceneId) => void }) {
  return (
    <nav
      aria-label="Sections"
      className="paper grid grid-cols-4 gap-2 rounded-[18px] px-3 py-3 md:flex md:gap-4 md:rounded-[24px] md:px-6 md:py-5"
    >
      {STAMPS.map((s, i) => {
        const on = s.id === active;
        return (
          <motion.button
            key={s.id}
            onClick={() => onChange(s.id)}
            aria-current={on ? "page" : undefined}
            className="perf perf-resp relative shrink-0"
            style={{ rotate: (i % 2 ? 1.5 : -1.5) }}
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: on ? -4 : 0, opacity: 1 }}
            whileHover={{ y: -6, rotate: i % 2 ? -3 : 3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 300, damping: 16, delay: i * 0.04 }}
          >
            <span
              className="flex h-[74px] w-[60px] flex-col items-center justify-between rounded-[3px] px-1 pb-1.5 pt-2.5 md:h-[132px] md:w-[104px] md:pb-3 md:pt-5"
              style={{ background: s.bg, color: s.fg }}
            >
              {s.icon}
              <span className="font-mono text-[8.5px] font-bold uppercase leading-tight tracking-wide md:text-[12px]">
                {s.label}
              </span>
            </span>
            <AnimatePresence>{on && <Postmark />}</AnimatePresence>
          </motion.button>
        );
      })}
    </nav>
  );
}
