"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { STAMPS, StampNav, type SceneId } from "./StampNav";
import { PropLayer } from "./props/PropLayer";
import { SignatureStamp } from "./props/Art";
import { Hello } from "./scenes/Hello";
import { Work } from "./scenes/Work";
import { Stage } from "./scenes/Stage";
import { Sketches } from "./scenes/Sketches";
import { KindWords } from "./scenes/KindWords";
import { SayHi } from "./scenes/SayHi";
import { ColourIn } from "./scenes/ColourIn";
import { cam } from "./camera";
import { Loader } from "./Loader";

// three.js is only downloaded in the browser, after the page is up
const Props3D = dynamic(() => import("./props/Props3D"), { ssr: false });

const SCENES: Record<SceneId, () => React.ReactElement> = {
  hello: Hello,
  work: Work,
  stage: Stage,
  sketches: Sketches,
  kind: KindWords,
  hi: SayHi,
  colour: ColourIn,
};

// How the camera travels from each section to the next: a snake across the cloth.
type Move = "right" | "left" | "down";
const MOVES: Move[] = ["right", "down", "left", "down", "right", "down"];

type Seg = { s0: number; len: number; x0: number; y0: number; x1: number; y1: number; turn?: boolean };
type Layout = { pos: { left: number; top: number; h: number }[]; segs: Seg[]; starts: number[]; total: number };

// On phones a sideways turn takes a long, deliberate swipe (1.8 screen heights) instead of
// one narrow screen width, so a small flick can't throw a whole section off screen.
const PHONE_TURN = 1.8;

function buildLayout(heights: number[], vw: number, vh: number, phone: boolean): Layout {
  const pos: Layout["pos"] = [];
  const segs: Seg[] = [];
  const starts: number[] = [];
  let col = 0;
  let top = 0;
  let s = 0;
  heights.forEach((raw, i) => {
    const h = Math.max(raw, vh);
    const left = col * vw;
    pos.push({ left, top, h });
    starts.push(s);
    // read down through the section
    segs.push({ s0: s, len: h - vh, x0: left, y0: top, x1: left, y1: top + h - vh });
    s += h - vh;
    if (i === heights.length - 1) return;
    const m = MOVES[i];
    const y = top + h - vh;
    if (m === "down") {
      segs.push({ s0: s, len: vh, x0: left, y0: y, x1: left, y1: top + h });
      s += vh;
      top = top + h;
    } else {
      col += m === "right" ? 1 : -1;
      const len = phone ? vh * PHONE_TURN : vw;
      segs.push({ s0: s, len, x0: left, y0: y, x1: col * vw, y1: y, turn: phone });
      s += len;
      top = y;
    }
  });
  return { pos, segs, starts, total: s };
}

function cameraAt(L: Layout, s: number) {
  for (const g of L.segs) {
    if (s <= g.s0 + g.len || g === L.segs[L.segs.length - 1]) {
      const t = g.len > 0 ? Math.min(1, Math.max(0, (s - g.s0) / g.len)) : 1;
      // phone turns ease in and out fully (soft start, soft landing); everything else keeps the light ease
      const e = g.turn ? t * t * t * (t * (t * 6 - 15) + 10) : t * t * (3 - 2 * t) * 0.35 + t * 0.65;
      return { x: g.x0 + (g.x1 - g.x0) * e, y: g.y0 + (g.y1 - g.y0) * e };
    }
  }
  return { x: 0, y: 0 };
}

function useWebGL() {
  const [ok, setOk] = useState<boolean | null>(null);
  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setOk(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setOk(false);
    }
  }, []);
  return ok;
}

function useViewport() {
  const [v, setV] = useState({ w: 1280, h: 800, phone: false });
  useEffect(() => {
    const on = () => setV({ w: window.innerWidth, h: window.innerHeight, phone: window.innerWidth < 768 });
    on();
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return v;
}

/** One panel on the cloth. Mounts its content when it comes near, so entrance animations play in view. */
function Panel({
  id,
  left,
  top,
  width,
  onHeight,
  children,
}: {
  id: SceneId;
  left: number;
  top: number;
  width: number;
  onHeight: (id: SceneId, h: number) => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(id === "hello");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => onHeight(id, el.offsetHeight));
    ro.observe(el);
    onHeight(id, el.offsetHeight);
    return () => ro.disconnect();
  }, [id, onHeight]);
  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { rootMargin: "-10% -10% -10% -10%" });
    io.observe(el);
    return () => io.disconnect();
  }, [shown]);
  return (
    <section
      ref={ref}
      id={id}
      data-section={id}
      className="absolute flex min-h-[100svh] flex-col justify-center overflow-x-clip px-4 py-24 md:px-8 md:py-28"
      style={{ left, top, width }}
    >
      <div className="w-full min-w-0">{shown ? children : <div className="h-[60vh]" />}</div>
    </section>
  );
}

export function Portfolio() {
  const { w: vw, h: vh, phone } = useViewport();
  const webgl = useWebGL();
  const rootRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState<SceneId>("hello");
  const [heights, setHeights] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);
  const [sceneReady, setSceneReady] = useState(false);

  // hold the loading screen until fonts and the 3D cloth are drawn; never longer than 7s
  useEffect(() => {
    if (webgl === null) return;
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setLoading(false);
    };
    const minWait = new Promise((r) => setTimeout(r, 900));
    const sceneOk = new Promise<void>((r) => (webgl ? sceneReady && r() : r()));
    Promise.all([document.fonts.ready, minWait, sceneOk]).then(finish);
    const cap = setTimeout(finish, 7000);
    return () => clearTimeout(cap);
  }, [webgl, sceneReady]);

  // no scrolling the page behind the loading screen
  useEffect(() => {
    document.documentElement.style.overflow = loading ? "hidden" : "";
  }, [loading]);

  const onHeight = useCallback((id: SceneId, h: number) => {
    setHeights((prev) => (Math.abs((prev[id] ?? 0) - h) < 1 ? prev : { ...prev, [id]: h }));
  }, []);

  const layout = useMemo(() => buildLayout(STAMPS.map((s) => heights[s.id] ?? vh), vw, vh, phone), [heights, vw, vh, phone]);
  const layoutRef = useRef(layout);
  layoutRef.current = layout;

  // share panel positions with the 3D scene
  useLayoutEffect(() => {
    cam.vw = vw;
    cam.vh = vh;
    cam.panels.clear();
    STAMPS.forEach((s, i) => cam.panels.set(s.id, { id: s.id, ...layout.pos[i] }));
  }, [layout, vw, vh]);

  // scroll → camera, every frame (slightly smoothed)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let last: SceneId = "hello";
    let prev = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.5, (now - prev) / 1000);
      prev = now;
      const L = layoutRef.current;
      const target = cameraAt(L, window.scrollY);
      const k = reduce ? 1 : 1 - Math.exp(-dt * 14);
      cam.x += (target.x - cam.x) * k;
      cam.y += (target.y - cam.y) * k;
      if (Math.abs(target.x - cam.x) < 0.3) cam.x = target.x;
      if (Math.abs(target.y - cam.y) < 0.3) cam.y = target.y;
      if (worldRef.current) worldRef.current.style.transform = `translate3d(${-cam.x}px, ${-cam.y}px, 0)`;
      // which section are we in?
      let idx = 0;
      L.starts.forEach((st, i) => {
        if (window.scrollY + cam.vh * 0.4 >= st) idx = i;
      });
      const id = STAMPS[idx].id;
      if (id !== last) {
        last = id;
        setActive(id);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // while a prop is being dragged by touch, the page must not scroll
  useEffect(() => {
    const block = (e: TouchEvent) => {
      if (cam.dragging) e.preventDefault();
    };
    const release = () => (cam.dragging = false);
    document.addEventListener("touchmove", block, { passive: false });
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    return () => {
      document.removeEventListener("touchmove", block);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const go = useCallback((id: SceneId) => {
    setMenu(false);
    const i = STAMPS.findIndex((s) => s.id === id);
    window.scrollTo({ top: layoutRef.current.starts[i] ?? 0, behavior: "smooth" });
    history.replaceState(null, "", id === "hello" ? " " : `#${id}`);
  }, []);

  // in-page links like href="#work" travel along the path too
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element)?.closest?.('a[href^="#"]');
      if (!a) return;
      const id = a.getAttribute("href")!.slice(1) as SceneId;
      if (!STAMPS.some((s) => s.id === id)) return;
      e.preventDefault();
      go(id);
    };
    document.addEventListener("click", onClick);
    const h = window.location.hash.slice(1) as SceneId;
    if (STAMPS.some((s) => s.id === h)) setTimeout(() => go(h), 400);
    return () => document.removeEventListener("click", onClick);
  }, [go]);

  return (
    <div ref={rootRef} className="relative w-full overflow-x-hidden">
      <AnimatePresence>{loading && <Loader key="loader" />}</AnimatePresence>

      {/* the cloth: CSS version underneath, real 3D fabric on top when WebGL is available */}
      <div className="cloth cloth-fixed" aria-hidden />
      {webgl === true && <Props3D phone={phone} eventSource={rootRef} onReady={() => setSceneReady(true)} />}
      {webgl === false && (
        <div className="cloth-fixed">
          <PropLayer phone={phone} />
        </div>
      )}
      <div className="pointer-events-none fixed inset-0 z-[11] overflow-hidden" aria-hidden>
        <div className="leaf-shadow" />
        <div className="leaf-shadow two" />
      </div>

      {/* the world: every section sits somewhere on the cloth; the camera glides between them */}
      <div className="fixed inset-0 z-20 overflow-hidden">
        <main ref={worldRef} className="absolute left-0 top-0 will-change-transform">
          {STAMPS.map((s, i) => {
            const Scene = SCENES[s.id];
            const p = layout.pos[i];
            return (
              <Panel key={s.id} id={s.id} left={p.left} top={p.top} width={vw} onHeight={onHeight}>
                <Scene />
                {s.id === "colour" && (
                  <footer className="mt-14 text-center">
                    <span className="inline-block rotate-[-2deg] rounded-full bg-paper/95 px-4 py-1.5 font-hand text-xl shadow">
                      made with chai & glitter in Delhi · © {new Date().getFullYear()} Jasmine Kaur
                    </span>
                  </footer>
                )}
              </Panel>
            );
          })}
        </main>
      </div>

      {/* invisible spacer: gives the page its scroll length */}
      <div aria-hidden style={{ height: layout.total + vh }} />

      {/* menu toggle: the signature stamp */}
      <motion.button
        onClick={() => setMenu((m) => !m)}
        aria-label={menu ? "Close menu" : "Open menu"}
        aria-expanded={menu}
        className="perf perf-sm fixed left-3 top-3 z-50 md:left-6 md:top-6"
        animate={{ rotate: menu ? 6 : -6, scale: menu ? 1.08 : 1 }}
        whileHover={{ rotate: 0, scale: 1.06 }}
        whileTap={{ scale: 0.92 }}
        transition={{ type: "spring", stiffness: 320, damping: 16 }}
      >
        <span className="relative block h-12 w-14 bg-paper p-1 md:h-16 md:w-20">
          <SignatureStamp />
          <span className="absolute bottom-0.5 right-1 font-mono text-[7px] font-bold uppercase tracking-wider text-[var(--cobalt)] md:text-[8px]">
            {menu ? "close" : "menu"}
          </span>
        </span>
      </motion.button>

      <AnimatePresence>
        {menu && (
          <>
            <motion.div
              className="fixed inset-0 z-40 bg-[#2a0606]/20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenu(false)}
            />
            <motion.div
              className="fixed left-3 top-[78px] z-50 origin-top-left md:left-6 md:top-[104px]"
              initial={{ opacity: 0, scale: 0.3, rotate: -12, y: -30 }}
              animate={{ opacity: 1, scale: 1, rotate: -1, y: 0 }}
              exit={{ opacity: 0, scale: 0.3, rotate: -14, y: -30, transition: { duration: 0.22 } }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
            >
              <StampNav active={active} onChange={go} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <Link
        href="/plain"
        className="fixed right-3 top-4 z-30 rounded-full bg-paper/95 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider shadow md:right-6 md:top-7 md:text-[11px]"
      >
        Plain version ↗
      </Link>
    </div>
  );
}
