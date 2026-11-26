"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { sketches } from "@/content/site";
import { CutoutHeading } from "../CutoutHeading";
import { Portal } from "../Portal";

function Sheet({ s, big = false }: { s: (typeof sketches)[number]; big?: boolean }) {
  return s.src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={s.src} alt={`Sketch: ${s.title}`} loading="lazy" className={`h-full w-full ${big ? "object-contain" : "object-cover"}`} />
  ) : (
    <div
      className="flex h-full w-full items-center justify-center font-hand text-ink-soft"
      style={{ background: `radial-gradient(circle at 50% 45%, ${s.tone}66, transparent 65%)`, fontSize: big ? 32 : 20 }}
    >
      sketch goes here
    </div>
  );
}

export function Sketches() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center">
      <CutoutHeading text="Sketchbook" />
      <div className="mt-10 grid w-full grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-10 md:gap-y-12">
        {sketches.map((s, i) => (
          <motion.button
            key={i}
            onClick={() => setOpen(i)}
            className="paper relative aspect-[4/5] p-2 pb-8 md:p-3 md:pb-10"
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            animate={{ opacity: 1, y: 0, rotate: ((i * 7) % 9) - 4 }}
            whileHover={{ rotate: 0, scale: 1.04, zIndex: 5 }}
            transition={{ type: "spring", stiffness: 140, damping: 14, delay: i * 0.06 }}
          >
            <div className="h-full w-full bg-white">
              <Sheet s={s} />
            </div>
            <span className="absolute inset-x-0 bottom-1.5 text-center font-hand text-lg md:bottom-2.5 md:text-xl">{s.title}</span>
            <span
              className="absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full shadow-[0_2px_3px_rgba(0,0,0,.4)]"
              style={{ background: ["#d8352a", "#2347c9", "#f2c230", "#3f9a52"][i % 4] }}
            />
          </motion.button>
        ))}
      </div>

      <Portal>
      <AnimatePresence>
        {open !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <motion.figure
              className="paper relative h-[min(80vh,720px)] w-[min(92vw,580px)] p-4 pb-14"
              initial={{ scale: 0.7, rotate: -8 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.7, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-full w-full bg-white">
                <Sheet s={sketches[open]} big />
              </div>
              <figcaption className="absolute inset-x-0 bottom-3 text-center font-hand text-2xl">{sketches[open].title}</figcaption>
              <button onClick={() => setOpen(null)} className="absolute -right-2 -top-2 h-10 w-10 rounded-full bg-ink text-paper" aria-label="Close">
                ✕
              </button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
      </Portal>
    </div>
  );
}
