"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { songs } from "@/content/site";
import { CutoutHeading } from "../CutoutHeading";

const fmt = (t: number) => (Number.isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}` : "0:00");

function Record({ spinning }: { spinning: boolean }) {
  return (
    <motion.div
      aria-hidden
      className="absolute -right-10 top-8 -z-10 h-[78%] aspect-square rounded-full md:-right-24"
      animate={{ x: spinning ? 40 : 0, rotate: spinning ? 360 : 0 }}
      transition={{
        x: { type: "spring", stiffness: 80, damping: 14 },
        rotate: spinning ? { repeat: Infinity, ease: "linear", duration: 2.2 } : { duration: 0.6 },
      }}
      style={{
        background:
          "radial-gradient(circle, #d8352a 0 15%, #f2c230 15.5% 16.5%, #111 17%), repeating-radial-gradient(circle, #1a1a1a 0 2px, #0d0d0d 2px 4px)",
        backgroundBlendMode: "normal",
        boxShadow: "inset 0 0 0 2px #000, 6px 14px 20px -6px rgba(30,0,0,.6)",
      }}
    >
      <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_30deg,transparent_0_20%,rgba(255,255,255,.14)_25%,transparent_32%_70%,rgba(255,255,255,.1)_75%,transparent_82%)]" />
      <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f4efe6]" />
    </motion.div>
  );
}

export function Stage() {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [t, setT] = useState(0);
  const [dur, setDur] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const s = songs[i];
  const hasAudio = !!s.audio && !s.clip;

  useEffect(() => {
    setT(0);
    setDur(0);
    const a = audio.current;
    if (a && playing && hasAudio) a.play().catch(() => setPlaying(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [i]);

  const toggle = () => {
    const a = audio.current;
    if (!hasAudio || !a) {
      setPlaying((p) => !p); // still spin the record as a preview when no file is set yet
      return;
    }
    if (a.paused) a.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else {
      a.pause();
      setPlaying(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center">
      <CutoutHeading text="On stage" />
      <div className="mt-10 flex flex-col items-center gap-12 md:flex-row md:items-start md:gap-24">
        <div className="relative isolate">
          <Record spinning={playing} />
          {/* polaroid with the photo (or video) */}
          <div className="paper relative w-[min(80vw,400px)] rotate-[-2deg] p-3 pb-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={i}
                className="aspect-[4/5] w-full overflow-hidden bg-[#221a16]"
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0 }}
              >
                {s.clip ? (
                  <video src={s.clip} controls playsInline className="h-full w-full object-cover" />
                ) : s.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.photo} alt={`${s.title} at ${s.place}`} className="h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_20%,#f6c66b55,transparent_60%)] text-center text-white/85">
                    <span className="text-5xl">♪</span>
                    <span className="font-hand text-2xl">gig photo goes here</span>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* player strip written on the polaroid's bottom margin */}
            <div className="absolute inset-x-4 bottom-3">
              <p className="truncate text-center font-hand text-2xl">
                {s.title} · <span className="text-ink-soft">{s.place}</span>
              </p>
              {!s.clip && (
                <div className="mt-1.5 flex items-center gap-3">
                  <motion.button
                    onClick={toggle}
                    aria-label={playing ? "Pause" : "Play"}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--tomato)] text-white shadow-[0_3px_0_#8e1d15]"
                    whileTap={{ y: 3, boxShadow: "0 0 0 #8e1d15" }}
                  >
                    {playing ? (
                      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
                    ) : (
                      <svg viewBox="0 0 24 24" className="ml-0.5 h-5 w-5" fill="currentColor"><path d="M7 5l12 7-12 7z" /></svg>
                    )}
                  </motion.button>
                  <input
                    type="range"
                    min={0}
                    max={dur || 1}
                    step={0.1}
                    value={t}
                    onChange={(e) => {
                      const v = +e.target.value;
                      setT(v);
                      if (audio.current) audio.current.currentTime = v;
                    }}
                    aria-label="Seek"
                    className="h-1.5 flex-1 cursor-pointer accent-[var(--tomato)]"
                  />
                  <span className="w-20 text-right font-mono text-[11px] text-ink-soft">
                    {fmt(t)} / {fmt(dur)}
                  </span>
                </div>
              )}
            </div>
            {hasAudio && (
              <audio
                ref={audio}
                src={s.audio}
                preload="metadata"
                onTimeUpdate={(e) => setT(e.currentTarget.currentTime)}
                onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
                onEnded={() => {
                  // carry on down the set list; stop after the last song
                  if (i < songs.length - 1) setI(i + 1);
                  else setPlaying(false);
                }}
              />
            )}
            <span className="tape -top-3 left-1/2 -translate-x-1/2 rotate-[3deg]" />
          </div>
        </div>

        {/* the set list, scribbled on a napkin */}
        <div
          className="relative w-[min(86vw,320px)] rotate-[3deg] bg-white p-6 shadow-[2px_4px_4px_rgba(40,10,10,.18),0_18px_40px_-12px_rgba(40,10,10,.5)]"
          style={{
            backgroundImage:
              "var(--grain), repeating-linear-gradient(0deg, transparent 0 22px, rgba(0,0,0,.035) 22px 23px), repeating-linear-gradient(90deg, transparent 0 22px, rgba(0,0,0,.035) 22px 23px)",
            clipPath: "polygon(0 1%, 8% 0, 20% 1.2%, 35% 0, 50% 1%, 66% 0, 80% 1.1%, 100% 0, 99.4% 50%, 100% 100%, 85% 99%, 70% 100%, 52% 99.2%, 36% 100%, 18% 99%, 0 100%, .6% 50%)",
          }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[.2em] text-ink-soft">Tonight&apos;s set list</p>
          <ol className="mt-3 space-y-1">
            {songs.map((x, k) => (
              <li key={k}>
                <button
                  onClick={() => {
                    setI(k);
                    if (k !== i) setPlaying(true);
                  }}
                  className={`group flex w-full items-baseline gap-3 rounded px-1 text-left font-hand text-[26px] leading-tight transition-colors ${
                    k === i ? "text-[var(--tomato)]" : "hover:text-[var(--cobalt)]"
                  }`}
                >
                  <span className="w-5 text-lg text-ink-soft">{k === i && playing ? "♪" : `${k + 1}.`}</span>
                  <span className={k === i ? "underline decoration-wavy decoration-2 underline-offset-4" : ""}>{x.title}</span>
                  <span className="ml-auto text-base text-ink-soft">{x.note}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="mt-5 font-hand text-xl text-ink-soft">book me for your café → say hi ✿</p>
        </div>
      </div>
    </div>
  );
}
