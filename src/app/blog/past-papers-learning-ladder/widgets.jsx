"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Check, Copy, MessageCircle, RotateCcw } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

/* Categorical slots validated for the dark chart surface (#171717), in this order:
   worst CVD ΔE 9.4 · worst normal-vision ΔE 20.9 · all ≥ 3:1 contrast.
   Level colours always travel with a text label, never alone. */
const LEVELS = {
  basics: { label: "Basics", hint: "Definitions, classifications, lists", color: "#3987e5" },
  core: { label: "Core", hint: "Mechanism, uses, adverse effects", color: "#199e70" },
  advanced: { label: "Advanced", hint: "Clinical cases, management, rationale", color: "#d95926" },
};
const ORDER = ["basics", "core", "advanced"];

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

function LevelChip({ level, small }) {
  const l = LEVELS[level];
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/[0.05] ring-1 ring-white/10 ${
        small ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-[11px]"
      } font-mono uppercase tracking-wider text-[#d8d3c9]`}
    >
      <span className="h-2 w-2 rounded-full" style={{ background: l.color }} aria-hidden="true" />
      {l.label}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* 0. TL;DR                                                            */
/* ------------------------------------------------------------------ */
const TLDR_LINES = [
  "Every MBBS senior says “do your PYQs”. But a past-paper PDF is sorted by year, so the first question you meet is often a 10-mark clinical case you aren't ready for.",
  "In Eklavya Medical, I gave past university questions a ladder: Basics → Core → Advanced. Same questions, a different order — one your brain can actually climb.",
  "It sits next to a quick-study roadmap (Must do, Should do, Extra), a link to the chapter in Study, and a Tutor that shows a model answer after you try.",
];

export function TLDR() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const text = `TL;DR — Past papers are a mountain. So I built a ladder.\n\n${TLDR_LINES.map((l) => `• ${l}`).join("\n")}\n\nFull story: mahekcode.in/blog/past-papers-learning-ladder`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="mb-12 rounded-3xl border border-[#bfa273]/25 bg-[#bfa273]/[0.04] p-5 sm:p-7">
      <div className="flex items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#d1c0a3]">TL;DR · for the batch group</p>
        <button
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#c4bfb5] transition hover:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <ul className="mt-4 space-y-3 text-[15px] leading-7 text-[#d8d3c9]">
        {TLDR_LINES.map((l, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-[3px] font-mono text-xs text-[#bfa273]">0{i + 1}</span>
            <span>{l}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 1. Same paper, two orders                                           */
/* ------------------------------------------------------------------ */
// Illustrative questions written in the style of MBBS university papers — not real paper items.
const QUESTIONS = [
  { id: "q1", year: 2024, type: "Essay", marks: 10, level: "advanced", t: "A 58-year-old on warfarin comes in with black stools and an INR of 8. How would you manage him, and why?" },
  { id: "q2", year: 2024, type: "Short note", marks: 5, level: "basics", t: "Classify anticoagulants." },
  { id: "q3", year: 2023, type: "Short note", marks: 5, level: "core", t: "Heparin: mechanism of action, uses and adverse effects." },
  { id: "q4", year: 2023, type: "Short answer", marks: 3, level: "basics", t: "Define bioavailability." },
  { id: "q5", year: 2022, type: "Essay", marks: 10, level: "advanced", t: "A patient's platelet count falls a week after starting heparin. Discuss the likely cause and what you would do." },
  { id: "q6", year: 2022, type: "Short answer", marks: 3, level: "core", t: "Why is protamine given in heparin overdose?" },
  { id: "q7", year: 2021, type: "Short note", marks: 5, level: "core", t: "Advantages of low-molecular-weight heparins over unfractionated heparin." },
  { id: "q8", year: 2021, type: "Short answer", marks: 3, level: "basics", t: "Enumerate the routes of drug administration." },
];

export function TwoOrders() {
  const [mode, setMode] = useState("year");
  const list = useMemo(() => {
    if (mode === "year") return QUESTIONS;
    return [...QUESTIONS].sort((a, b) => ORDER.indexOf(a.level) - ORDER.indexOf(b.level) || a.marks - b.marks);
  }, [mode]);

  return (
    <Figure
      title="Same paper, two orders"
      subtitle="Flip between how a PDF sorts past questions and how the ladder sorts them."
      source="These eight questions are my own, written in the style of MBBS pharmacology papers. They are not items from a real paper."
    >
      <div className="inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1" role="tablist" aria-label="Sort order">
        {[
          ["year", "By year (the PDF)"],
          ["ladder", "Basics → advanced"],
        ].map(([k, label]) => (
          <button
            key={k}
            role="tab"
            aria-selected={mode === k}
            onClick={() => setMode(k)}
            className={`rounded-full px-3.5 py-1.5 text-xs transition sm:text-sm ${
              mode === k ? "bg-[#bfa273]/15 text-white ring-1 ring-[#bfa273]/50" : "text-[#a8a399] hover:text-white"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <ol className="mt-5 space-y-2">
        {list.map((q, i) => (
          <motion.li
            layout
            key={q.id}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3"
          >
            <span className="mt-0.5 w-5 shrink-0 font-mono text-xs tabular-nums text-[#8a857c]">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-relaxed text-[#d8d3c9]">{q.t}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-[#8a857c]">
                <LevelChip level={q.level} small />
                <span>
                  {q.marks} marks · {q.type}
                </span>
                <span>· {q.year}</span>
              </div>
            </div>
          </motion.li>
        ))}
      </ol>
      <p className="mt-4 text-sm text-[#a8a399]">
        {mode === "year"
          ? "Question one is a 10-mark clinical case. If you haven't read the chapter yet, this is where you close the PDF."
          : "Now question one takes two minutes, and every answer you write becomes a building block for the next one."}
      </p>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 2. The three rungs                                                  */
/* ------------------------------------------------------------------ */
const RUNGS = {
  basics: {
    asks: "Can you name it, define it and sort it?",
    verbs: ["Define", "Classify", "Enumerate", "List"],
    example: "Classify anticoagulants.",
    miller: "Knows",
    why: "These are the bricks. Short, often repeated, and the fastest marks in the paper.",
  },
  core: {
    asks: "Can you explain how it works and when it's used?",
    verbs: ["Mechanism", "Uses", "Adverse effects", "Why"],
    example: "Heparin: mechanism of action, uses and adverse effects.",
    miller: "Knows how",
    why: "Here facts start connecting into reasons. Most short notes live on this rung.",
  },
  advanced: {
    asks: "Can you use all of it on a patient?",
    verbs: ["Case", "Manage", "Discuss", "Rationale"],
    example: "A patient's platelets fall a week after starting heparin. What's happening and what will you do?",
    miller: "Towards “shows how”",
    why: "The long essays. They pull in basics and core knowledge at the same time — which is exactly why they come last.",
  },
};

export function LadderRungs() {
  const [sel, setSel] = useState("core");
  const r = RUNGS[sel];
  const l = LEVELS[sel];
  return (
    <Figure
      title="The ladder, rung by rung"
      subtitle="Tap a rung. The labels and hints are the ones students see in the app."
      source={
        <>
          The “Knows → Knows how → Shows how → Does” levels are from{" "}
          <Ext href="https://pubmed.ncbi.nlm.nih.gov/2400509/">Miller&apos;s pyramid (Academic Medicine, 1990)</Ext>, the classic framework for clinical
          competence. A written paper mostly tests the bottom two levels; the mapping above is my own simplification.
        </>
      }
    >
      <div className="grid gap-5 sm:grid-cols-[180px_1fr]">
        <div className="relative mx-auto flex min-h-[260px] w-[180px] flex-col-reverse justify-between gap-3 py-3" role="tablist" aria-label="Ladder rungs">
          <span className="absolute bottom-0 left-4 top-0 w-px bg-white/15" aria-hidden="true" />
          <span className="absolute bottom-0 right-4 top-0 w-px bg-white/15" aria-hidden="true" />
          {ORDER.map((k, i) => {
            const active = sel === k;
            return (
              <button
                key={k}
                role="tab"
                aria-selected={active}
                onClick={() => setSel(k)}
                className={`relative z-10 mx-1 flex items-center justify-between rounded-xl border px-3 py-3 text-left transition ${
                  active ? "border-white/30 bg-white/[0.07]" : "border-white/[0.08] bg-[#171717] hover:border-white/20"
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ background: LEVELS[k].color }} aria-hidden="true" />
                  <span className="text-sm font-medium text-white">{LEVELS[k].label}</span>
                </span>
                <span className="font-mono text-[10px] text-[#8a857c]">0{i + 1}</span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={sel}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
          role="tabpanel"
        >
          <div className="flex flex-wrap items-center gap-2">
            <LevelChip level={sel} />
            <span className="text-xs text-[#8a857c]">{l.hint}</span>
          </div>
          <p className="mt-3 text-lg font-medium text-white">{r.asks}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {r.verbs.map((v) => (
              <span key={v} className="rounded-md bg-white/[0.05] px-2 py-0.5 font-mono text-[11px] text-[#c4bfb5]">
                {v}
              </span>
            ))}
          </div>
          <p className="mt-4 text-sm leading-relaxed text-[#a8a399]">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#8a857c]">Sounds like · </span>
            {r.example}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-[#a8a399]">{r.why}</p>
          <p className="mt-3 border-t border-white/[0.06] pt-3 text-xs text-[#c4bfb5]">
            <span className="font-mono uppercase tracking-wider text-[#8a857c]">Miller&apos;s pyramid · </span>
            {r.miller}
          </p>
        </motion.div>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Working-memory toy: why the case question feels impossible       */
/* ------------------------------------------------------------------ */
const PIECES = [
  "Warfarin blocks vitamin K–dependent clotting factors",
  "What INR measures, and the usual target range",
  "How a GI bleed shows up: black stools, falling BP",
  "The antidotes: vitamin K, prothrombin complex, plasma",
  "Which drugs and foods push INR up",
];
const CAPACITY = 4;

export function LoadMeter() {
  const [known, setKnown] = useState(() => PIECES.map(() => false));
  const unknown = known.filter((k) => !k).length;
  const used = 1 + unknown; // the patient's details always take a slot
  const over = used > CAPACITY;

  return (
    <Figure
      title="Try it: why the case question feels impossible"
      subtitle="To answer the warfarin case, your head has to juggle the patient plus these five things at once. Tick the ones you already know cold."
      source={
        <>
          A cartoon of cognitive load theory, not a measurement. Working memory holds roughly four chunks at a time (
          <Ext href="https://pubmed.ncbi.nlm.nih.gov/11515286/">Cowan, 2001</Ext>); knowledge that&apos;s already well learned gets “chunked” and stops costing
          slots. For medicine specifically, see{" "}
          <Ext href="https://pubmed.ncbi.nlm.nih.gov/24593808/">AMEE Guide No. 86 on cognitive load theory</Ext>.
        </>
      }
    >
      <ul className="space-y-2">
        {PIECES.map((p, i) => (
          <li key={p}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 transition hover:border-white/15">
              <input
                type="checkbox"
                checked={known[i]}
                onChange={() => setKnown((k) => k.map((v, j) => (j === i ? !v : v)))}
                className="mt-1 h-4 w-4 shrink-0 accent-[#bfa273]"
              />
              <span className={`text-sm leading-relaxed ${known[i] ? "text-[#8a857c] line-through decoration-white/20" : "text-[#c4bfb5]"}`}>{p}</span>
            </label>
          </li>
        ))}
      </ul>

      <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#8a857c]">Working memory</p>
          <p className="font-mono text-sm tabular-nums text-[#c4bfb5]">
            {used} / {CAPACITY} slots
          </p>
        </div>
        <div className="mt-3 flex gap-1.5" aria-hidden="true">
          {Array.from({ length: 6 }).map((_, i) => {
            const filled = i < used;
            const overflow = i >= CAPACITY;
            return (
              <motion.span
                key={i}
                className={`h-8 flex-1 rounded-[4px] ${overflow ? "border border-dashed border-white/20" : ""}`}
                animate={{
                  backgroundColor: filled ? (overflow ? "#d95926" : "#bfa273") : "rgba(255,255,255,0.05)",
                  opacity: overflow && !filled ? 0.4 : 1,
                }}
                transition={{ duration: 0.3, ease: EASE }}
              />
            );
          })}
        </div>
        <p className="mt-1.5 text-[11px] text-[#8a857c]">Four slots fit. Anything past them (orange) falls out.</p>
        <p className="mt-3 text-lg font-medium text-white">{over ? "✗ Overloaded" : "✓ Room to think"}</p>
        <p className="text-sm text-[#a8a399]">
          {over
            ? "Too many loose pieces at once. You re-read the question, forget the first half, and decide you're bad at pharmacology. You're not — your basics just aren't automatic yet."
            : "The basics are doing their job in the background, so your attention is free for the actual patient. That's what the ladder is for."}
        </p>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Anatomy of a question card                                       */
/* ------------------------------------------------------------------ */
const CARD_NOTES = [
  ["Rung", "Every question carries its level, so you always know which rung you're on."],
  ["Marks & type", "Short answer, short note, essay or MCQ — and how many marks it was worth."],
  ["History", "How many times it has been asked, total marks across papers, and the years. Repeats are where the easy marks hide."],
  ["Topic", "Tap it to see every question ever asked on that topic, side by side."],
  ["Read in Study", "Jumps to the exact chapter. If it isn't written yet, the card says “Not in Study yet” instead of pretending."],
  ["Explain with Tutor", "Try the answer first, then compare with a model answer and its marking scheme."],
];

export function CardAnatomy() {
  const [hi, setHi] = useState(null);
  const ring = (n) => (hi === n ? "ring-2 ring-[#bfa273]/70 rounded-md" : "");
  const Badge = ({ n }) => (
    <span className="ml-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#bfa273] font-mono text-[9px] font-bold text-black">{n}</span>
  );
  return (
    <Figure
      title="What one past question looks like"
      subtitle="A mock-up of a question card. Hover or tap a note to find it on the card."
      source="Recreated for this post; the question text and numbers are illustrative."
    >
      <div className="rounded-2xl border border-white/10 bg-[#1d1d1d] p-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#c4bfb5]">
          <span className={`inline-flex items-center p-0.5 ${ring(1)}`}>
            <LevelChip level="core" small />
            <Badge n={1} />
          </span>
          <span className={`inline-flex items-center p-0.5 ${ring(2)}`}>
            5 marks · Short note
            <Badge n={2} />
          </span>
          <span className="ml-auto flex h-7 w-7 items-center justify-center rounded-full border-2 border-white/20" aria-label="Mark as practised" />
        </div>
        <p className={`mt-2 inline-flex flex-wrap items-center gap-1 p-0.5 text-[11px] text-[#8a857c] ${ring(3)}`}>
          Asked 4 times · 20 marks in all · 2019–2024
          <Badge n={3} />
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-white">Heparin: mechanism of action, uses and adverse effects.</p>
        <p className={`mt-3 inline-flex items-center p-0.5 text-xs text-[#d1c0a3] underline decoration-white/20 underline-offset-2 ${ring(4)}`}>
          Anticoagulants
          <Badge n={4} />
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <span className={`inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/10 px-3 text-sm text-white ${ring(5)}`}>
            <BookOpen className="h-4 w-4" /> Read in Study
            <Badge n={5} />
          </span>
          <span className={`inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#bfa273]/15 px-3 text-sm text-[#e8dcc6] ${ring(6)}`}>
            <MessageCircle className="h-4 w-4" /> Explain with Tutor
            <Badge n={6} />
          </span>
        </div>
      </div>

      <ol className="mt-5 grid gap-2 sm:grid-cols-2">
        {CARD_NOTES.map(([t, d], i) => (
          <li
            key={t}
            onMouseEnter={() => setHi(i + 1)}
            onMouseLeave={() => setHi(null)}
            onClick={() => setHi((h) => (h === i + 1 ? null : i + 1))}
            className={`cursor-pointer rounded-xl border p-3 transition ${
              hi === i + 1 ? "border-[#bfa273]/50 bg-[#bfa273]/[0.06]" : "border-white/[0.06] bg-white/[0.02] hover:border-white/15"
            }`}
          >
            <p className="text-sm font-medium text-white">
              <span className="mr-2 font-mono text-xs text-[#bfa273]">0{i + 1}</span>
              {t}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#a8a399]">{d}</p>
          </li>
        ))}
      </ol>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Quick-study roadmap: the marks curve (illustrative)              */
/* ------------------------------------------------------------------ */
const N_TOPICS = 40;
// Made-up subject: marks per topic fall off roughly like 1/rank (a common long-tail shape).
const WEIGHTS = Array.from({ length: N_TOPICS }, (_, i) => 1 / (i + 1));
const TOTAL = WEIGHTS.reduce((a, b) => a + b, 0);
const TIERS = [
  { k: "Must do", end: 8, c: "#bfa273" },
  { k: "Should do", end: 20, c: "#9c8560" },
  { k: "Extra", end: 40, c: "#6e6452" },
];
const tierOf = (i) => TIERS.find((t) => i < t.end);

export function MarksCurve() {
  const [n, setN] = useState(8);
  const covered = WEIGHTS.slice(0, n).reduce((a, b) => a + b, 0) / TOTAL;
  const maxW = WEIGHTS[0];
  const [hover, setHover] = useState(null);

  return (
    <Figure
      title="Why “Must do” comes first"
      subtitle="A made-up subject with 40 topics, sorted by marks. Drag to choose how many topics you revise."
      source="Illustrative only: the long-tail shape is invented to show the idea. In the app, the roadmap is worked out from the real papers for each subject, and tells you how many topics carry how much of the marks."
    >
      <div className="relative flex h-36 items-end gap-[2px]" onMouseLeave={() => setHover(null)}>
        {WEIGHTS.map((w, i) => {
          const t = tierOf(i);
          const inPlan = i < n;
          return (
            <div
              key={i}
              className="relative flex h-full flex-1 items-end"
              onMouseEnter={() => setHover(i)}
              aria-label={`Topic ${i + 1}: ${((w / TOTAL) * 100).toFixed(1)}% of marks, ${t.k}`}
            >
              <motion.div
                className="w-full rounded-t-[4px]"
                style={{ background: t.c }}
                animate={{ height: `${Math.max(3, (w / maxW) * 100)}%`, opacity: inPlan ? 1 : 0.35 }}
                transition={{ duration: 0.3, ease: EASE }}
              />
            </div>
          );
        })}
      </div>
      <div className="mt-2 h-5 text-xs text-[#a8a399]">
        {hover !== null
          ? `Topic ${hover + 1} · ${((WEIGHTS[hover] / TOTAL) * 100).toFixed(1)}% of marks · ${tierOf(hover).k}`
          : "Hover a bar for details."}
      </div>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#c4bfb5]">
        {TIERS.map((t) => (
          <li key={t.k} className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: t.c }} /> {t.k}
          </li>
        ))}
      </ul>

      <label className="mt-5 block">
        <span className="flex justify-between text-sm">
          <span className="text-[#c4bfb5]">Topics revised</span>
          <span className="font-mono tabular-nums text-white">
            {n} / {N_TOPICS}
          </span>
        </span>
        <input type="range" min={0} max={N_TOPICS} value={n} onChange={(e) => setN(Number(e.target.value))} className="mt-2 w-full accent-[#bfa273]" />
      </label>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
          <p className="text-2xl font-medium tabular-nums text-white sm:text-3xl">{Math.round(covered * 100)}%</p>
          <p className="mt-1 text-sm text-[#a8a399]">of the marks in this made-up subject</p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
          <p className="text-2xl font-medium tabular-nums text-white sm:text-3xl">{Math.round((n / N_TOPICS) * 100)}%</p>
          <p className="mt-1 text-sm text-[#a8a399]">of the topics</p>
        </div>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Self-check: where should you start?                              */
/* ------------------------------------------------------------------ */
const CHECK = [
  { level: "basics", q: "Could you classify anticoagulants, without looking?" },
  { level: "core", q: "Could you explain how heparin works, when it's used and its main side effects?" },
  { level: "advanced", q: "Could you manage a patient whose platelets fall on heparin — and say why?" },
];

function startAdvice(ans) {
  if (ans.some((a) => a === null)) return null;
  const firstNo = ans.findIndex((a) => a === false);
  if (firstNo === -1)
    return ["You're at the top.", "Switch the sort to “Most repeated” or “Highest marks”, then say your answers out loud in a viva. Climbing is done; now it's speed."];
  const skipped = ans.slice(firstNo + 1).some(Boolean);
  const rung = LEVELS[ORDER[firstNo]].label;
  if (skipped)
    return [
      `Start at ${rung}.`,
      `You said yes to a higher rung but not to ${rung}. That usually means the higher answer has holes in it. Patch this rung first — it'll be quick — and the one above gets easier.`,
    ];
  return [`Start at ${rung}.`, `Everything below ${rung} is solid. Sort by “Basics → advanced”, skip what you know, and start writing from here.`];
}

export function LadderCheck() {
  const [ans, setAns] = useState([null, null, null]);
  const advice = startAdvice(ans);
  const set = (i, v) => setAns((a) => a.map((x, j) => (j === i ? v : x)));
  return (
    <Figure
      title="Where should you start? A 20-second check"
      subtitle="One topic, three rungs. Be honest — nobody's watching."
      badge={
        <button
          onClick={() => setAns([null, null, null])}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#c4bfb5] hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      }
      source="My own quick check, using heparin as the example topic. It works for any topic: ask yourself one question per rung."
    >
      <ul className="space-y-2">
        {CHECK.map((c, i) => (
          <li key={c.level} className="flex flex-col gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 sm:flex-row sm:items-center">
            <div className="flex min-w-0 flex-1 items-start gap-3">
              <LevelChip level={c.level} small />
              <span className="text-sm leading-relaxed text-[#c4bfb5]">{c.q}</span>
            </div>
            <div className="flex shrink-0 gap-2">
              {[
                [true, "I could write it"],
                [false, "Not yet"],
              ].map(([v, label]) => (
                <button
                  key={label}
                  onClick={() => set(i, v)}
                  aria-pressed={ans[i] === v}
                  className={`rounded-full border px-3 py-1.5 text-xs transition ${
                    ans[i] === v ? "border-[#bfa273]/60 bg-[#bfa273]/10 text-white" : "border-white/10 text-[#c4bfb5] hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-5 min-h-[92px] rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
        {advice ? (
          <motion.div key={advice[0] + advice[1]} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }}>
            <p className="text-lg font-medium text-white">{advice[0]}</p>
            <p className="mt-1 text-sm text-[#a8a399]">{advice[1]}</p>
          </motion.div>
        ) : (
          <p className="text-sm text-[#8a857c]">Answer all three to see where to begin.</p>
        )}
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* Pull quote                                                          */
/* ------------------------------------------------------------------ */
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
