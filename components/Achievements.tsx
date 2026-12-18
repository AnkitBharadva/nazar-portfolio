"use client";

import { useState } from "react";
import SiteImage from "./SiteImage";
import type { Achievement } from "@/lib/types";

function isPdf(url: string): boolean {
  return url.toLowerCase().endsWith(".pdf");
}

export default function Achievements({
  achievements,
  admin,
  onAdd,
  onEdit,
  onRemove,
}: {
  achievements: Achievement[];
  admin: boolean;
  onAdd: () => void;
  onEdit: (achievement: Achievement) => void;
  onRemove: (achievement: Achievement) => void;
}) {
  // Certificates stay hidden until a visitor asks for one: the grid
  // reads as clean text cards, and a click unfolds that card's
  // certificate in place (clicking the image itself opens the original).
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  const toggle = (id: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <section
      id="achievements"
      className="border-y border-hairline bg-paper-deep/60"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
              04 — Honours
            </p>
            <h2 data-split="scroll" className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              Achievements
            </h2>
          </div>
          {admin && (
            <button
              type="button"
              onClick={onAdd}
              className="border border-accent bg-accent px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-white"
            >
              + Add achievement
            </button>
          )}
        </div>

        {achievements.length === 0 ? (
          <p className="mt-8 text-sm text-muted">No achievements published yet.</p>
        ) : (
          <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {achievements.map((a) => (
              <li key={a.id} data-reveal className="flex flex-col border border-hairline bg-white">
                <div className="flex items-start gap-4 px-5 py-5">
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center border border-gold font-display text-xl text-gold"
                  >
                    ★
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      {a.year}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold leading-tight">
                      {a.title} — {a.event}
                    </h3>
                    {a.description && (
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                        {a.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Certificate — hidden until asked for (see the state
                    above). The bar is pinned to the card's foot so the
                    toggles line up across the row. When open, the
                    document sits in a fixed-height mat, never cropped:
                    object-contain keeps a landscape certificate and a
                    portrait poster the same height, fully visible. */}
                <div className="mt-auto border-t border-hairline px-5 py-4">
                  {a.certificateUrl ? (
                    isPdf(a.certificateUrl) ? (
                      <a
                        href={a.certificateUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-mono text-xs text-accent underline underline-offset-2"
                      >
                        View certificate (PDF) ↗
                      </a>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => toggle(a.id)}
                          aria-expanded={open.has(a.id)}
                          className="font-mono text-xs text-accent underline underline-offset-2"
                        >
                          {open.has(a.id)
                            ? "Hide certificate ↑"
                            : "View certificate ↓"}
                        </button>
                        <div
                          className="cert-expand"
                          data-open={open.has(a.id)}
                          aria-hidden={!open.has(a.id)}
                        >
                          <div className="overflow-hidden">
                            <a
                              href={a.certificateUrl}
                              target="_blank"
                              rel="noreferrer"
                              tabIndex={open.has(a.id) ? 0 : -1}
                              className="mt-3 block"
                            >
                              <SiteImage
                                preset="certificate"
                                src={a.certificateUrl}
                                alt={`Certificate for ${a.title}, ${a.event} ${a.year}`}
                                width={800}
                                height={560}
                                className="h-72 w-full border border-hairline bg-paper-deep object-contain p-2"
                              />
                            </a>
                          </div>
                        </div>
                      </>
                    )
                  ) : (
                    <p className="font-mono text-xs text-muted">
                      Certificate — not added yet.
                    </p>
                  )}
                </div>

                {admin && (
                  <div className="flex gap-2 border-t border-dashed border-hairline bg-paper-deep px-5 py-2">
                    <button
                      type="button"
                      onClick={() => onEdit(a)}
                      className="font-mono text-[11px] uppercase tracking-widest text-accent underline underline-offset-2"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(a)}
                      className="font-mono text-[11px] uppercase tracking-widest text-red-800 underline underline-offset-2"
                    >
                      Remove
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
