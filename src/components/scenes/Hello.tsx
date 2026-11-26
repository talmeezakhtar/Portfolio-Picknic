"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { education, experience, hellos, languages, person, snapshots } from "@/content/site";
import { PaperFlip } from "../PaperFlip";
import { Portal } from "../Portal";
import CardDeckCarousel from "@/components/ui/card-deck-carousel";

function RotatingHello() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % hellos.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-flex h-[1.35em] min-w-[5ch] items-center justify-center overflow-hidden px-1 align-bottom md:justify-start">
      <AnimatePresence mode="wait">
        <motion.span
          key={i}
          initial={{ y: "60%", opacity: 0, rotate: 6 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: "-60%", opacity: 0, rotate: -6, transition: { duration: 0.15 } }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="inline-block whitespace-nowrap"
          title={hellos[i].lang}
        >
          {hellos[i].text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function Polaroid() {
  const [flipped, setFlipped] = useState(false);
  const front = (
    <div className="paper-bg relative h-full w-full p-3 pb-16 md:p-4 md:pb-20">
      <div className="relative h-full w-full overflow-hidden bg-[#2d3a2a]">
        {person.heroPhoto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={person.heroPhoto} alt={`${person.name} singing`} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_30%_25%,#7aa36b,#2d3a2a_70%)] p-6 text-center font-hand text-2xl text-white/80">
            her photo goes here
          </div>
        )}
        <span className="pointer-events-none absolute bottom-3 right-3 -rotate-6 text-right font-hand text-[30px] font-bold leading-[.85] text-[#f9e94a] drop-shadow-[2px_2px_0_rgba(0,0,0,.6)] md:text-[36px]">
          turn me
          <br />
          over ↻
        </span>
        {/* glossy photo sheen */}
        <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,.18),transparent_40%)]" />
      </div>
      <span className="absolute inset-x-0 bottom-4 text-center font-hand text-2xl text-ink-soft md:bottom-6 md:text-3xl">
        that&apos;s me ✿ {person.city}
      </span>
    </div>
  );
  const back = (
    <div className="paper-bg flex h-full w-full flex-col justify-between p-6 text-left md:p-8">
      {person.heroVideo && flipped ? (
        <video src={person.heroVideo} autoPlay muted loop playsInline className="mb-3 aspect-video w-full rounded object-cover" />
      ) : null}
      <p className="font-mono text-[10px] uppercase tracking-[.25em] text-ink-soft">Kodak · {new Date().getFullYear()}</p>
      <p className="font-hand text-[30px] leading-[1.05] md:text-[38px]">Hi! I&apos;m {person.firstName}.</p>
      <p className="font-hand text-[22px] leading-snug text-ink-soft md:text-[26px]">{person.intro}</p>
      <p className="font-hand text-2xl text-[var(--cobalt)]">— J. ♡</p>
    </div>
  );
  return (
    <motion.div
      initial={{ rotate: -14, y: 80, opacity: 0 }}
      animate={{ rotate: flipped ? 2 : -4, y: 0, opacity: 1 }}
      whileHover={{ rotate: flipped ? 0.5 : -2, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 90, damping: 15 }}
      className="relative"
    >
      <PaperFlip
        front={front}
        back={back}
        flipped={flipped}
        onToggle={() => setFlipped((f) => !f)}
        label={flipped ? "Turn the photo back over" : "Turn the photo over"}
        className="w-[min(78vw,360px)] md:w-[410px]"
      />
      <span className="tape -top-3 left-1/2 z-10 -translate-x-1/2 rotate-[-4deg]" />
    </motion.div>
  );
}

function AboutLetter() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        className="paper relative w-[min(86vw,320px)] rotate-[3deg] p-5 text-left"
        initial={{ x: 80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        whileHover={{ rotate: 0, y: -4 }}
        transition={{ type: "spring", stiffness: 120, damping: 14, delay: 0.25 }}
      >
        <span className="font-mono text-[11px] uppercase tracking-[.2em] text-ink-soft">The everyday stuff</span>
        <p className="mt-2 font-serif text-xl font-semibold leading-tight">Experience, school & the seven languages</p>
        <p className="mt-3 font-hand text-xl text-[var(--cobalt)]">open the letter ↗</p>
        <span className="tape -top-3 right-6 rotate-[8deg]" />
      </motion.button>

      <Portal>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-end justify-center bg-black/40 p-0 md:items-center md:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.article
              role="dialog"
              aria-label="Experience and education"
              onClick={(e) => e.stopPropagation()}
              className="paper relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl p-6 md:rounded-md md:p-10"
              initial={{ y: "100%", rotate: 2 }}
              animate={{ y: 0, rotate: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 160, damping: 22 }}
            >
              <button
                onClick={() => setOpen(false)}
                className="sticky top-0 float-right -mr-2 -mt-2 rounded-full bg-ink px-3 py-1 font-mono text-xs text-paper"
              >
                close ✕
              </button>
              <h3 className="font-serif text-3xl font-black">The everyday stuff</h3>
              <p className="mt-2 text-ink-soft">
                My day jobs taught me the two things marketing runs on: listening to people, and persuading them.
              </p>

              {experience.map((e) => (
                <section key={e.org} className="mt-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-lg font-bold">
                      {e.title} · {e.org}
                    </h4>
                    <span className="font-mono text-xs text-ink-soft">{e.when}</span>
                  </div>
                  <p className="mt-1 font-hand text-2xl leading-tight text-[var(--cobalt)]">{e.reframed}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-ink-soft">
                    {e.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </section>
              ))}

              <h4 className="mt-9 font-mono text-xs uppercase tracking-[.2em] text-ink-soft">School</h4>
              <ul className="mt-2 space-y-2">
                {education.map((e) => (
                  <li key={e.title} className="flex flex-wrap justify-between gap-x-4">
                    <span>
                      <b>{e.title}</b> <span className="text-ink-soft">— {e.org}</span>
                    </span>
                    <span className="font-mono text-xs text-ink-soft">{e.when}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-9 font-mono text-xs uppercase tracking-[.2em] text-ink-soft">Passport stamps</h4>
              <div className="mt-3 flex flex-wrap gap-3">
                {languages.map((l, i) => (
                  <span
                    key={l.name}
                    className="rounded-full border-[3px] border-double px-3 py-1 font-mono text-xs font-bold uppercase"
                    style={{
                      color: ["#c0392b", "#2347c9", "#3f9a52", "#7b4fc9"][i % 4],
                      borderColor: "currentColor",
                      rotate: `${((i * 7) % 11) - 5}deg`,
                    }}
                  >
                    {l.name} · {l.level}
                  </span>
                ))}
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
      </Portal>
    </>
  );
}

function Snapshots() {
  return (
    <div className="mt-16 w-full">
      <p className="text-center font-hand text-2xl text-white drop-shadow-[0_2px_2px_rgba(60,0,0,.6)]">off the clock ↓</p>
      {/* phones & small screens: a pile of prints you can throw */}
      <div className="md:hidden" data-solid>
        <CardDeckCarousel
          variant="polaroid"
          slides={snapshots.map((p) => ({ image: p.src, title: p.caption, alt: `${person.firstName}: ${p.caption}` }))}
          height="560px"
          cardWidth="min(74vw, 320px)"
          aspect="4 / 5.2"
          scatter={8}
          autoplay={4800}
          background="transparent"
          ink="#1c1a17"
          ariaLabel={`Photos of ${person.firstName}`}
        />
      </div>

      {/* laptops: the prints laid out wide across the cloth */}
      <div className="mt-4 hidden justify-center gap-5 pb-8 pt-4 md:flex">
        {snapshots.map((s, i) => (
          <motion.figure
            key={s.src}
            className="paper relative w-[170px] shrink-0 snap-center p-2 pb-9 md:w-[190px]"
            initial={{ opacity: 0, y: 40, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: [-5, 3, -2, 4, -3][i % 5] }}
            whileHover={{ rotate: 0, y: -8, scale: 1.05, zIndex: 5 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 140, damping: 14, delay: i * 0.07 }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.caption} loading="lazy" className="aspect-[4/5] w-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-1.5 text-center font-hand text-lg">{s.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  );
}

export function Hello() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-center">
    <div className="flex w-full flex-col items-center gap-10 md:flex-row md:items-center md:justify-center md:gap-16">
      <Polaroid />
      <div className="flex flex-col items-center gap-6 md:items-start">
        <motion.div
          className="paper relative max-w-[min(90vw,440px)] -rotate-1 px-6 py-5 text-center md:text-left"
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.15, type: "spring", stiffness: 120, damping: 14 }}
        >
          <p className="font-serif text-[40px] font-black leading-none md:text-[56px]">
            <RotatingHello />
          </p>
          <h1 className="mt-2 font-serif text-2xl font-semibold leading-tight md:text-3xl">
            I&apos;m {person.name}. Social media, songs & sketches from {person.city}.
          </h1>
          <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#e3f3dc] px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#2b6b36]">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#3f9a52]" />
            {person.openTo}
          </span>
          <a
            href={person.resume}
            target="_blank"
            rel="noreferrer"
            className="ml-2 mt-4 inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-white px-3 py-1 font-mono text-[11px] font-bold uppercase shadow-[2px_2px_0_#1c1a17] transition-transform hover:-translate-y-0.5"
          >
            my résumé ↗
          </a>
          <a
            href="#work"
            className="absolute -bottom-5 -right-4 rotate-[8deg] rounded-full border-[3px] border-white bg-[var(--cobalt)] px-3 py-1.5 font-hand text-lg leading-none text-white shadow-[0_4px_8px_rgba(0,0,0,.3)] transition-transform hover:rotate-0 hover:scale-105 md:-right-8"
          >
            one reel → 8M views ✦
          </a>
        </motion.div>
        <AboutLetter />
      </div>
    </div>
    <Snapshots />
    </div>
  );
}
