"use client";

import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

// Placeholder line art (café table, mic, cup, flowers, notes).
// Swap for a trace of one of Jasmine's own sketches: put a transparent PNG/SVG in /public/media and set LINE_ART_SRC.
const LINE_ART_SRC = "";
const W = 1000;
const H = 680;
const LINE_ART_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" fill="none" stroke="#1c1a17" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
<circle cx="860" cy="110" r="52"/>
${Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2;
  return `<path d="M${860 + Math.cos(a) * 68} ${110 + Math.sin(a) * 68} L${860 + Math.cos(a) * 92} ${110 + Math.sin(a) * 92}"/>`;
}).join("")}
<path d="M120 120 q30 -40 70 -10 q40 -30 70 10 q30 0 20 30 h-180 q-20 -20 20 -30z"/>
<path d="M520 70 q25 -30 55 -8 q30 -22 55 8 q22 0 15 22 h-140 q-15 -15 15 -22z"/>
<path d="M40 470 L960 470"/><path d="M110 470 L80 660"/><path d="M890 470 L920 660"/>
<path d="M60 470 q40 40 80 0 q40 40 80 0 q40 40 80 0 q40 40 80 0 q40 40 80 0 q40 40 80 0 q40 40 80 0 q40 40 80 0 q40 40 80 0 q40 40 80 0 q40 40 80 0"/>
<rect x="300" y="210" width="70" height="120" rx="35"/><path d="M285 300 q50 70 100 0"/><path d="M335 365 v100"/><path d="M300 465 h70"/>
<path d="M310 240 h50 M310 260 h50 M310 280 h50"/>
<path d="M520 360 h140 l-15 105 h-110z"/><path d="M660 380 q45 10 30 45 q-10 20 -40 18"/>
<path d="M560 330 q-10 -20 5 -35 q15 -15 0 -35"/><path d="M610 330 q-10 -20 5 -35 q15 -15 0 -35"/>
<path d="M190 465 v-150"/><circle cx="190" cy="290" r="22"/>
${Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2;
  return `<ellipse cx="${190 + Math.cos(a) * 44}" cy="${290 + Math.sin(a) * 44}" rx="20" ry="11" transform="rotate(${(a * 180) / Math.PI} ${190 + Math.cos(a) * 44} ${290 + Math.sin(a) * 44})"/>`;
}).join("")}
<path d="M190 400 q-40 -10 -50 -40 q35 0 50 30"/><path d="M190 420 q40 -10 50 -40 q-35 0 -50 30"/>
<path d="M780 465 v-120"/><circle cx="780" cy="325" r="18"/>
${Array.from({ length: 7 }, (_, i) => {
  const a = (i / 7) * Math.PI * 2;
  return `<circle cx="${780 + Math.cos(a) * 34}" cy="${325 + Math.sin(a) * 34}" r="16"/>`;
}).join("")}
<path d="M430 200 v-70 l60 -15 v70"/><ellipse cx="420" cy="200" rx="14" ry="10"/><ellipse cx="480" cy="185" rx="14" ry="10"/>
<path d="M700 230 v-60"/><ellipse cx="690" cy="232" rx="13" ry="9"/><path d="M700 170 q20 10 20 30"/>
</svg>`;

const COLOURS = ["#d8352a", "#ef8fae", "#f07c2a", "#f2c230", "#3f9a52", "#2347c9", "#7b4fc9", "#8a5a33", "#1c1a17"];
const SIZES = [8, 18, 34];

type Tool = "fill" | "brush" | "eraser";

/** Walls = the dark line-art pixels a fill can't cross */
function wallsFrom(img: HTMLImageElement) {
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  g.drawImage(img, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H).data;
  const walls = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) walls[i] = d[i * 4 + 3] > 70 ? 1 : 0;
  return walls;
}

/** Fill the shape under (x, y) with colour, like a paint bucket. Colour tucks under the lines, so there are no white seams. */
function bucketFill(paint: HTMLCanvasElement, walls: Uint8Array, x0: number, y0: number, hex: string) {
  const sx = Math.round(x0);
  const sy = Math.round(y0);
  if (sx < 0 || sy < 0 || sx >= W || sy >= H || walls[sy * W + sx]) return;
  const region = new Uint8Array(W * H);
  const stack = [sy * W + sx];
  while (stack.length) {
    const i = stack.pop()!;
    if (region[i] || walls[i]) continue;
    // scan left and right along the row
    const y = (i / W) | 0;
    let l = i;
    while (l % W > 0 && !walls[l - 1] && !region[l - 1]) l--;
    let r = i;
    while ((r % W) < W - 1 && !walls[r + 1] && !region[r + 1]) r++;
    for (let k = l; k <= r; k++) {
      region[k] = 1;
      if (y > 0 && !region[k - W] && !walls[k - W]) stack.push(k - W);
      if (y < H - 1 && !region[k + W] && !walls[k + W]) stack.push(k + W);
    }
  }
  // grow 3px into the lines so the colour meets the ink cleanly
  for (let pass = 0; pass < 3; pass++) {
    const grow: number[] = [];
    for (let i = 0; i < W * H; i++) {
      if (region[i] || !walls[i]) continue;
      if (region[i - 1] || region[i + 1] || region[i - W] || region[i + W]) grow.push(i);
    }
    for (const i of grow) region[i] = 1;
  }
  const ctx = paint.getContext("2d")!;
  const img = ctx.getImageData(0, 0, W, H);
  const v = parseInt(hex.slice(1), 16);
  const [R, G, B] = [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  for (let i = 0; i < W * H; i++) {
    if (!region[i]) continue;
    img.data[i * 4] = R;
    img.data[i * 4 + 1] = G;
    img.data[i * 4 + 2] = B;
    img.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
}

export function ColourIn() {
  const paintRef = useRef<HTMLCanvasElement>(null);
  const artRef = useRef<HTMLImageElement | null>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [colour, setColour] = useState(COLOURS[0]);
  const [size, setSize] = useState(SIZES[1]);
  const [tool, setTool] = useState<Tool>("fill");
  const eraser = tool === "eraser";
  const walls = useRef<Uint8Array | null>(null);
  const [splash, setSplash] = useState<{ x: number; y: number; c: string; k: number } | null>(null);

  const artUrl = LINE_ART_SRC || `data:image/svg+xml;charset=utf-8,${encodeURIComponent(LINE_ART_SVG)}`;

  useEffect(() => {
    const img = new Image();
    img.onload = () => (walls.current = wallsFrom(img));
    img.src = artUrl;
    artRef.current = img;
  }, [artUrl]);

  const pos = (e: React.PointerEvent) => {
    const c = paintRef.current!;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * W, y: ((e.clientY - r.top) / r.height) * H };
  };

  const stroke = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const ctx = paintRef.current!.getContext("2d")!;
    ctx.globalCompositeOperation = eraser ? "destination-out" : "source-over";
    ctx.strokeStyle = colour;
    ctx.lineWidth = size;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x, to.y);
    ctx.stroke();
  };

  const clear = useCallback(() => {
    const c = paintRef.current;
    c?.getContext("2d")?.clearRect(0, 0, W, H);
  }, []);

  const save = () => {
    const out = document.createElement("canvas");
    out.width = W;
    out.height = H;
    const ctx = out.getContext("2d")!;
    ctx.fillStyle = "#fbf6ea";
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(paintRef.current!, 0, 0);
    if (artRef.current) ctx.drawImage(artRef.current, 0, 0, W, H);
    const a = document.createElement("a");
    a.download = "coloured-by-you.png";
    a.href = out.toDataURL("image/png");
    a.click();
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center">
      <motion.div
        className="paper relative w-full max-w-[920px] p-2 md:max-w-[min(920px,calc((100dvh-340px)*1.47))] md:p-4"
        initial={{ y: 60, opacity: 0, rotate: 2 }}
        animate={{ y: 0, opacity: 1, rotate: -0.5 }}
        transition={{ type: "spring", stiffness: 110, damping: 15 }}
      >
        <div className="relative w-full touch-none bg-[#fffdf6]" style={{ aspectRatio: `${W} / ${H}` }}>
          <canvas
            ref={paintRef}
            width={W}
            height={H}
            className={`absolute inset-0 h-full w-full ${tool === "fill" ? "cursor-pointer" : "cursor-crosshair"}`}
            style={{ touchAction: tool === "fill" ? "manipulation" : "none" }}
            aria-label="Colouring page: tap a shape to fill it, or switch to the brush to draw"
            onPointerDown={(e) => {
              if (tool === "fill") {
                const p = pos(e);
                if (walls.current) bucketFill(paintRef.current!, walls.current, p.x, p.y, colour);
                const r = paintRef.current!.getBoundingClientRect();
                setSplash({ x: e.clientX - r.left, y: e.clientY - r.top, c: colour, k: Date.now() });
                return;
              }
              (e.target as HTMLElement).setPointerCapture(e.pointerId);
              drawing.current = true;
              const p = pos(e);
              last.current = p;
              stroke(p, { x: p.x + 0.1, y: p.y + 0.1 });
            }}
            onPointerMove={(e) => {
              if (!drawing.current || !last.current) return;
              const p = pos(e);
              stroke(last.current, p);
              last.current = p;
            }}
            onPointerUp={() => {
              drawing.current = false;
              last.current = null;
            }}
            onPointerCancel={() => (drawing.current = false)}
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={artUrl} alt="" className="pointer-events-none absolute inset-0 h-full w-full select-none" draggable={false} />
          {/* a little paint splash where you tapped */}
          {splash && (
            <motion.span
              key={splash.k}
              className="pointer-events-none absolute h-10 w-10 rounded-full"
              style={{ left: splash.x - 20, top: splash.y - 20, border: `3px solid ${splash.c}` }}
              initial={{ scale: 0.2, opacity: 0.9 }}
              animate={{ scale: 2.2, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          )}
        </div>
        <span className="tape -top-3 left-10 rotate-[-5deg]" />
        <span className="tape -top-3 right-10 rotate-[6deg]" />
      </motion.div>

      <p className="mt-4 rounded-full bg-paper/95 px-4 py-1 text-center font-hand text-xl shadow">
        {tool === "fill" ? "pick a colour, then tap any shape to fill it ✿" : tool === "brush" ? "draw freely with the brush" : "rub out anything you like"}
      </p>
      <div className="paper mt-3 flex max-w-full flex-wrap items-center justify-center gap-2 rounded-2xl px-3 py-3 md:gap-3 md:rounded-full md:px-5">
        {(
          [
            ["fill", "Fill"],
            ["brush", "Brush"],
            ["eraser", "Eraser"],
          ] as const
        ).map(([t, label]) => (
          <button
            key={t}
            onClick={() => setTool(t)}
            aria-pressed={tool === t}
            className={`rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-bold ${tool === t ? "bg-ink text-paper" : ""}`}
          >
            {label}
          </button>
        ))}
        <span className="mx-1 h-6 w-px bg-black/15" />
        {COLOURS.map((c) => (
          <button
            key={c}
            onClick={() => {
              setColour(c);
              if (tool === "eraser") setTool("fill");
            }}
            aria-label={`Colour ${c}`}
            className="h-8 w-8 rounded-full border-2 border-white shadow transition-transform"
            style={{ background: c, transform: colour === c && !eraser ? "scale(1.25)" : undefined, outline: colour === c && !eraser ? "2px solid #1c1a17" : undefined }}
          />
        ))}
        {tool !== "fill" && <span className="mx-1 h-6 w-px bg-black/15" />}
        {tool !== "fill" && SIZES.map((s) => (
          <button
            key={s}
            onClick={() => setSize(s)}
            aria-label={`Brush size ${s}`}
            className={`flex h-9 w-9 items-center justify-center rounded-full ${size === s ? "bg-black/10" : ""}`}
          >
            <span className="rounded-full bg-ink" style={{ width: 4 + s / 3, height: 4 + s / 3 }} />
          </button>
        ))}
        <span className="mx-1 h-6 w-px bg-black/15" />
        <button onClick={clear} className="rounded-full border-2 border-ink px-3 py-1 font-mono text-xs font-bold">
          Start over
        </button>
        <button onClick={save} className="rounded-full bg-ink px-3 py-1.5 font-mono text-xs font-bold text-paper">
          Save ↓
        </button>
      </div>
    </div>
  );
}
