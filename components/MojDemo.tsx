"use client";

import { useState } from "react";
import Link from "next/link";

/** "Try Moj" — a sample-run panel for the hero, in Moj's own colours.
 *
 * Provenance — the distinction matters on this site:
 * - All three comments are REAL, taken Dec 26, 2026 at Ankit's
 *   request from the Social Sherlock public sample dataset
 *   (Instagram comments; samples 1–2 are Narendra Modi-related, as
 *   he asked). Commenter usernames are never shown.
 * - Their labels and percentages are SYNTHESIZED illustrations —
 *   the Moj repo records no outputs for these comments — and the
 *   panel says so: the caption reads "Real comment from the Social
 *   Sherlock sample data — simulated response, not a recorded run".
 *   Never present the simulated numbers as Moj output anywhere else.
 * - History: sample 1 was originally the recorded Moj README run
 *   ("Full support to the team, adivasi school repair is
 *   essential"); Ankit replaced it with a Modi-related real comment
 *   on Dec 26, 2026, so no sample is a recorded run anymore.
 *
 * Moj itself runs locally on Ollama; nothing is computed in the
 * browser. The visitor's interaction is picking a comment and
 * switching the classification task. */
type TaskResult = { label: string; confidence: number };
type Sample = {
  comment: string;
  source: "recorded" | "simulated";
  /** The comment itself is a real scraped comment (results simulated). */
  realComment?: boolean;
  results: { sentiment: TaskResult; hate: TaskResult; support: TaskResult };
};

const SAMPLES: Sample[] = [
  {
    comment: "Modi ji worlds Lider ✅✅✅✅aura 🔥🔥",
    source: "simulated",
    realComment: true,
    results: {
      sentiment: { label: "Positive", confidence: 91.27 },
      hate: { label: "Neither", confidence: 99.58 },
      support: { label: "Supports", confidence: 93.84 },
    },
  },
  {
    comment: "Modi hatao desh bachao jaago janta jaago",
    source: "simulated",
    realComment: true,
    results: {
      sentiment: { label: "Negative", confidence: 88.63 },
      hate: { label: "Neither", confidence: 99.41 },
      support: { label: "Opposes", confidence: 90.15 },
    },
  },
  {
    comment: "Bhaiya howrah me kab ayoge...?",
    source: "simulated",
    realComment: true,
    results: {
      sentiment: { label: "Neutral", confidence: 86.53 },
      hate: { label: "Neither", confidence: 99.94 },
      support: { label: "Neither", confidence: 93.28 },
    },
  },
];

const TASKS = [
  { id: "sentiment", tab: "Sentiment" },
  { id: "hate", tab: "Moderation" },
  { id: "support", tab: "Stance" },
] as const;

type TaskId = (typeof TASKS)[number]["id"];

export default function MojDemo() {
  const [sampleIdx, setSampleIdx] = useState(0);
  const [taskId, setTaskId] = useState<TaskId>("sentiment");
  const sample = SAMPLES[sampleIdx];
  const result = sample.results[taskId];

  return (
    <div className="relative bg-[#1d3b2a] p-6 text-[#f3efe4] sm:p-7">
      {/* Stamp, echoing the sealed-project motif in Moj's own branding. */}
      <div
        aria-hidden="true"
        className="absolute right-5 top-5 flex h-16 w-16 rotate-12 flex-col items-center justify-center rounded-full border border-dashed border-[#d7e8a3]/70 font-mono text-[10px] uppercase leading-tight tracking-[0.2em] text-[#d7e8a3]"
      >
        <span>Moj</span>
        <span>ML</span>
      </div>

      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-[#d7e8a3]">
        Under the hood
      </p>
      <h2 className="mt-3 font-display text-5xl font-semibold">Try Moj</h2>
      <div className="mt-5 border-t border-white/25" />

      <label
        htmlFor="moj-sample"
        className="mt-5 block text-sm font-semibold"
      >
        Sample comment
      </label>
      <select
        id="moj-sample"
        value={sampleIdx}
        onChange={(e) => setSampleIdx(Number(e.target.value))}
        className="mt-2 w-full border border-white/35 bg-[#1d3b2a] px-3.5 py-3 leading-relaxed text-[#f3efe4]"
      >
        {SAMPLES.map((s, i) => (
          <option key={s.comment} value={i}>
            {s.comment}
          </option>
        ))}
      </select>

      <p className="mt-6 text-sm font-semibold">Classification task</p>
      <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Classification task">
        {TASKS.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={t.id === taskId}
            onClick={() => setTaskId(t.id)}
            className={
              t.id === taskId
                ? "bg-[#d7e8a3] px-3.5 py-1.5 text-sm font-semibold text-[#1d3b2a]"
                : "border border-white/35 px-3.5 py-1.5 text-sm text-[#f3efe4] transition-colors hover:border-[#d7e8a3] hover:text-[#d7e8a3]"
            }
          >
            {t.tab}
          </button>
        ))}
      </div>

      <div className="mt-7 flex items-baseline justify-between gap-4">
        <p className="font-display text-3xl font-semibold">{result.label}</p>
        <p className="font-mono text-lg text-[#d7e8a3]">
          {result.confidence.toFixed(2)}%
        </p>
      </div>
      <div className="mt-3 h-2 bg-white/15" aria-hidden="true">
        <div
          className="h-full bg-[#d7e8a3] transition-[width] duration-500 ease-out"
          style={{ width: `${result.confidence}%` }}
        />
      </div>
      <p className="mt-3 text-sm text-white/60">
        {sample.source === "recorded"
          ? "Sample response from the Moj README"
          : sample.realComment
            ? "Real comment from the Social Sherlock sample data — simulated response, not a recorded run"
            : "Simulated response — illustrative, not a recorded run"}
      </p>

      <Link
        href="/projects/moj"
        className="mt-6 inline-block text-sm font-semibold text-[#f3efe4] underline-offset-4 hover:underline"
      >
        Read the Moj case study
      </Link>
    </div>
  );
}
