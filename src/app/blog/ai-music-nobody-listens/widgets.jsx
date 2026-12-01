"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Table2 } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1];
// Validated on #171717 (blue/orange: CVD ΔE 26.8, normal-vision ΔE 31.8).
const BLUE = "#3987e5"; // human streams / human tracks
const ORANGE = "#d95926"; // AI or fake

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

/* ------------------------------------------------------------------ */
/* 1. Tidal's numbers                                                  */
/* ------------------------------------------------------------------ */
const STATS = [
  ["43%", "of tracks delivered to Tidal in the last 90 days were detected as AI-generated"],
  ["27M", "fully AI-generated tracks already in the catalogue — 6.3% of everything"],
  ["96%", "of those AI tracks have never been streamed. Not once."],
  ["80–85K", "AI tracks Tidal expects to reject every day under the new rules"],
];

export function TidalNumbers() {
  return (
    <Figure
      title="Tidal's numbers, in its own words"
      subtitle="Announced 24 November 2026. Removals start 9 December."
      source={
        <>
          Figures are Tidal&apos;s own, as reported by{" "}
          <Ext href="https://techcrunch.com/2026/11/24/tidal-to-ban-and-remove-millions-of-ai-generated-tracks-as-ai-slop-inundates-music-streaming/">TechCrunch (24 Nov 2026)</Ext>. Tidal
          hasn&apos;t said how its detector works, so they can&apos;t be checked independently.
        </>
      }
    >
      <div className="grid grid-cols-2 gap-3">
        {STATS.map(([n, d], i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.07, ease: EASE }}
            className="flex flex-col rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
          >
            <p className="text-2xl font-medium tabular-nums text-white sm:text-3xl">{n}</p>
            <p className="mt-1 text-sm leading-snug text-[#c4bfb5]">{d}</p>
          </motion.div>
        ))}
      </div>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Interactive: the shared royalty pool                             */
/* ------------------------------------------------------------------ */
const POOL = 100000; // ₹ in this month's toy pool
const HUMAN_STREAMS = 1000000;
const ARTIST_STREAMS = 20000;

export function RoyaltyPool() {
  const [fakeShare, setFakeShare] = useState(10);
  const fake = (HUMAN_STREAMS * fakeShare) / (100 - fakeShare);
  const total = HUMAN_STREAMS + fake;
  const artistPay = (ARTIST_STREAMS / total) * POOL;
  const cleanPay = (ARTIST_STREAMS / HUMAN_STREAMS) * POOL;
  const lost = cleanPay - artistPay;

  return (
    <Figure
      title="Try it: why junk tracks cost real artists money"
      subtitle="A toy streaming service. One shared pot of money is split by share of streams. Push up the share of junk streams."
      source="My own simplified model of “pro-rata” payouts, the common way streaming pots are split. Numbers are made up; real deals vary by service, country and contract."
    >
      <div className="flex h-10 w-full gap-[2px] overflow-hidden rounded-[6px]" aria-hidden="true">
        <motion.div className="h-full" style={{ background: BLUE }} animate={{ width: `${100 - fakeShare}%` }} transition={{ duration: 0.4, ease: EASE }} />
        <motion.div className="h-full" style={{ background: ORANGE }} animate={{ width: `${fakeShare}%` }} transition={{ duration: 0.4, ease: EASE }} />
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs text-[#c4bfb5]">
        <li className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: BLUE }} /> Streams of human music
        </li>
        <li className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: ORANGE }} /> Junk streams (AI spam, bots)
        </li>
      </ul>

      <label className="mt-5 block">
        <span className="flex justify-between text-sm">
          <span className="text-[#c4bfb5]">Share of all streams that are junk</span>
          <span className="font-mono tabular-nums text-white">{fakeShare}%</span>
        </span>
        <input type="range" min={0} max={40} value={fakeShare} onChange={(e) => setFakeShare(Number(e.target.value))} className="mt-2 w-full accent-[#bfa273]" />
      </label>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
          <p className="text-2xl font-medium tabular-nums text-white sm:text-3xl">₹{Math.round(artistPay).toLocaleString("en-IN")}</p>
          <p className="mt-1 text-sm text-[#a8a399]">what an indie artist with 20,000 real streams takes home</p>
        </div>
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4">
          <p className="text-2xl font-medium tabular-nums text-white sm:text-3xl">−₹{Math.round(lost).toLocaleString("en-IN")}</p>
          <p className="mt-1 text-sm text-[#a8a399]">lost to junk streams, out of ₹{Math.round(cleanPay).toLocaleString("en-IN")}</p>
        </div>
      </div>
      <p className="mt-4 text-sm text-[#a8a399]">
        Her fans didn&apos;t change. Her music didn&apos;t change. The pot just got split more ways. That&apos;s why platforms first went after the money, then the
        uploads.
      </p>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Interactive: the detector's dilemma                              */
/* ------------------------------------------------------------------ */
// Toy population: 1,000 uploads, 43% AI (Tidal's 90-day figure). Scores overlap.
function rates(t) {
  // fraction of AI tracks caught and humans wrongly flagged at threshold t (0–100),
  // using two overlapping logistic curves — illustrative only.
  const s = (x, mid, k) => 1 / (1 + Math.exp(-(x - mid) / k));
  const caught = 1 - s(t, 66, 9);
  const falseFlag = 1 - s(t, 30, 9);
  return { caught, falseFlag };
}

export function DetectorDilemma() {
  const [t, setT] = useState(55);
  const [table, setTable] = useState(false);
  const AI = 430;
  const HUMAN = 570;
  const { caught, falseFlag } = rates(t);
  const aiCaught = Math.round(AI * caught);
  const humansFlagged = Math.round(HUMAN * falseFlag);

  return (
    <Figure
      title="Try it: the detector's dilemma"
      subtitle="1,000 new uploads, 43% of them AI. Move the strictness dial and watch who gets caught."
      badge={
        <button
          onClick={() => setTable((v) => !v)}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-xs text-[#c4bfb5] hover:text-white"
          aria-pressed={table}
        >
          <Table2 className="h-3.5 w-3.5" /> {table ? "Chart" : "Table"}
        </button>
      }
      source="An illustration of a classifier's trade-off, not Tidal's system. Any detector with overlapping scores has this dial: stricter catches more fakes and more real artists."
    >
      <label className="block">
        <span className="flex justify-between text-sm">
          <span className="text-[#c4bfb5]">Strictness</span>
          <span className="font-mono text-white">{t < 40 ? "Very strict" : t < 60 ? "Balanced" : "Lenient"}</span>
        </span>
        <input
          type="range"
          min={20}
          max={85}
          value={105 - t}
          onChange={(e) => setT(105 - Number(e.target.value))}
          className="mt-2 w-full accent-[#bfa273]"
          aria-label="Detector strictness"
        />
      </label>

      {table ? (
        <table className="mt-5 w-full text-left text-sm">
          <thead className="text-[#8a857c]">
            <tr className="border-b border-white/10">
              <th className="py-2 font-medium">Group</th>
              <th className="py-2 text-right font-medium">Flagged</th>
            </tr>
          </thead>
          <tbody className="text-white">
            <tr className="border-b border-white/[0.06]">
              <td className="py-2.5">AI tracks caught</td>
              <td className="py-2.5 text-right tabular-nums">
                {aiCaught} / {AI}
              </td>
            </tr>
            <tr className="border-b border-white/[0.06]">
              <td className="py-2.5">Human artists wrongly flagged</td>
              <td className="py-2.5 text-right tabular-nums">
                {humansFlagged} / {HUMAN}
              </td>
            </tr>
          </tbody>
        </table>
      ) : (
        <div className="mt-5 space-y-4">
          {[
            ["AI tracks caught", aiCaught, AI, ORANGE],
            ["Human artists wrongly flagged", humansFlagged, HUMAN, BLUE],
          ].map(([k, v, max, c]) => (
            <div key={k}>
              <div className="mb-1.5 flex justify-between text-sm">
                <span className="text-[#c4bfb5]">{k}</span>
                <span className="font-mono tabular-nums text-white">
                  {v} / {max}
                </span>
              </div>
              <div className="relative h-3 rounded-[4px] bg-white/[0.04]">
                <motion.div className="absolute left-0 top-0 h-full rounded-[4px]" style={{ background: c }} animate={{ width: `${(v / max) * 100}%` }} transition={{ duration: 0.4, ease: EASE }} />
              </div>
            </div>
          ))}
        </div>
      )}
      <p className="mt-5 text-sm text-[#a8a399]">
        {humansFlagged > 40
          ? `${humansFlagged} real musicians just had their songs flagged. Some of them spent months on those tracks.`
          : aiCaught < 300
            ? `Only ${aiCaught} of ${AI} AI tracks caught. The flood keeps coming.`
            : "Somewhere in the middle, you catch most of the junk and wrongly flag only a few real artists. Those few still need a human to appeal to."}
      </p>
    </Figure>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Who's doing what                                                 */
/* ------------------------------------------------------------------ */
const PLATFORMS = [
  ["Bandcamp", "Bans music made wholly or substantially with AI", "Hardest line"],
  ["Tidal", "Stopped paying fully AI tracks in June; now removing them from 9 Dec", "Remove"],
  ["Deezer", "Tags and demonetises fully AI tracks, keeps them out of editorial playlists, offers its detector to other services", "Demonetise"],
  ["Spotify", "Removes spam and impersonation; labels AI use through artist credits", "Label"],
  ["YouTube Music", "Labels AI-generated music rather than filtering it", "Label"],
];

export function PlatformTable() {
  return (
    <Figure
      title="Where the big platforms stand"
      subtitle="Roughly from strictest to most relaxed, as of late 2026"
      source={
        <>
          Sources: <Ext href="https://www.thefader.com/2026/06/30/tidal-ai-music-policy-comparison-spotify-apple-soundcloud">The FADER</Ext>,{" "}
          <Ext href="https://www.musicbusinessworldwide.com/tidal-to-tag-fully-ai-generated-music-and-block-it-from-earning-royalties/">Music Business Worldwide</Ext>,{" "}
          <Ext href="https://techcrunch.com/2026/06/29/tidal-cracks-down-on-ai-music-by-cutting-off-monetization/">TechCrunch (June)</Ext> and{" "}
          <Ext href="https://techcrunch.com/2026/11/24/tidal-to-ban-and-remove-millions-of-ai-generated-tracks-as-ai-slop-inundates-music-streaming/">TechCrunch (November)</Ext>. Policies
          change fast; check each service for the latest.
        </>
      }
    >
      <ul className="space-y-2">
        {PLATFORMS.map(([p, d, tag], i) => (
          <li key={p} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3">
            <span className="w-5 shrink-0 font-mono text-xs text-[#bfa273]">0{i + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="font-medium text-white">{p}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-[#a8a399]">{d}</p>
            </div>
            <span className="shrink-0 rounded-full bg-white/[0.06] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-[#c4bfb5] ring-1 ring-white/10">{tag}</span>
          </li>
        ))}
      </ul>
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
