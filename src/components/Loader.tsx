"use client";

import { motion } from "framer-motion";
import { SignatureStamp } from "./props/Art";

// The picnic being laid out. On exit the whole cloth tucks itself into the menu stamp (top left).
export function Loader() {
  return (
    <motion.div
      className="cloth fixed inset-0 z-[200] flex flex-col items-center justify-center gap-6"
      role="status"
      aria-label="Loading Jasmine's portfolio"
      initial={false}
      exit={{ clipPath: "circle(0% at 44px 44px)", transition: { duration: 0.85, ease: [0.7, 0, 0.3, 1] } }}
      style={{ clipPath: "circle(150% at 44px 44px)" }}
    >
      <motion.div
        className="perf rotate-[-4deg]"
        initial={{ y: -40, opacity: 0, rotate: -14 }}
        animate={{ y: 0, opacity: 1, rotate: -4 }}
        transition={{ type: "spring", stiffness: 160, damping: 13 }}
      >
        <span className="relative block h-28 w-36 bg-paper p-3">
          <SignatureStamp />
          {/* postmark landing on the stamp */}
          <motion.svg
            viewBox="0 0 120 70"
            className="absolute -right-12 -top-6 w-32"
            initial={{ opacity: 0, scale: 1.8, rotate: -25 }}
            animate={{ opacity: 0.85, scale: 1, rotate: -8 }}
            transition={{ delay: 0.45, type: "spring", stiffness: 380, damping: 18 }}
            aria-hidden
          >
            <g fill="none" stroke="#c0392b" strokeWidth="3">
              <circle cx="30" cy="35" r="22" />
              <path d="M52 22q8-6 16 0t16 0t16 0t16 0 M52 35q8-6 16 0t16 0t16 0t16 0 M52 48q8-6 16 0t16 0t16 0t16 0" />
            </g>
          </motion.svg>
        </span>
      </motion.div>
      <p className="rounded-full bg-paper/95 px-5 py-1.5 font-hand text-2xl shadow">laying out the picnic…</p>
      {/* a strip of gingham running along, like the cloth being unrolled */}
      <div className="h-2 w-48 overflow-hidden rounded-full bg-paper/90 shadow-inner">
        <div className="loader-run h-full w-1/2 rounded-full bg-[var(--cloth-red)]" />
      </div>
    </motion.div>
  );
}
