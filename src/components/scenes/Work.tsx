"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { experience, projects, type Project } from "@/content/site";
import { CutoutHeading } from "../CutoutHeading";
import { Portal } from "../Portal";
import { BrandStamp } from "../BrandStamp";

function PhoneMock({ p }: { p: Project }) {
  return (
    <div className="relative mx-auto aspect-[9/19] w-[200px] rounded-[30px] border-[7px] border-[#1c1a17] bg-[#1c1a17] shadow-xl md:w-[230px]">
      <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-black" />
      <div className="relative h-full w-full overflow-hidden rounded-[22px]" style={{ background: p.stampColor }}>
        {p.clip ? (
          <video src={p.clip} poster={p.poster || undefined} muted loop playsInline autoPlay className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center text-white">
            <span className="text-4xl">▶</span>
            <span className="font-hand text-xl leading-tight">reel preview goes here</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-xs text-white">
          <b>{p.platform}</b>
        </div>
      </div>
    </div>
  );
}

function embedUrl(u: string) {
  const m = u.match(/instagram\.com\/(p|reel)\/([^/?#]+)/);
  return m ? `https://www.instagram.com/${m[1]}/${m[2]}/embed/` : u;
}

// Instagram's embed is a 54px header followed by the media (4:5 for reels, ~3:4 for posts).
// We size the frame to end right where the media ends, so likes and comments are never shown.
const EMBED_W = 282;
function embedHeight(u: string) {
  return 54 + Math.round(EMBED_W * (u.includes("/reel/") ? 1.25 : 1.334));
}

function PhoneShell({ children, label, i }: { children: React.ReactNode; label: string; i: number }) {
  return (
    <motion.div
      className="relative shrink-0 snap-center"
      initial={{ y: 40, opacity: 0, rotate: 0 }}
      animate={{ y: 0, opacity: 1, rotate: [-2, 1.5, -1][i % 3] }}
      transition={{ type: "spring", stiffness: 120, damping: 16, delay: 0.15 + i * 0.1 }}
    >
      <div className="relative rounded-[38px] border-[9px] border-[#1c1a17] bg-white pt-6 shadow-[0_24px_40px_-14px_rgba(30,10,10,.55)]" style={{ width: EMBED_W + 18 }}>
        <div className="absolute left-1/2 top-1.5 z-10 h-4 w-20 -translate-x-1/2 rounded-full bg-black" />
        {children}
        <div className="flex items-center justify-between rounded-b-[28px] bg-white px-4 py-3 text-[11px] font-semibold text-ink-soft">
          <span>{label}</span>
          <span aria-hidden>♡ ◯ ➤</span>
        </div>
      </div>
    </motion.div>
  );
}

export function InstaPhone({ url, i }: { url: string; i: number }) {
  return (
    <div className="shrink-0">
      <PhoneShell label="Instagram" i={i}>
        <div className="overflow-hidden" style={{ height: embedHeight(url) }}>
          <iframe
            src={embedUrl(url)}
            title={`Instagram post ${i + 1}`}
            loading="lazy"
            scrolling="no"
            width={EMBED_W}
            height={embedHeight(url) + 200}
            className="block"
            allow="autoplay; encrypted-media; picture-in-picture"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          />
        </div>
      </PhoneShell>
      <a href={url} target="_blank" rel="noreferrer" className="mx-auto mt-3 block w-fit rounded-full bg-ink px-3 py-1 font-mono text-[11px] text-paper">
        open on Instagram ↗
      </a>
    </div>
  );
}

/** The brand's live Instagram grid */
export function ProfilePhone({ handle }: { handle: string }) {
  return (
    <div className="shrink-0">
      <PhoneShell label={`@${handle}`} i={0}>
        <div className="overflow-hidden" style={{ height: 336 }}>
          <iframe
            src={`https://www.instagram.com/${handle}/embed/`}
            title={`@${handle} on Instagram`}
            loading="lazy"
            scrolling="no"
            width={EMBED_W}
            height={560}
            className="block"
            sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
          />
        </div>
      </PhoneShell>
      <a
        href={`https://www.instagram.com/${handle}/`}
        target="_blank"
        rel="noreferrer"
        className="mx-auto mt-3 block w-fit rounded-full bg-ink px-3 py-1 font-mono text-[11px] text-paper"
      >
        visit @{handle} ↗
      </a>
    </div>
  );
}

function CaseStudy({ p, onClose }: { p: Project; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[70] overflow-y-auto bg-black/40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.article
        className="paper relative mx-auto min-h-full max-w-4xl px-5 pb-28 pt-6 md:my-10 md:min-h-0 md:rounded-md md:px-12 md:pb-12 md:pt-10"
        initial={{ y: 120, rotate: 1.5 }}
        animate={{ y: 0, rotate: 0 }}
        exit={{ y: 160, opacity: 0 }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
      >
        <button
          onClick={onClose}
          className="sticky top-3 z-10 rounded-full bg-ink px-4 py-2 font-mono text-xs text-paper shadow-md"
        >
          ← Back to the picnic
        </button>
        <p className="mt-6 font-mono text-xs uppercase tracking-[.2em] text-ink-soft">{p.kind}</p>
        <h3 className="mt-1 font-serif text-4xl font-black md:text-5xl">{p.title}</h3>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">{p.blurb}</p>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-black/10 py-4 text-sm md:grid-cols-4">
          {[
            ["Role", p.role],
            ["Platform", p.platform],
            ["When", p.when],
            ["Link", "Watch on Instagram"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="font-mono text-[10px] uppercase tracking-widest text-ink-soft">{k}</dt>
              <dd className="mt-1 font-semibold">
                {k === "Link" ? (
                  <a href={p.link} target="_blank" rel="noreferrer" className="underline decoration-[var(--rose)] decoration-2 underline-offset-4">
                    {v} ↗
                  </a>
                ) : (
                  v
                )}
              </dd>
            </div>
          ))}
        </dl>

        {p.embeds.length > 0 && (
          <div className="scroll-hide -mx-5 mt-8 flex snap-x snap-mandatory items-start gap-8 overflow-x-auto px-5 pb-4 md:-mx-12 md:px-12">
            {p.embeds.map((u, i) => (
              <InstaPhone key={u} url={u} i={i} />
            ))}
          </div>
        )}

        <div className={`mt-8 grid gap-10 ${p.embeds.length ? "" : "md:grid-cols-[auto_1fr]"} md:items-start`}>
          {p.embeds.length === 0 && (p.profile ? <div className="mx-auto"><ProfilePhone handle={p.profile} /></div> : <PhoneMock p={p} />)}
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.2em] text-ink-soft">About the brand</p>
            <div className="mt-2 grid grid-cols-3 gap-3">
              {p.about.map((s, k) => (
                <div key={s.label} className="paper relative p-3 text-center" style={{ rotate: `${[-1.5, 1, -0.5][k % 3]}deg` }}>
                  <div className="font-serif text-xl font-black leading-tight md:text-2xl">{s.value}</div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-wider text-ink-soft">{s.label}</div>
                </div>
              ))}
            </div>
            <div className={`grid gap-x-10 ${p.embeds.length ? "md:grid-cols-2" : ""}`}>
              {p.story.map((s) => (
                <section key={s.heading} className="mt-7">
                  <h4 className="font-serif text-2xl font-semibold">{s.heading}</h4>
                  <p className="mt-2 leading-relaxed text-ink-soft">{s.body}</p>
                </section>
              ))}
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

function SideStamp({ p, side, onClick }: { p: Project; side: "l" | "r"; onClick: () => void }) {
  return (
    <motion.button
      key={p.id}
      onClick={onClick}
      aria-label={`Show ${p.title}`}
      className="hidden md:block"
      initial={{ opacity: 0, x: side === "l" ? -40 : 40, rotate: 0 }}
      animate={{ opacity: 1, x: 0, rotate: side === "l" ? -7 : 8 }}
      whileHover={{ rotate: side === "l" ? -2 : 3, y: -6, scale: 1.04 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 140, damping: 13 }}
    >
      <BrandStamp p={p} width={128} cancelled value={side === "l" ? "10" : "50"} />
    </motion.button>
  );
}

function Folder({ e, i }: { e: (typeof experience)[number]; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      layout
      className="relative w-full max-w-[460px]"
      initial={{ opacity: 0, y: 50, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ type: "spring", stiffness: 120, damping: 16, delay: i * 0.1 }}
    >
      {/* folder tab */}
      <div
        className="relative ml-5 inline-block rounded-t-lg px-5 pb-1.5 pt-2 font-mono text-[11px] font-bold uppercase tracking-widest text-[#5a4320]"
        style={{ background: "linear-gradient(#e9c98a,#dfbd7b)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.4)" }}
      >
        {e.org}
      </div>
      <motion.button
        layout
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="relative -mt-px block w-full rounded-md rounded-tl-none p-5 text-left md:p-6"
        style={{
          background:
            "var(--grain), linear-gradient(170deg,#ecd096,#dcb873 70%,#d2ad66)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,.35), 2px 4px 5px rgba(60,30,5,.25), 8px 22px 30px -12px rgba(40,10,10,.5)",
        }}
      >
        {/* paper peeking out of the folder */}
        <span className="paper-bg absolute -top-3 right-6 h-6 w-2/5 rotate-[2deg] rounded-t-sm" aria-hidden />
        <span
          className="absolute -top-2 right-5 rotate-[-8deg] rounded-sm border-2 px-1.5 font-mono text-[10px] font-black uppercase"
          style={{ color: e.color, borderColor: e.color }}
        >
          {e.when.includes("now") ? "current" : "archived"}
        </span>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-serif text-2xl font-black text-[#3b2a10]">{e.title}</h4>
          <span className="font-mono text-xs text-[#6b5228]">{e.when}</span>
        </div>
        <p className="mt-2 font-hand text-[22px] leading-tight text-[#3b2a10]">{e.reframed}</p>
        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          className="overflow-hidden"
        >
          <div className="paper-bg mt-4 rounded-sm p-4 shadow-sm">
            <ul className="list-disc space-y-1 pl-5 text-[15px] text-ink-soft">
              {e.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="mt-4 font-mono text-[10px] uppercase tracking-widest text-ink-soft">What it gave me for marketing</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {e.taught.map((t) => (
                <span key={t} className="rounded-full px-2.5 py-1 text-xs font-bold text-white" style={{ background: e.color }}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
        <span className="mt-3 block font-hand text-lg text-[#6b5228]">{open ? "close the file ↑" : "open the file ↓"}</span>
      </motion.button>
    </motion.div>
  );
}

function Corporate() {
  return (
    <div className="mt-20 flex w-full flex-col items-center">
      <span className="rounded-full bg-paper/95 px-4 py-1 font-mono text-[11px] font-bold uppercase tracking-[.2em] shadow">
        The day jobs · 2021 – now
      </span>
      <p className="mt-3 max-w-md text-center font-hand text-2xl leading-tight text-white drop-shadow-[0_2px_2px_rgba(60,0,0,.6)]">
        Four years of listening to customers and persuading people. It turns out that&apos;s marketing.
      </p>
      <div className="mt-8 flex w-full flex-col items-center gap-8 md:flex-row md:items-start md:justify-center">
        {experience.map((e, i) => (
          <Folder key={e.org} e={e} i={i} />
        ))}
      </div>
    </div>
  );
}

export function Work() {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState<Project | null>(null);
  const p = projects[i];
  const prev = projects[(i - 1 + projects.length) % projects.length];
  const next = projects[(i + 1) % projects.length];
  const go = (d: number) => setI((v) => (v + d + projects.length) % projects.length);

  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center">
      <CutoutHeading text="My work" />
      <p className="mt-3 font-mono text-[11px] font-bold uppercase tracking-[.2em] text-white drop-shadow">Social & content</p>
      <p className="mt-4 rounded-full bg-paper/90 px-4 py-1 text-center font-hand text-xl shadow">
        tap a card to read the story
      </p>

      <div className="mt-8 flex w-full items-center justify-center gap-6 md:gap-10">
        <SideStamp p={prev} side="l" onClick={() => go(-1)} />
        <AnimatePresence mode="popLayout">
          <motion.button
            key={p.id}
            onClick={() => setOpen(p)}
            className="paper relative w-[min(84vw,360px)] p-6 text-left"
            initial={{ y: 60, opacity: 0, rotate: 8 }}
            animate={{ y: 0, opacity: 1, rotate: i % 2 ? 2 : -2 }}
            exit={{ x: -120, opacity: 0, rotate: -14 }}
            whileHover={{ y: -6, rotate: 0 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) go(1);
              else if (info.offset.x > 60) go(-1);
            }}
            transition={{ type: "spring", stiffness: 160, damping: 16 }}
          >
            <span className="font-mono text-[11px] uppercase tracking-[.2em] text-ink-soft">{p.kind}</span>
            <h3 className="mt-1 font-serif text-3xl font-black">{p.title}</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{p.blurb}</p>
            <div className="mt-5 flex items-center justify-between">
              <span className="font-hand text-xl text-[var(--cobalt)]">
                {p.embeds.length ? `see ${p.embeds.length} post${p.embeds.length > 1 ? "s" : ""} →` : p.profile ? "see their page →" : "read the story →"}
              </span>
              <span className="rotate-[6deg]">
                <BrandStamp p={p} width={62} />
              </span>
            </div>
            <span className="tape -top-3 left-6 rotate-[-6deg]" />
          </motion.button>
        </AnimatePresence>
        <SideStamp p={next} side="r" onClick={() => go(1)} />
      </div>

      <div className="mt-6 flex items-center gap-4">
        <button onClick={() => go(-1)} className="paper h-11 w-11 rounded-full text-xl" aria-label="Previous project">
          ←
        </button>
        <div className="flex gap-2">
          {projects.map((x, k) => (
            <button
              key={x.id}
              onClick={() => setI(k)}
              aria-label={x.title}
              className={`h-2.5 rounded-full transition-all ${k === i ? "w-7 bg-ink" : "w-2.5 bg-paper"}`}
            />
          ))}
        </div>
        <button onClick={() => go(1)} className="paper h-11 w-11 rounded-full text-xl" aria-label="Next project">
          →
        </button>
      </div>

      <Corporate />

      <Portal>
        <AnimatePresence>{open && <CaseStudy p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
      </Portal>
    </div>
  );
}
