"use client";

import { animate, motion, useMotionValue, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

// A sheet that turns over like real paper: it is cut into thin hinged strips that
// rotate around the centre line. The outer strips trail behind, so the sheet bends
// mid-turn and lands flat again.

const N = 7; // strips per half
const BEND = 13; // degrees of trailing per strip at the middle of the turn

function lagAt(p: number) {
  return BEND * Math.sin(Math.PI * p);
}

function Face({
  children,
  w,
  h,
  offset,
  back,
  shade,
}: {
  children: ReactNode;
  w: number;
  h: number;
  offset: number;
  back?: boolean;
  shade: MotionValue<number>;
}) {
  return (
    <div
      className="absolute inset-y-0 left-0 overflow-hidden [backface-visibility:hidden]"
      style={{ width: "calc(100% + 0.6px)", transform: back ? "rotateY(180deg)" : undefined }}
    >
      <div className="absolute top-0" style={{ width: w, height: h, left: -offset }}>
        {children}
      </div>
      <motion.div className="pointer-events-none absolute inset-0 bg-[#2a1208]" style={{ opacity: shade }} />
    </div>
  );
}

function Strip({
  p,
  k,
  side,
  w,
  h,
  front,
  back,
}: {
  p: MotionValue<number>;
  k: number;
  side: "l" | "r";
  w: number;
  h: number;
  front: ReactNode;
  back: ReactNode;
}) {
  const sw = w / 2 / N;
  // each strip trails its parent a little more the further out it is
  const local = useTransform(p, (v) => lagAt(v) * (0.55 + (k / N) * 0.9));
  // absolute angle of this strip, for light & shade
  const shade = useTransform(p, (v) => {
    let a = -180 * v;
    for (let i = 0; i <= k; i++) a += lagAt(v) * (0.55 + (i / N) * 0.9);
    const facing = Math.cos((a * Math.PI) / 180);
    return Math.min(0.5, (1 - Math.abs(facing)) * 0.55);
  });
  const xFront = side === "r" ? w / 2 + k * sw : w / 2 - (k + 1) * sw;
  const xBack = w - xFront - sw;

  return (
    <motion.div
      className="absolute top-0 [transform-style:preserve-3d]"
      style={{
        width: sw,
        height: h,
        left: side === "r" ? (k === 0 ? 0 : sw) : undefined,
        right: side === "l" ? (k === 0 ? 0 : sw) : undefined,
        transformOrigin: side === "r" ? "left center" : "right center",
        rotateY: local,
      }}
    >
      <Face w={w} h={h} offset={xFront} shade={shade}>
        {front}
      </Face>
      <Face w={w} h={h} offset={xBack} back shade={shade}>
        {back}
      </Face>
      {k + 1 < N && <Strip p={p} k={k + 1} side={side} w={w} h={h} front={front} back={back} />}
    </motion.div>
  );
}

export function PaperFlip({
  front,
  back,
  flipped,
  onToggle,
  label,
  className = "",
  ratio = 1.17,
}: {
  front: ReactNode;
  back: ReactNode;
  flipped: boolean;
  onToggle: () => void;
  label: string;
  className?: string;
  ratio?: number;
}) {
  const wrap = useRef<HTMLButtonElement>(null);
  const [w, setW] = useState(0);
  const [turning, setTurning] = useState(false);
  const p = useMotionValue(0);
  const hinge = useTransform(p, (v) => -180 * v);
  const shadowScale = useTransform(p, (v) => 0.25 + 0.75 * Math.abs(Math.cos(Math.PI * v)));
  const lift = useTransform(p, (v) => -26 * Math.sin(Math.PI * v));

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (p.get() === (flipped ? 1 : 0)) return;
    setTurning(true);
    const c = animate(p, flipped ? 1 : 0, {
      ...(reduce ? { duration: 0 } : { duration: 1.25, ease: [0.5, 0.02, 0.22, 1] }),
      onComplete: () => setTurning(false),
    });
    return () => c.stop();
  }, [flipped, p]);

  const h = Math.round(w * ratio);

  return (
    <button
      ref={wrap}
      onClick={onToggle}
      aria-label={label}
      className={`relative block cursor-pointer [perspective:1600px] ${className}`}
      style={{ height: h || undefined }}
    >
      {/* the shadow under the sheet narrows as it stands on edge */}
      <motion.span
        aria-hidden
        className="absolute inset-0 rounded-sm"
        style={{
          scaleX: shadowScale,
          boxShadow: "3px 6px 6px -2px rgba(40,10,10,.2), 10px 28px 36px -14px rgba(40,10,10,.55)",
        }}
      />
      {w > 0 && !turning && (
        <div className="absolute inset-0 overflow-hidden">{flipped ? back : front}</div>
      )}
      {w > 0 && turning && (
        <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ z: 0, y: lift }}>
          <motion.div
            className="absolute left-1/2 top-0 h-full w-0 [transform-style:preserve-3d]"
            style={{ rotateY: hinge }}
          >
            <Strip p={p} k={0} side="r" w={w} h={h} front={front} back={back} />
            <Strip p={p} k={0} side="l" w={w} h={h} front={front} back={back} />
          </motion.div>
        </motion.div>
      )}
    </button>
  );
}
