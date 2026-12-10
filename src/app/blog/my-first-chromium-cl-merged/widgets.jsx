"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];
const GOLD = "#bfa273";
// Same palette as the other posts: blue/aqua/orange, checked for colour-blind contrast on #171717.
const ACTOR = {
  Me: { c: GOLD, label: "Me" },
  Reviewer: { c: "#3987e5", label: "Reviewers" },
  Robots: { c: "#199e70", label: "Test robots" },
  Roshan: { c: "#d95926", label: "Roshan" },
};

function Figure({ title, subtitle, children, source }) {
  return (
    <figure className="my-12 overflow-hidden rounded-3xl border border-white/[0.08] bg-[#171717] p-5 sm:p-7">
      <figcaption className="text-lg font-normal text-white">{title}</figcaption>
      {subtitle && <p className="mt-1 text-sm text-[#a8a399]">{subtitle}</p>}
      <div className="mt-6">{children}</div>
      {source && <div className="mt-5 border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-[#8a857c]">{source}</div>}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* 1. The guest list: how Chrome read the rule, before and after       */
/* ------------------------------------------------------------------ */
const READINGS = {
  before: {
    label: "Before the fix",
    read: "A website called com.citrix.agmacepa",
    match: false,
    note: "The dots made Chrome think it was looking at a website address, like www.google.com. So the rule was waiting for a website that never came, and the app's links never matched it.",
  },
  after: {
    label: "After the fix",
    read: "Any link of the type com.citrix.agmacepa",
    match: true,
    note: "When a rule ends in ://* or :*, Chrome now reads the part before the colon as the link type, dots and all. The app's links match.",
  },
};

export function GuestList() {
  const [k, setK] = useState("before");
  const r = READINGS[k];
  return (
    <Figure
      title="The rule an IT admin wrote, and how Chrome read it"
      subtitle="Tap before and after."
      source="The app name is the real example from the bug report. Typing an address into Chrome's address bar works the same as before. Only these allow and block rules changed."
    >
      <div className="inline-flex rounded-full border border-white/10 bg-white/[0.02] p-1" role="tablist" aria-label="Before or after">
        {Object.entries(READINGS).map(([key, v]) => (
          <button
            key={key}
            role="tab"
            aria-selected={k === key}
            onClick={() => setK(key)}
            className={`rounded-full px-3.5 py-1.5 text-xs transition sm:text-sm ${
              k === key ? "bg-[#bfa273]/15 text-white ring-1 ring-[#bfa273]/50" : "text-[#a8a399] hover:text-white"
            }`}
          >
            {v.label}
          </button>
        ))}
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-4">
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#8a857c]">The rule</p>
          <p className="mt-2 break-all font-mono text-sm text-white">com.citrix.agmacepa://*</p>
          <p className="mt-1 text-xs text-[#a8a399]">“Allow this app&apos;s links”</p>
        </div>
        <motion.div
          key={k + "-read"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE }}
          className="rounded-2xl border border-white/10 bg-white/[0.02] p-4"
        >
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#8a857c]">Chrome read it as</p>
          <p className="mt-2 text-sm text-white">{r.read}</p>
        </motion.div>
        <motion.div
          key={k + "-match"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.08, ease: EASE }}
          className={`rounded-2xl border p-4 ${r.match ? "border-[#bfa273]/50 bg-[#bfa273]/[0.08]" : "border-white/10 bg-white/[0.02]"}`}
        >
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#8a857c]">An app link arrives</p>
          <p className="mt-2 break-all font-mono text-sm text-white">com.citrix.agmacepa://open</p>
          <p className={`mt-2 flex items-center gap-1.5 text-sm ${r.match ? "text-[#e5d3ae]" : "text-[#a8a399]"}`}>
            {r.match ? <Check className="h-4 w-4" aria-hidden="true" /> : <X className="h-4 w-4" aria-hidden="true" />}
            {r.match ? "Matches the rule" : "Doesn't match"}
          </p>
        </motion.div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-[#a8a399]">{r.note}</p>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Five days, from first upload to merged                           */
/* ------------------------------------------------------------------ */
const STEPS = [
  { d: "Dec 3", who: "Roshan", t: "The bug gets assigned to me", x: "A small, open bug from 2022. Roshan helped me get it assigned so I could start." },
  { d: "Dec 3", who: "Me", t: "Version 1 goes up", x: "My first fix, uploaded the same morning." },
  { d: "Dec 3", who: "Robots", t: "First test run passes", x: "Roshan started it. People who aren't committers can't start these runs themselves." },
  { d: "Dec 4", who: "Reviewer", t: "“Right bug, wrong place”", x: "Mustafa Emre Acer pointed out that my fix changed how every address in Chrome is read. He suggested fixing it only where the allow and block rules are read." },
  { d: "Dec 4", who: "Me", t: "Version 4: the fix moves", x: "Rewritten in the place Mustafa suggested. The tests pass again, and Dominic Battré gives the first approval." },
  { d: "Dec 7", who: "Reviewer", t: "Daniel Cheng's review", x: "A handful of comments on the code and the wording. I fixed all of them in version 5." },
  { d: "Dec 7", who: "Reviewer", t: "Two approvals", x: "Dominic approves version 5, then Daniel does. The tests pass." },
  { d: "Dec 8, 8:04 am", who: "Roshan", t: "Roshan sends it to the commit queue", x: "The final button. Only a committer can press it." },
  { d: "Dec 8, 8:37 am", who: "Robots", t: "Merged", x: "The robots run every test one last time and the change lands in Chromium." },
];

export function CLJourney() {
  return (
    <Figure
      title="Five days, from first upload to merged"
      subtitle="Who did what, step by step"
      source="Times are India time (IST), from the change's history on Gerrit, Chromium's code review site."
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
/* 3. The change in numbers                                            */
/* ------------------------------------------------------------------ */
const NUMBERS = [
  ["4", "years the bug was open"],
  ["5", "days from first upload to merged"],
  ["~50", "lines changed, about half of them tests"],
  ["3", "reviewers, plus Roshan"],
];

export function ByTheNumbers() {
  return (
    <div className="my-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
      {NUMBERS.map(([n, label], i) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.06, ease: EASE }}
          className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4"
        >
          <p className="text-3xl font-light tabular-nums text-white">{n}</p>
          <p className="mt-1 text-xs leading-snug text-[#a8a399]">{label}</p>
        </motion.div>
      ))}
    </div>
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
