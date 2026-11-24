"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Copy, Table2 } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];

/* Categorical slots validated for the dark chart surface (#171717):
   blue/orange pair — worst CVD ΔE 26.8 · normal-vision ΔE 31.8;
   blue/aqua pair — worst normal-vision ΔE 20.9 · all ≥ 3:1 contrast. */
const BLUE = "#3987e5";
const ORANGE = "#d95926";
const AQUA = "#199e70";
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

const Pill = ({ children, strong }) => (
  <span
    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider ring-1 ${
      strong ? "bg-[#bfa273]/10 text-[#d1c0a3] ring-[#bfa273]/30" : "bg-white/[0.06] text-[#c4bfb5] ring-white/10"
    }`}
  >
    {children}
  </span>
);

function TableToggle({ on, set }) {
  return (
    <button
      onClick={() => set((t) => !t)}
      className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#c4bfb5] hover:text-white"
      aria-pressed={on}
    >
      <Table2 className="h-3.5 w-3.5" /> {on ? "Chart" : "Table"}
    </button>
  );
}

/* ------------------------------------------------------------------ */
/* 0. TL;DR                                                            */
/* ------------------------------------------------------------------ */
const TLDR_LINES = [
  "In one month, Microsoft published an AI that out-diagnosed generalist doctors in a study, and Google, OpenAI and Apple all launched or tested health AI.",
  "But follow the money: health systems are mostly paying AI to write notes, code bills and fight insurance forms. Two-thirds run autonomous agents in billing; 4% do in clinical work.",
  "That's not a failure. It's how you ship AI where mistakes hurt: start where errors are cheap to undo. India's story is different — less paperwork, fewer doctors where they're needed.",
];

export function TLDR() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    const text = `TL;DR — AI can out-diagnose doctors in a study. Hospitals are buying it for paperwork.\n\n${TLDR_LINES.map((l) => `• ${l}`).join("\n")}\n\nFull breakdown: mahekcode.in/blog/health-ai-back-office`;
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
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#d1c0a3]">TL;DR · for the group chat</p>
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
/* 1. The month, in eight moves                                        */
/* ------------------------------------------------------------------ */
const MONTH = [
  { d: "22 Oct", k: "Research", t: "Microsoft's diagnosis AI lands in Science", x: "Its orchestrator got 83.2% of hard NEJM case records right in a simulation, against 36.1% for generalist doctors with reference books." },
  { d: "29 Oct", k: "Rules", t: "The AMA says who pays when clinical AI harms someone", x: "Developers, hospitals and doctors each answer for the part they can actually control." },
  { d: "2 Nov", k: "India", t: "India works on its health-AI roadmap", x: "The National Health Authority's committee meets to finalise the plan for SAHI, India's strategy for AI in healthcare." },
  { d: "10 Nov", k: "Back office", t: "Google launches Gemini for healthcare", x: "A US preview of agents that prep charts, pull patient histories and assemble prior-authorisation and appeal paperwork." },
  { d: "15 Nov", k: "Consumer", t: "Apple starts a health-AI study with OpenEvidence", x: "Up to 200,000 people in the US will ask health questions and rate the answers. Apple says it's not for diagnosis." },
  { d: "15 Nov", k: "India", t: "India's health accounts land", x: "Families still pay 42.7% of India's health spending out of their own pockets (2023-24 estimates)." },
  { d: "16 Nov", k: "Back office", t: "OpenAI brings computer-use agents to healthcare", x: "AI that clicks through health records and insurer portals like a person. CVS Health, Cigna and Abridge are building with it." },
  { d: "16 Nov", k: "Money", t: "Health AI spending hits $3.7 billion", x: "Menlo Ventures' yearly report: 2.5× last year. AI that writes clinical notes is still the single biggest line item." },
];

export function MonthTimeline() {
  return (
    <Figure
      title="One month, eight moves"
      subtitle="From a research paper to insurance forms, in about four weeks"
      source={
        <>
          Sources:{" "}
          <Ext href="https://www.microsoft.com/en-us/research/publication/sequential-diagnosis-with-language-models/">Microsoft Research</Ext>,{" "}
          <Ext href="https://www.ama-assn.org/press-center/ama-press-releases/ama-advances-framework-clinical-ai-liability">AMA</Ext>,{" "}
          <Ext href="https://ehealth.eletsonline.com/2026/11/sahi-ai-healthcare-roadmap/">Elets eHealth</Ext>,{" "}
          <Ext href="https://www.googlecloudpresscorner.com/2026-11-10-Google-Cloud-Launches-Gemini-for-Healthcare">Google Cloud</Ext>,{" "}
          <Ext href="https://www.apple.com/newsroom/2026/11/apple-launches-research-study-to-explore-the-use-of-ai-for-health/">Apple</Ext>,{" "}
          <Ext href="https://theprint.in/india/indias-health-spending-triples-to-rs-4-14l-cr-out-of-pocket-spending-drops-to-42-7-nha/3099390/">ThePrint (PTI)</Ext>,{" "}
          <Ext href="https://fiercehealthcare.com/ai-and-machine-learning/hlth26-cvs-health-cigna-and-ambience-collaborating-openai-test-computer-use">Fierce Healthcare</Ext> and{" "}
          <Ext href="https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/">Menlo Ventures</Ext>.
        </>
      }
    >
      <ol className="relative space-y-5 border-l border-white/10 pl-6">
        {MONTH.map((w, i) => (
          <motion.li
            key={w.t}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.05, ease: EASE }}
            className="relative"
          >
            <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border border-[#bfa273] bg-[#171717]" aria-hidden="true" />
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#8a857c]">{w.d}</span>
              <Pill strong={w.k === "Back office" || w.k === "Money"}>{w.k}</Pill>
            </div>
            <p className="mt-1 font-medium text-white">{w.t}</p>
            <p className="mt-1 text-sm leading-relaxed text-[#a8a399]">{w.x}</p>
          </motion.li>
        ))}
      </ol>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 2. The headline number, with its fine print                         */
/* ------------------------------------------------------------------ */
const DX = {
  nejm: {
    label: "Hard NEJM cases",
    note: "304 case records for the AI; doctors were tested on 56 of them.",
    rows: [
      { k: "Doctors, no references", v: 22.3, who: "doc" },
      { k: "Doctors, with references", v: 36.1, who: "doc" },
      { k: "GPT-5 on its own", v: 78.9, who: "ai" },
      { k: "Microsoft's orchestrator (GPT-5)", v: 83.2, who: "ai" },
    ],
  },
  ed: {
    label: "Emergency cases",
    note: "325 emergency-department encounters from the MIMIC-IV-ED dataset.",
    rows: [
      { k: "Doctors", v: 46.8, who: "doc" },
      { k: "Microsoft's orchestrator (GPT-5)", v: 80.3, who: "ai" },
    ],
  },
};
const WHO = { doc: { label: "Generalist doctors", c: BLUE }, ai: { label: "AI", c: ORANGE } };

const FINE_PRINT = [
  "Generalist doctors, compared one by one. Not specialists, and not the team that would really handle a case this hard.",
  "A text simulation. No imaging, no real patient, no follow-up over weeks.",
  "Journal case records skew towards rare, tricky diagnoses.",
  "It scores the diagnosis, not whether the treatment would have been safe.",
  "Every author works at Microsoft. The benchmark code is open; the NEJM cases need a licence.",
];

export function DiagnosisChart() {
  const [set, setSet] = useState("nejm");
  const [table, setTable] = useState(false);
  const [hover, setHover] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const d = DX[set];

  return (
    <Figure
      title="The headline: share of cases diagnosed correctly"
      subtitle={d.note}
      badge={<TableToggle on={table} set={setTable} />}
      source={
        <>
          Nori et al., “Sequential diagnosis with language models”, <Ext href="https://doi.org/10.1126/science.aeh7930">Science (22 Oct 2026)</Ext>; figures as reported
          by <Ext href="https://techcrunch.com/?p=3180761">TechCrunch</Ext> and{" "}
          <Ext href="https://www.unite.ai/microsoft-diagnostic-ai-outperforms-generalist-physicians-in-science-study/">Unite.AI</Ext>. “With references” means doctors could use
          textbooks and the internet.
        </>
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1" role="tablist" aria-label="Case set">
          {Object.entries(DX).map(([k, v]) => (
            <button
              key={k}
              role="tab"
              aria-selected={set === k}
              onClick={() => setSet(k)}
              className={`rounded-full px-3.5 py-1.5 text-xs transition sm:text-sm ${
                set === k ? "bg-[#bfa273]/15 text-white ring-1 ring-[#bfa273]/50" : "text-[#a8a399] hover:text-white"
              }`}
            >
              {v.label}
            </button>
          ))}
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#c4bfb5]">
          {Object.values(WHO).map((w) => (
            <li key={w.label} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: w.c }} /> {w.label}
            </li>
          ))}
        </ul>
      </div>

      {table ? (
        <table className="mt-5 w-full text-left text-sm">
          <thead className="text-[#8a857c]">
            <tr className="border-b border-white/10">
              <th className="py-2 font-medium">Who</th>
              <th className="py-2 text-right font-medium">Correct</th>
            </tr>
          </thead>
          <tbody className="text-white">
            {d.rows.map((r) => (
              <tr key={r.k} className="border-b border-white/[0.06]">
                <td className="py-2.5">{r.k}</td>
                <td className="py-2.5 text-right tabular-nums">{r.v}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div ref={ref} className="mt-5 space-y-3" onMouseLeave={() => setHover(null)}>
          {d.rows.map((r, i) => (
            <div key={set + r.k} onMouseEnter={() => setHover(r.k)}>
              <div className="mb-1.5 flex justify-between gap-3 text-sm">
                <span className="text-[#c4bfb5]">{r.k}</span>
                <span className="font-mono tabular-nums text-white">{r.v}%</span>
              </div>
              <div className="relative h-3 rounded-[4px] bg-white/[0.04]">
                <motion.div
                  className="absolute left-0 top-0 h-full rounded-[4px]"
                  style={{ background: WHO[r.who].c, opacity: hover && hover !== r.k ? 0.45 : 1 }}
                  initial={{ width: 0 }}
                  animate={{ width: inView ? `${r.v}%` : 0 }}
                  transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
                />
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
        <p className="font-mono text-[11px] uppercase tracking-widest text-[#8a857c]">The fine print (from the paper itself)</p>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#a8a399]">
          {FINE_PRINT.map((f) => (
            <li key={f} className="flex gap-2">
              <span className="text-[#bfa273]">—</span>
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Follow the money: spend by use case                              */
/* ------------------------------------------------------------------ */
const SPEND = [
  { k: "Ambient scribes (writing notes)", v: 950, g: 1.6, kind: "paper" },
  { k: "Coding & billing", v: 600, g: 1.3, kind: "paper" },
  { k: "Clinical copilots", v: 550, g: 5.5, kind: "care" },
  { k: "Patient engagement & front office", v: 450, g: 4.5, kind: "care" },
];
const KIND = { paper: { label: "Paperwork", c: BLUE }, care: { label: "Closer to the patient", c: AQUA } };

export function SpendChart() {
  const [metric, setMetric] = useState("v");
  const [table, setTable] = useState(false);
  const [hover, setHover] = useState(null);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const max = metric === "v" ? 1000 : 6;
  const fmt = (r) => (metric === "v" ? `$${r.v}M` : `${r.g}×`);

  return (
    <Figure
      title="Where health AI money actually went in 2026"
      subtitle={metric === "v" ? "Spending by use case, in millions of US dollars" : "Growth compared with 2025"}
      badge={<TableToggle on={table} set={setTable} />}
      source={
        <>
          <Ext href="https://menlovc.com/perspective/2026-the-state-of-ai-in-healthcare/">Menlo Ventures, “2026: The State of AI in Healthcare” (16 Nov 2026)</Ext>. Menlo is a
          venture investor, so treat these as market estimates. Drug discovery ($600–700M, growing about 23–29× by the report&apos;s own figures) is left out to keep
          this about hospitals and clinics. The “paperwork” grouping is mine.
        </>
      }
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1" role="tablist" aria-label="Metric">
          {[
            ["v", "2026 spend"],
            ["g", "Growth"],
          ].map(([k, label]) => (
            <button
              key={k}
              role="tab"
              aria-selected={metric === k}
              onClick={() => setMetric(k)}
              className={`rounded-full px-3.5 py-1.5 text-xs transition sm:text-sm ${
                metric === k ? "bg-[#bfa273]/15 text-white ring-1 ring-[#bfa273]/50" : "text-[#a8a399] hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#c4bfb5]">
          {Object.values(KIND).map((w) => (
            <li key={w.label} className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: w.c }} /> {w.label}
            </li>
          ))}
        </ul>
      </div>

      {table ? (
        <table className="mt-5 w-full text-left text-sm">
          <thead className="text-[#8a857c]">
            <tr className="border-b border-white/10">
              <th className="py-2 font-medium">Use case</th>
              <th className="py-2 text-right font-medium">2026 spend</th>
              <th className="py-2 text-right font-medium">Growth</th>
            </tr>
          </thead>
          <tbody className="text-white">
            {SPEND.map((r) => (
              <tr key={r.k} className="border-b border-white/[0.06]">
                <td className="py-2.5">{r.k}</td>
                <td className="py-2.5 text-right tabular-nums">${r.v}M</td>
                <td className="py-2.5 text-right tabular-nums">{r.g}×</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div ref={ref} className="mt-5 space-y-3" onMouseLeave={() => setHover(null)}>
          {SPEND.map((r, i) => {
            const val = metric === "v" ? r.v : r.g;
            return (
              <div key={r.k} onMouseEnter={() => setHover(r.k)}>
                <div className="mb-1.5 flex justify-between gap-3 text-sm">
                  <span className="text-[#c4bfb5]">{r.k}</span>
                  <span className="font-mono tabular-nums text-white">{fmt(r)}</span>
                </div>
                <div className="relative h-3 rounded-[4px] bg-white/[0.04]">
                  <motion.div
                    className="absolute left-0 top-0 h-full rounded-[4px]"
                    style={{ background: KIND[r.kind].c, opacity: hover && hover !== r.k ? 0.45 : 1 }}
                    animate={{ width: inView ? `${(val / max) * 100}%` : 0 }}
                    transition={{ duration: 0.7, delay: i * 0.06, ease: EASE }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
      <p className="mt-5 text-sm text-[#a8a399]">
        {metric === "v"
          ? "Of these four, the two biggest are notes and bills — together more than the two tools closer to the patient."
          : "But look at growth: the care-side tools are growing three to four times faster. The line is moving."}
      </p>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 4. The autonomy gap                                                 */
/* ------------------------------------------------------------------ */
const AUTONOMY = [
  { k: "Hospital billing (revenue cycle)", v: 67, roi: "4.0×" },
  { k: "Insurer member services", v: 62, roi: "3.2×" },
  { k: "Clinical work", v: 4, roi: "2.9×" },
];

export function AutonomyGap() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <Figure
      title="Where AI is allowed to act on its own"
      subtitle="Share of surveyed organisations running semi- or fully autonomous AI agents, by area"
      source={
        <>
          <Ext href="https://www.bvp.com/atlas/the-2026-healthcare-ai-roi-scorecard">Bessemer Venture Partners, “The 2026 Healthcare AI ROI Scorecard” (30 Sep 2026)</Ext>, a
          survey of 226 healthcare executives. ROI is self-reported return on spend. “Clinical work” here means provider clinical use cases.
        </>
      }
    >
      <div ref={ref} className="space-y-4">
        {AUTONOMY.map((a, i) => (
          <div key={a.k}>
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2 text-sm">
              <span className="text-[#c4bfb5]">{a.k}</span>
              <span className="flex items-baseline gap-3">
                <span className="font-mono text-[11px] text-[#8a857c]">ROI {a.roi}</span>
                <span className="font-mono text-lg tabular-nums text-white">{a.v}%</span>
              </span>
            </div>
            <div className="relative h-4 rounded-[4px] bg-white/[0.04]">
              <motion.div
                className="absolute left-0 top-0 h-full rounded-[4px]"
                style={{ background: GOLD }}
                initial={{ width: 0 }}
                animate={{ width: inView ? `${a.v}%` : 0 }}
                transition={{ duration: 0.9, delay: i * 0.1, ease: EASE }}
              />
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-sm text-[#a8a399]">
        Two out of three let AI run parts of billing by itself. In clinical work, it&apos;s one in twenty-five.
      </p>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Interactive: the blast-radius map                                */
/* ------------------------------------------------------------------ */
// x: how easy it is to undo a mistake (0 hard → 100 easy)
// y: how easy it is to measure the win (0 hard → 100 easy)
const TASKS = [
  { k: "Coding & billing", x: 86, y: 90, why: "A wrong code gets rejected and resubmitted. And the win is counted in rupees or dollars, every week." },
  { k: "Prior authorisation", x: 70, y: 79, why: "Forms to insurers. A mistake costs time, not a life, and approval rates are easy to track. Both Google and OpenAI showed this off in November." },
  { k: "Referrals & documents", x: 85, y: 60, why: "Moving paperwork between systems. CVS reportedly cleared a months-long document backlog over a weekend with an agent." },
  { k: "Writing clinical notes", x: 57, y: 66, why: "The scribe drafts, the doctor reads and signs. Time saved is measurable. A wrong note is fixable, if someone actually reads it." },
  { k: "Inbox replies to patients", x: 58, y: 47, why: "Drafted, not sent. Safe as long as a clinician approves — OpenAI found its agent sometimes acted without proper sign-off." },
  { k: "Triage", x: 34, y: 38, why: "Deciding who gets seen first. Getting it wrong can delay care, and good triage is hard to score." },
  { k: "Diagnosis", x: 22, y: 28, why: "A missed diagnosis may not show up for weeks. Proving the AI helped needs real trials, not benchmarks." },
  { k: "Treatment decisions", x: 14, y: 18, why: "Hardest to undo, hardest to measure, and the clearest liability. Last to be automated, for good reason." },
];

export function BlastRadius() {
  const [sel, setSel] = useState(1);
  const t = TASKS[sel];
  return (
    <Figure
      title="Try it: why paperwork goes first"
      subtitle="Each task placed by how easy a mistake is to undo, and how easy the win is to measure. Tap a dot."
      source="My own map, as an engineer thinking about blast radius. Positions are judgement calls, not measured data."
    >
      <div className="relative mx-auto aspect-square w-full max-w-[460px] rounded-2xl border border-white/[0.08] bg-white/[0.02]">
        {/* quadrant tint for the "ship first" corner */}
        <div className="absolute right-0 top-0 h-1/2 w-1/2 rounded-tr-2xl bg-[#bfa273]/[0.06]" aria-hidden="true" />
        <div className="absolute left-1/2 top-0 h-full w-px bg-white/10" aria-hidden="true" />
        <div className="absolute left-0 top-1/2 h-px w-full bg-white/10" aria-hidden="true" />
        <span className="absolute left-[calc(50%+10px)] top-3 font-mono text-[10px] uppercase tracking-wider text-[#d1c0a3]">Ship first</span>
        <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-wider text-[#8a857c]">Needs trials</span>

        {TASKS.map((task, i) => {
          const active = i === sel;
          return (
            <button
              key={task.k}
              onClick={() => setSel(i)}
              aria-pressed={active}
              aria-label={task.k}
              className="group absolute -translate-x-1/2 translate-y-1/2 p-2"
              style={{ left: `${task.x}%`, bottom: `${task.y}%` }}
            >
              <span
                className={`block h-3 w-3 rounded-full ring-2 ring-[#171717] transition ${active ? "scale-125" : "group-hover:scale-110"}`}
                style={{ background: active ? GOLD : "#c4bfb5" }}
              />
              <span
                className={`pointer-events-none absolute left-1/2 top-full mt-0.5 hidden -translate-x-1/2 whitespace-nowrap text-[10px] sm:block ${
                  active ? "text-white" : "text-[#8a857c]"
                }`}
              >
                {task.k}
              </span>
            </button>
          );
        })}
      </div>
      <div className="mx-auto mt-2 flex max-w-[460px] justify-between font-mono text-[10px] uppercase tracking-wider text-[#8a857c]">
        <span>← Hard to undo</span>
        <span>Easy to undo →</span>
      </div>
      <p className="mx-auto max-w-[460px] text-center font-mono text-[10px] uppercase tracking-wider text-[#8a857c]">Up = easier to measure the win</p>

      <motion.div
        key={t.k}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="mt-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
      >
        <p className="font-medium text-white">{t.k}</p>
        <p className="mt-1 text-sm leading-relaxed text-[#a8a399]">{t.why}</p>
      </motion.div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 6. India in numbers                                                 */
/* ------------------------------------------------------------------ */
const INDIA = [
  ["42.7%", "of India's health spending paid by families out of pocket, 2023-24", "National Health Accounts, released 15 Nov 2026", "https://theprint.in/india/indias-health-spending-triples-to-rs-4-14l-cr-out-of-pocket-spending-drops-to-42-7-nha/3099390/"],
  ["1,36,939", "MBBS seats notified for 2026-27, up from 1,27,028", "NMC, via Business Standard", "https://www.business-standard.com/india-news/nmc-mbbs-seats-india-doctor-shortage-medical-education-126071600861_1.html"],
  ["1 : 811", "doctor-population ratio — but only when AYUSH practitioners are counted, and doctors cluster in cities", "Government figure, via Business Standard", "https://www.business-standard.com/india-news/nmc-mbbs-seats-india-doctor-shortage-medical-education-126071600861_1.html"],
  ["32", "recommendations in SAHI, India's AI-in-health strategy, with BODH (built by IIT Kanpur and the NHA) to benchmark models", "Launched Feb 2026; roadmap being finalised", "https://ehealth.eletsonline.com/2026/11/sahi-ai-healthcare-roadmap/"],
];

export function IndiaStats() {
  return (
    <Figure title="India's version of the problem" subtitle="Less insurance paperwork. A bigger gap between doctors and the people who need them.">
      <div className="grid grid-cols-2 gap-3">
        {INDIA.map(([n, d, s, href], i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
            className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
          >
            <p className="text-2xl font-medium tabular-nums text-white sm:text-3xl">{n}</p>
            <p className="mt-1 flex-1 text-sm leading-snug text-[#c4bfb5]">{d}</p>
            <p className="mt-3 text-[11px] leading-snug text-[#8a857c]">
              <Ext href={href}>{s}</Ext>
            </p>
          </motion.div>
        ))}
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Interactive: pre-ship checklist for health AI                    */
/* ------------------------------------------------------------------ */
const CHECKS = [
  "A human reviews the output before it reaches a patient.",
  "If the AI gets it wrong, the mistake can be undone.",
  "Every action the AI takes is logged, along with who approved it.",
  "It has been tested on data from the people who will actually use it — their language, region and kind of hospital.",
  "You know who is responsible if it causes harm: you, the hospital or the doctor.",
  "The product says clearly what it is not for.",
];

function verdict(n) {
  if (n <= 2) return ["Not yet", "Start smaller. Pick a task where mistakes are cheap, keep a human in the loop, and log everything."];
  if (n <= 4) return ["Getting there", "Find the unticked box that would hurt most in a bad week, and fix that one first."];
  return ["Ready for a careful pilot", "That's a rare bar to clear. Now measure it on real users, and keep measuring after launch."];
}

export function ShipChecklist() {
  const [ticks, setTicks] = useState(() => CHECKS.map(() => false));
  const n = ticks.filter(Boolean).length;
  const [label, advice] = verdict(n);
  return (
    <Figure
      title="Building health AI? Check this before you ship"
      subtitle="Tick everything that's true for your product today."
      source="My own checklist, shaped by the AMA's liability principles, OpenAI's sign-off findings and India's push to benchmark models on Indian data."
    >
      <ul className="space-y-2">
        {CHECKS.map((q, i) => (
          <li key={q}>
            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3 transition hover:border-white/15">
              <input
                type="checkbox"
                checked={ticks[i]}
                onChange={() => setTicks((t) => t.map((v, j) => (j === i ? !v : v)))}
                className="mt-1 h-4 w-4 shrink-0 accent-[#bfa273]"
              />
              <span className="text-sm leading-relaxed text-[#c4bfb5]">{q}</span>
            </label>
          </li>
        ))}
      </ul>
      <div className="mt-5 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-lg font-medium text-white">{label}</p>
          <p className="font-mono text-sm tabular-nums text-[#c4bfb5]">
            {n} / {CHECKS.length}
          </p>
        </div>
        <div className="mt-3 flex gap-1" aria-hidden="true">
          {CHECKS.map((_, i) => (
            <span key={i} className="h-1.5 flex-1 rounded-full transition-colors" style={{ background: i < n ? GOLD : "rgba(255,255,255,0.08)" }} />
          ))}
        </div>
        <p className="mt-3 text-sm text-[#a8a399]">{advice}</p>
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 8. My bets                                                          */
/* ------------------------------------------------------------------ */
const BETS = [
  ["Prior authorisation becomes mostly AI-on-AI.", "Hospital agents filling forms, insurer agents reading them. Humans step in for the disputes.", 70],
  ["Scribes become a free feature, not a product.", "When the record systems bundle them in, standalone scribe startups have to become something bigger — or get bought.", 65],
  ["A real-world trial of AI diagnosis in a hospital reports by end of 2027.", "Benchmarks got the headlines this year. Next year needs patients, outcomes and an independent team.", 55],
  ["India's first big health-AI wins are in voice and language.", "Notes in Hindi, Tamil or Bengali, turned into records a doctor approves. That's paperwork too — just ours.", 70],
  ["“Not for diagnosis” stays on every consumer health AI label.", "Liability moves slower than models. The disclaimers aren't going anywhere.", 80],
];

export function Bets() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <div ref={ref} className="my-10 space-y-3">
      {BETS.map(([t, d, p], i) => (
        <motion.div
          key={t}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : 12 }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
          className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4"
        >
          <div className="flex gap-3">
            <span className="font-mono text-xs text-[#bfa273]">0{i + 1}</span>
            <div className="flex-1">
              <p className="font-medium text-white">{t}</p>
              <p className="mt-1 text-sm leading-relaxed text-[#a8a399]">{d}</p>
              <div className="mt-3 flex items-center gap-3">
                <div className="relative h-1.5 flex-1 rounded-full bg-white/[0.06]">
                  <motion.div
                    className="absolute left-0 top-0 h-full rounded-full bg-[#bfa273]"
                    initial={{ width: 0 }}
                    animate={{ width: inView ? `${p}%` : 0 }}
                    transition={{ duration: 1, delay: 0.3 + i * 0.08, ease: EASE }}
                  />
                </div>
                <span className="w-24 text-right font-mono text-[11px] text-[#8a857c]">{p}% sure</span>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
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
