"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useEffect, type ReactNode } from "react";
import { ChaiGlass, Daisy, Headphones, Leaf, Microphone, Pencils, Sunglasses } from "./Art";

type Prop = {
  id: string;
  art: ReactNode;
  // position as % of viewport + size in px (desktop / phone)
  x: string;
  y: string;
  w: number;
  h: number;
  mw?: number; // phone width; omit = hidden on phone
  rot: number;
  depth: number; // parallax strength
  shadow?: number;
};

const PROPS: Prop[] = [
  { id: "mic", art: <Microphone />, x: "3%", y: "8%", w: 92, h: 230, mw: 54, rot: -32, depth: 18, shadow: 1.2 },
  { id: "chai", art: <ChaiGlass />, x: "84%", y: "6%", w: 170, h: 170, mw: 92, rot: 0, depth: 12 },
  { id: "phones", art: <Headphones />, x: "82%", y: "62%", w: 220, h: 186, rot: 18, depth: 16, shadow: 1.1 },
  { id: "pencils", art: <Pencils />, x: "6%", y: "62%", w: 70, h: 228, rot: 28, depth: 14 },
  { id: "shades", art: <Sunglasses />, x: "70%", y: "86%", w: 170, h: 72, mw: 104, rot: -10, depth: 10 },
  { id: "daisy1", art: <Daisy />, x: "18%", y: "4%", w: 64, h: 64, mw: 44, rot: 10, depth: 22 },
  { id: "daisy2", art: <Daisy petal="#ffd5e0" />, x: "92%", y: "40%", w: 58, h: 58, rot: 30, depth: 20 },
  { id: "daisy3", art: <Daisy />, x: "12%", y: "90%", w: 52, h: 52, mw: 40, rot: 0, depth: 24 },
  { id: "leaf1", art: <Leaf />, x: "26%", y: "88%", w: 90, h: 45, rot: -30, depth: 26 },
  { id: "leaf2", art: <Leaf color="#6aa84f" />, x: "60%", y: "2%", w: 80, h: 40, mw: 56, rot: 140, depth: 26 },
  { id: "leaf3", art: <Leaf color="#3f7a2f" />, x: "95%", y: "88%", w: 70, h: 35, rot: 70, depth: 24 },
];

function PropItem({ p, mx, my, phone }: { p: Prop; mx: MotionValue<number>; my: MotionValue<number>; phone: boolean }) {
  const x = useTransform(mx, (v) => v * p.depth);
  const y = useTransform(my, (v) => v * p.depth);
  if (phone && !p.mw) return null;
  const scale = phone && p.mw ? p.mw / p.w : 1;
  const s = p.shadow ?? 1;
  return (
    <motion.div
      className="absolute"
      style={{ left: p.x, top: p.y, x, y, width: p.w * scale, height: p.h * scale }}
      initial={{ opacity: 0, scale: 0.6, rotate: p.rot - 25 }}
      animate={{ opacity: 1, scale: 1, rotate: p.rot }}
      transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.2 + p.depth / 60 }}
    >
      <motion.div
        className="pointer-events-auto h-full w-full cursor-grab active:cursor-grabbing"
        drag={!phone}
        dragMomentum={false}
        dragElastic={0.2}
        whileHover={{ scale: 1.06, rotate: 4, y: -4 }}
        whileTap={{ scale: 1.1, rotate: -6 }}
        style={{
          filter: `drop-shadow(${3 * s}px ${6 * s}px ${4 * s}px rgba(40,8,8,.35)) drop-shadow(${10 * s}px ${22 * s}px ${18 * s}px rgba(40,8,8,.3))`,
        }}
        aria-hidden
      >
        {p.art}
      </motion.div>
    </motion.div>
  );
}

export function PropLayer({ phone }: { phone: boolean }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 });
  const my = useSpring(rawY, { stiffness: 60, damping: 18 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      rawX.set((e.clientX / window.innerWidth - 0.5) * -1);
      rawY.set((e.clientY / window.innerHeight - 0.5) * -1);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [rawX, rawY]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {PROPS.map((p) => (
        <PropItem key={p.id} p={p} mx={mx} my={my} phone={phone} />
      ))}
    </div>
  );
}
