"use client";

import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { education, experience, kindWords, languages, person, projects, sketches, songs, type Project } from "@/content/site";
import { BrandStamp } from "../BrandStamp";
import { InstaPhone, ProfilePhone } from "../scenes/Work";

/* one stroke family for every icon on the page */
const Icon = ({ d, className = "h-4 w-4" }: { d: string; className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={d} />
  </svg>
);
const ICONS = {
  mail: "M3 6h18v12H3z M3 7l9 6 9-6",
  file: "M14 3H6v18h12V7z M14 3v4h4 M9 13h6 M9 17h6",
  linkedin: "M4 9h4v11H4z M6 4.5a1.5 1.5 0 1 0 0 .01 M11 9h4v1.6c.6-1 1.8-1.8 3.4-1.8 2.3 0 3.6 1.5 3.6 4.4V20h-4v-6c0-1.4-.6-2.2-1.8-2.2s-1.9.8-1.9 2.2v6h-4z",
  insta: "M4 4h16v16H4z M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7 M17 6.8v.01",
  play: "M7 5l12 7-12 7z",
  pause: "M8 5v14 M16 5v14",
  back: "M15 5l-7 7 7 7",
  chevron: "M6 9l6 6 6-6",
};

/** A heading for one album page, with a red ledger rule running off to the right */
function AlbumPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-16 md:mt-24">
      <h2 className="flex items-center gap-4 font-serif text-3xl font-semibold md:text-4xl">
        {title}
        <span className="h-px flex-1 bg-[var(--red-ink)]/40" aria-hidden />
      </h2>
      {children}
    </section>
  );
}

/** One proof on the album page: a stamp in its mount, the ledger beside it, posts that open inline */
function Entry({ p, stamp, title, meta, line, open, onToggle }: { p: Project; stamp: ReactNode; title: string; meta: string; line: string; open: boolean; onToggle: () => void }) {
  const hasPosts = p.embeds.length > 0 || !!p.profile;
  return (
    <li className="group border-b border-[var(--red-ink)]/25 py-6">
      <div className="grid grid-cols-[84px_1fr] items-start gap-5 md:grid-cols-[120px_1fr_auto] md:gap-8">
        {/* the mount: the stamp lifts off its hinge on hover or focus */}
        <div className="album-mount rounded-sm bg-[#efe6d2] p-2 shadow-[inset_0_1px_2px_rgba(60,30,10,.18)]">
          <div className="origin-top-left rotate-[-2deg] transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] group-focus-within:-translate-y-1 group-focus-within:rotate-[-6deg] group-hover:-translate-y-1 group-hover:rotate-[-6deg]">
            {stamp}
          </div>
        </div>
        <div className="min-w-0">
          <h3 className="font-serif text-2xl font-semibold leading-tight">{title}</h3>
          <p className="mt-1 font-mono text-xs tabular-nums text-[var(--ink-soft)]">{meta}</p>
          <p className="mt-2 max-w-[62ch] leading-relaxed">{line}</p>
        </div>
        {hasPosts && (
          <button
            onClick={onToggle}
            aria-expanded={open}
            className="col-span-2 inline-flex items-center gap-2 justify-self-start rounded-full border border-[var(--ink)] px-4 py-2 text-sm font-medium transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)] md:col-span-1 md:self-center"
          >
            {open ? "Hide" : p.profile ? "See their page" : `See ${p.embeds.length} posts`}
            <Icon d={ICONS.chevron} className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
      {open && (
        <div className="scroll-hide -mx-5 mt-6 flex snap-x gap-6 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
          {p.profile && <ProfilePhone handle={p.profile} />}
          {p.embeds.map((u, i) => (
            <InstaPhone key={u} url={u} i={i} />
          ))}
        </div>
      )}
    </li>
  );
}

function Songs() {
  const audio = useRef<HTMLAudioElement>(null);
  const [cur, setCur] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const play = (i: number) => {
    const a = audio.current!;
    if (cur === i) {
      if (a.paused) a.play();
      else a.pause();
      return;
    }
    setCur(i);
    a.src = songs[i].audio;
    a.play().catch(() => setPlaying(false));
  };
  return (
    <div>
      <h3 className="font-serif text-2xl font-semibold">Live at Chords &amp; Coffee</h3>
      <ol className="mt-3 divide-y divide-[var(--red-ink)]/20 border-y border-[var(--red-ink)]/20">
        {songs.map((s, i) => {
          const on = cur === i && playing;
          return (
            <li key={s.audio}>
              <button onClick={() => play(i)} aria-pressed={on} className="flex w-full items-center gap-4 py-3 text-left">
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${on ? "bg-[var(--red-ink)] text-[var(--paper)]" : "border border-[var(--ink)]"}`}>
                  <Icon d={on ? ICONS.pause : ICONS.play} />
                </span>
                <span className="font-medium">{s.title}</span>
                <span className="ml-auto font-mono text-xs tabular-nums text-[var(--ink-soft)]">{s.note}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <audio
        ref={audio}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => (cur !== null && cur < songs.length - 1 ? play(cur + 1) : setPlaying(false))}
      />
      {kindWords
        .filter((k) => k.quote)
        .map((k) => (
          <blockquote key={k.quote} className="mt-5 font-serif text-lg italic leading-snug">
            “{k.quote}”
            <footer className="mt-1 font-sans text-sm not-italic text-[var(--ink-soft)]">
              {k.name}, {k.role}
            </footer>
          </blockquote>
        ))}
    </div>
  );
}

export function Album() {
  const [open, setOpen] = useState<string | null>(null);
  const own = projects.find((p) => p.id === "own-page")!;
  const brands = projects.filter((p) => p.id !== "own-page");
  const toggle = (id: string) => setOpen((o) => (o === id ? null : id));

  return (
    <main className="album min-h-screen pb-20">
      <div className="album-ribbon h-3" aria-hidden />
      <div className="mx-auto max-w-[1080px] px-5 md:px-10">
        <nav className="flex items-center justify-between py-5 text-sm">
          <Link href="/" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
            <Icon d={ICONS.back} />
            Picnic version
          </Link>
          <a href={person.resume} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline">
            <Icon d={ICONS.file} />
            Résumé PDF
          </a>
        </nav>

        {/* first viewport: who she is, how to reach her, her portrait mounted as a stamp */}
        <header className="grid items-center gap-10 pt-6 md:grid-cols-[1fr_280px] md:gap-16 md:pt-12">
          <div>
            <h1 className="font-serif text-[clamp(3rem,8vw,5.5rem)] font-black leading-[.92] tracking-[-0.03em]">{person.name}</h1>
            <p className="mt-4 font-serif text-xl md:text-2xl">Social media &amp; content creator, singer and sketch artist in {person.city}.</p>
            <p className="mt-4 max-w-[58ch] leading-relaxed text-[var(--ink-soft)]">
              I make content people stop scrolling for: one of my reels reached 8 million views, and I&apos;ve handled Instagram for two
              fashion brands. Four years in customer quality taught me how people think.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[var(--leaf-ink)]">
              <span className="h-2 w-2 rounded-full bg-[var(--leaf-ink)]" aria-hidden />
              {person.openTo}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${person.email}`} className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 font-medium text-[var(--paper)] transition-colors hover:bg-[var(--red-ink)]">
                <Icon d={ICONS.mail} />
                Email Jasmine
              </a>
              {[
                [person.resume, ICONS.file, "Résumé"],
                [person.linkedin, ICONS.linkedin, "LinkedIn"],
                [person.instagram, ICONS.insta, "Instagram"],
              ].map(([href, d, label]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--ink)] px-4 py-2.5 font-medium transition-colors hover:bg-[var(--ink)] hover:text-[var(--paper)]"
                >
                  <Icon d={d} />
                  {label}
                </a>
              ))}
            </div>
          </div>
          <figure className="relative mx-auto w-[220px] rotate-[3deg] md:w-full">
            <div className="perf">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={person.heroPhoto} alt={person.name} className="block aspect-[4/5] w-full object-cover" />
            </div>
            {/* postmark */}
            <svg viewBox="0 0 120 70" className="absolute -bottom-6 -left-10 w-36 opacity-80" aria-hidden>
              <g fill="none" stroke="var(--red-ink)" strokeWidth="2.2">
                <circle cx="32" cy="35" r="24" />
                <circle cx="32" cy="35" r="18" strokeWidth="1" />
                <path d="M60 22q8-6 16 0t16 0t16 0 M60 35q8-6 16 0t16 0t16 0 M60 48q8-6 16 0t16 0t16 0" />
              </g>
              <text x="32" y="33" textAnchor="middle" fontSize="8" fill="var(--red-ink)" style={{ fontFamily: "var(--font-mono)" }}>
                DELHI
              </text>
              <text x="32" y="43" textAnchor="middle" fontSize="7" fill="var(--red-ink)" style={{ fontFamily: "var(--font-mono)" }}>
                {new Date().getFullYear()}
              </text>
            </svg>
          </figure>
        </header>

        <AlbumPage title="Reach & brands">
          <ul className="mt-2">
            <Entry
              p={own}
              stamp={<BrandStamp p={own} width={100} cancelled />}
              title="8M views on one reel"
              meta="@jas_is_meann · 780K likes · 3.1K comments"
              line="A relatable POV reel on original audio, plus comedy, style and song reels on my own page, where I test hooks and formats before using them for brands."
              open={open === own.id}
              onToggle={() => toggle(own.id)}
            />
            {brands.map((p) => (
              <Entry
                key={p.id}
                p={p}
                stamp={<BrandStamp p={p} width={100} cancelled />}
                title={p.title}
                meta={`${p.when} · ${p.role}`}
                line={p.blurb}
                open={open === p.id}
                onToggle={() => toggle(p.id)}
              />
            ))}
          </ul>
        </AlbumPage>

        <AlbumPage title="Day jobs">
          <ul className="mt-2">
            {experience.map((e) => (
              <li key={e.org} className="grid gap-1 border-b border-[var(--red-ink)]/25 py-5 md:grid-cols-[200px_1fr] md:gap-8">
                <p className="font-mono text-xs tabular-nums text-[var(--ink-soft)] md:pt-2">{e.when}</p>
                <div>
                  <h3 className="font-serif text-2xl font-semibold">
                    {e.title}, {e.org}
                  </h3>
                  <p className="mt-1 max-w-[62ch] leading-relaxed">{e.reframed}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="font-serif text-xl font-semibold">Education</h3>
              <ul className="mt-2 space-y-1.5 text-[15px]">
                {education.map((e) => (
                  <li key={e.title}>
                    {e.title} <span className="text-[var(--ink-soft)]">· {e.org}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-serif text-xl font-semibold">Seven languages</h3>
              <p className="mt-2 text-[15px] leading-relaxed">
                {languages.map((l, i) => (
                  <span key={l.name}>
                    {l.name} <span className="text-[var(--ink-soft)]">({l.level.toLowerCase()})</span>
                    {i < languages.length - 1 ? " · " : ""}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </AlbumPage>

        <AlbumPage title="Off the clock">
          <div className="mt-6 grid gap-12 md:grid-cols-[1fr_1.1fr]">
            <Songs />
            <div>
              <h3 className="font-serif text-2xl font-semibold">From the sketchbook</h3>
              <div className="mt-4 grid grid-cols-3 gap-4">
                {sketches.slice(0, 6).map((s, i) => (
                  <a
                    key={s.src}
                    href={s.src}
                    target="_blank"
                    rel="noreferrer"
                    className="perf perf-sm block transition-transform duration-500 ease-[cubic-bezier(.19,1,.22,1)] hover:-translate-y-1 hover:rotate-0 focus-visible:-translate-y-1"
                    style={{ rotate: `${[-2, 1.5, -1, 2, -1.5, 1][i]}deg` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={s.src} alt={`Sketch: ${s.title}`} loading="lazy" className="block aspect-square w-full object-cover" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </AlbumPage>

        <footer className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-[var(--red-ink)]/40 pt-8 md:flex-row md:items-center">
          <p className="font-serif text-2xl">
            Let&apos;s make something together.{" "}
            <a href={`mailto:${person.email}`} className="text-[var(--cobalt-ink)] underline decoration-1 underline-offset-4">
              {person.email}
            </a>
          </p>
          <Link href="/" className="inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline">
            <Icon d={ICONS.back} />
            Back to the picnic
          </Link>
        </footer>
      </div>
    </main>
  );
}
