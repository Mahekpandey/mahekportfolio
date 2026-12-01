"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];
// Validated on #171717: blue/aqua/orange — worst CVD ΔE 9.4, normal-vision ΔE 20.9, all ≥ 3:1.
const ACTOR = {
  AI: { c: "#3987e5", label: "AI" },
  Robot: { c: "#199e70", label: "Robot lab" },
  Human: { c: "#d95926", label: "Chemists" },
};
const GOLD = "#bfa273";

function Figure({ title, subtitle, children, source, badge }) {
  return (
    <figure className="my-12 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#171717] p-5 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <figcaption className="text-lg font-normal text-white">{title}</figcaption>
          {subtitle && <p className="mt-1 text-sm text-[#a8a399]">{subtitle}</p>}
        </div>
        {badge}
      </div>
      <div className="mt-6">{children}</div>
      {source && <div className="mt-5 border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-[#8a857c]">{source}</div>}
    </figure>
  );
}

const Ext = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="underline decoration-white/30 hover:text-white">
    {children}
  </a>
);

const TC = "https://techcrunch.com/2026/11/30/new-ai-driven-chemistry-discovery-points-the-way-to-alien-science/";

/* ------------------------------------------------------------------ */
/* 1. Thirty days in the lab                                           */
/* ------------------------------------------------------------------ */
const STEPS = [
  { d: "2 Oct", who: "AI", t: "The project starts", x: "The AI team is pointed at one of chemistry's hardest goals: “skeletal editing”, like plucking a single nitrogen atom out of a molecule." },
  { d: "Within 3 days", who: "AI", t: "An idea and a full plan", x: "The AI proposes a research direction and writes a detailed experimental plan." },
  { d: "Before the run", who: "Human", t: "Chemists edit the plan", x: "They suggest promising new reagents and insist on a cheaper “one-pot” method, where everything happens in a single vessel." },
  { d: "12 Oct", who: "AI", t: "384 experiments, designed in about 30 minutes", x: "Each one tests a pair of starting materials." },
  { d: "Two days later", who: "Robot", t: "The robotic lab runs them", x: "No human pipetting." },
  { d: "Six days after that", who: "AI", t: "The results are analysed", x: "Most of the first batch has failed." },
  { d: "Next", who: "Human", t: "Chemists find out why", x: "They test the products and discover two starting ingredients don't work together. Neither the humans nor the AI had caught it." },
  { d: "1 Nov", who: "Robot", t: "Round two, then a final run", x: "With the problem ingredient swapped, the reaction works across many starting compounds." },
];

export function LabTimeline() {
  return (
    <Figure
      title="Thirty days in an AI-run lab"
      subtitle="Who did what, step by step"
      source={
        <>
          Timeline as reported by <Ext href={TC}>TechCrunch (30 Nov 2026)</Ext>, based on the team&apos;s preprint.
        </>
      }
    >
      <ul className="mb-5 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#c4bfb5]">
        {Object.values(ACTOR).map((a) => (
          <li key={a.label} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: a.c }} /> {a.label}
          </li>
        ))}
      </ul>
      <ol className="relative space-y-5 border-l border-white/10 pl-6">
        {STEPS.map((s, i) => (
          <motion.li
            key={s.t}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
            className="relative"
          >
            <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full ring-2 ring-[#171717]" style={{ background: ACTOR[s.who].c }} aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#8a857c]">{s.d}</span>
              <span className="rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#c4bfb5] ring-1 ring-white/10">
                {ACTOR[s.who].label}
              </span>
            </div>
            <p className="mt-1 font-medium text-white">{s.t}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#a8a399]">{s.x}</p>
          </motion.li>
        ))}
      </ol>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Interactive: the well plates                                     */
/* ------------------------------------------------------------------ */
// Deterministic shuffle so the "which wells worked" pattern is stable between renders.
function pickWells(n, k, seed) {
  const idx = Array.from({ length: n }, (_, i) => i);
  let s = seed;
  for (let i = n - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return new Set(idx.slice(0, k));
}

const ROUNDS = {
  r1: { label: "Round 1", wells: 384, cols: 24, ok: null, note: "384 experiments. Most failed — two ingredients didn't work together. The exact count wasn't reported, so these wells are shown as unknown." },
  r2: { label: "Round 2", wells: 96, cols: 12, ok: 37, note: "After chemists swapped the problem ingredient: 37 of 96 worked." },
  r3: { label: "Final run", wells: 7, cols: 7, ok: 6, note: "The one-pot version: 6 of 7 worked." },
};

export function PlateView() {
  const [r, setR] = useState("r2");
  const round = ROUNDS[r];
  const okSet = useMemo(() => (round.ok ? pickWells(round.wells, round.ok, 7) : new Set()), [round]);

  return (
    <Figure
      title="Look inside the plates"
      subtitle="Each dot is one experiment on the robot's well plate. Gold means the reaction worked."
      source={
        <>
          Counts from <Ext href={TC}>TechCrunch</Ext>. Which wells worked is drawn at random — only the totals are real.
        </>
      }
    >
      <div className="inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1" role="tablist" aria-label="Round">
        {Object.entries(ROUNDS).map(([k, v]) => (
          <button
            key={k}
            role="tab"
            aria-selected={r === k}
            onClick={() => setR(k)}
            className={`rounded-full px-3.5 py-1.5 text-xs transition sm:text-sm ${
              r === k ? "bg-[#bfa273]/15 text-white ring-1 ring-[#bfa273]/50" : "text-[#a8a399] hover:text-white"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <motion.div
        key={r}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="mt-5 rounded-2xl border border-white/10 bg-white/[0.02] p-3 sm:p-4"
      >
        <div className="grid gap-[3px] sm:gap-1" style={{ gridTemplateColumns: `repeat(${round.cols}, minmax(0, 1fr))` }}>
          {Array.from({ length: round.wells }).map((_, i) => {
            const ok = okSet.has(i);
            const unknown = round.ok === null;
            return (
              <motion.span
                key={i}
                className="aspect-square rounded-full"
                style={{
                  background: unknown ? "rgba(255,255,255,0.10)" : ok ? GOLD : "rgba(255,255,255,0.06)",
                  boxShadow: ok ? "0 0 6px rgba(191,162,115,0.45)" : "none",
                  maxWidth: r === "r3" ? 44 : undefined,
                }}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25, delay: Math.min(i * 0.004, 0.6) }}
              />
            );
          })}
        </div>
      </motion.div>

      <div className="mt-4 flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-sm text-[#a8a399]">{round.note}</p>
        {round.ok !== null && <p className="font-mono text-lg tabular-nums text-white">{Math.round((round.ok / round.wells) * 100)}% worked</p>}
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Who did what                                                     */
/* ------------------------------------------------------------------ */
const SPLIT = {
  AI: ["Picked a research direction", "Wrote the experimental plan", "Designed 384 experiments in about 30 minutes", "Analysed the results", "Planned the second round with the chemists"],
  Human: ["Suggested promising new reagents", "Insisted on a cheaper one-pot method", "Edited the plan before the first run", "Found the two incompatible ingredients", "Ran their own experiments to work out what went wrong"],
};

export function WhoDidWhat() {
  const [side, setSide] = useState("AI");
  return (
    <Figure title="So who discovered it?" subtitle="Tap a side.">
      <div className="grid grid-cols-2 gap-2" role="tablist" aria-label="Who did what">
        {[
          ["AI", "The AI did"],
          ["Human", "The chemists did"],
        ].map(([k, label]) => (
          <button
            key={k}
            role="tab"
            aria-selected={side === k}
            onClick={() => setSide(k)}
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-3 text-sm transition ${
              side === k ? "border-white/30 bg-white/[0.07] text-white" : "border-white/[0.08] text-[#a8a399] hover:text-white"
            }`}
          >
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: ACTOR[k].c }} aria-hidden="true" />
            {label}
          </button>
        ))}
      </div>
      <motion.ul key={side} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }} className="mt-4 space-y-2">
        {SPLIT[side].map((x, i) => (
          <li key={x} className="flex gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 text-sm text-[#c4bfb5]">
            <span className="font-mono text-xs text-[#bfa273]">0{i + 1}</span>
            {x}
          </li>
        ))}
      </motion.ul>
      <p className="mt-4 text-sm text-[#a8a399]">
        {side === "AI"
          ? "Speed and stamina: the parts that used to eat weeks of a chemist's time."
          : "Judgement and noticing: the parts that turned a failed batch into a working reaction."}
      </p>
    </Figure>
  );
}

export function PullQuote({ children }) {
  return (
    <motion.blockquote
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: EASE }}
      className="my-12 border-l-2 border-[#bfa273] pl-6 text-2xl leading-snug text-white sm:text-3xl"
      style={{ fontFamily: "var(--font-serif)", fontStyle: "italic" }}
    >
      {children}
    </motion.blockquote>
  );
}
