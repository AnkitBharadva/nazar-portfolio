"use client";

import { useState } from "react";
import Link from "next/link";

/** "Try Moj" — a sample-run panel for the hero, in Moj's own colours.
 *
 * Honesty rule (same as the rest of the site): nothing here is computed
 * in the browser and nothing is invented. Moj runs locally on Ollama,
 * so the panel replays the one fully documented sample run from the
 * Moj README's API reference — the comment below, classified on all
 * three built-in tasks, with the README's exact labels and calibrated
 * confidences. The visitor's interaction is switching the task, which
 * is the part that can be real. When Ankit records more sample runs,
 * they can join the picker; until then there is exactly one sample
 * because exactly one exists in the repo.
 *
 * Source: github.com/AnkitBharadva/Moj README, "API Reference" —
 * POST /analyze request/response (tasks: sentiment, hate, support). */
const SAMPLE_COMMENT =
  "Full support to the team, adivasi school repair is essential 🙌";

const TASKS = [
  { id: "sentiment", tab: "Sentiment", label: "Positive", confidence: 93.64 },
  { id: "hate", tab: "Moderation", label: "Neither", confidence: 99.71 },
  { id: "support", tab: "Stance", label: "Supports", confidence: 91.42 },
] as const;

export default function MojDemo() {
  const [taskId, setTaskId] = useState<(typeof TASKS)[number]["id"]>("sentiment");
  const task = TASKS.find((t) => t.id === taskId) ?? TASKS[0];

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

      <p className="mt-5 text-sm font-semibold">Sample comment</p>
      <p className="mt-2 border border-white/35 px-3.5 py-3 leading-relaxed text-[#f3efe4]/90">
        {SAMPLE_COMMENT}
      </p>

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
        <p className="font-display text-3xl font-semibold">{task.label}</p>
        <p className="font-mono text-lg text-[#d7e8a3]">
          {task.confidence.toFixed(2)}%
        </p>
      </div>
      <div className="mt-3 h-2 bg-white/15" aria-hidden="true">
        <div
          className="h-full bg-[#d7e8a3] transition-[width] duration-500 ease-out"
          style={{ width: `${task.confidence}%` }}
        />
      </div>
      <p className="mt-3 text-sm text-white/60">
        Sample response from the Moj README
      </p>

      <Link
        href="/projects/moj"
        className="mt-6 inline-block text-sm font-semibold text-[#f3efe4] underline-offset-4 hover:underline"
      >
        <span aria-hidden="true">▶</span> Inspect the pipeline
      </Link>
    </div>
  );
}
