import Link from "next/link";
import type { Note } from "@/lib/types";
import { noteCategory, sortNotes } from "@/lib/notes";

/**
 * The Field Notes section — it sits after the Experience section. The
 * portfolio shows what was built; this previews the newest note on why
 * it was built that way.
 *
 * The design is Ankit's reference (Dec 5): a big Fraunces "Field Notes."
 * in the accent green with a brick-rust full stop, an "All notes" link
 * at the right, and the latest note as a beige card with a rust left
 * border — rust mono kicker (the note's topic), the title in green
 * Fraunces as the link, and the excerpt as a two-line dek. The rust and
 * beige are tokens (--color-rust, --color-note) sampled from that
 * reference. (The lemon-chilli that used to sit in this band went with
 * the old design; the seal mechanic is explained in the Projects
 * header, and the "Built by the guy who ships." sign-off lives in the
 * footer.)
 *
 * Renders nothing for visitors when there are no notes; the admin
 * still gets a slim block with the Add button, so the way back in
 * never disappears.
 */
export default function FieldNotesStrip({
  notes,
  admin = false,
  onAddNote,
  onEditNote,
  onRemoveNote,
}: {
  notes: Note[];
  admin?: boolean;
  onAddNote?: () => void;
  onEditNote?: (note: Note) => void;
  onRemoveNote?: (note: Note) => void;
}) {
  const ordered = sortNotes(notes);
  const latest = ordered[0];

  if (!latest) {
    if (!admin || !onAddNote) return null;
    return (
      <section aria-label="Field Notes" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="flex flex-wrap items-center gap-4 border-l-4 border-rust bg-note px-5 py-5 sm:px-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
            Field Notes — no notes yet
          </p>
          <button
            type="button"
            onClick={onAddNote}
            className="border border-hairline bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-ink-soft hover:text-ink"
          >
            + Add note
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Field Notes" className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
      <div className="flex items-end justify-between gap-6">
        <h2 className="font-display text-5xl font-semibold leading-none text-accent sm:text-6xl">
          Field Notes<span className="text-rust">.</span>
        </h2>
        <Link
          href="/notes"
          className="shrink-0 pb-1 text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-deep"
        >
          All notes
        </Link>
      </div>

      <div className="mt-8 border-l-4 border-rust bg-note px-6 py-7 sm:px-9 sm:py-9">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
          {noteCategory(latest)}
        </p>
        <h3 className="mt-3 max-w-2xl font-display text-4xl font-semibold leading-[1.08] text-accent sm:text-5xl">
          <Link
            href={`/notes/${latest.slug}`}
            className="underline decoration-1 underline-offset-[6px] hover:text-accent-deep"
          >
            {latest.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-2 max-w-2xl leading-relaxed text-ink-soft">
          {latest.excerpt}
        </p>

        {/* Admin only: notes are managed from here, like every other
            section is managed from its place on the homepage. */}
        {admin && onAddNote && onEditNote && onRemoveNote && (
          <div className="mt-6 border-t border-hairline pt-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
              Admin — field notes
            </p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onAddNote}
                className="border border-hairline bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-ink-soft hover:text-ink"
              >
                + Add note
              </button>
              {ordered.map((note) => (
                <span key={note.id} className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEditNote(note)}
                    className="max-w-56 truncate border border-hairline bg-white px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-ink-soft hover:text-ink"
                    title={`Edit — ${note.title}`}
                  >
                    Edit: {note.title}
                  </button>
                  <button
                    type="button"
                    onClick={() => onRemoveNote(note)}
                    aria-label={`Remove note — ${note.title}`}
                    className="border border-hairline bg-white px-2 py-1.5 font-mono text-xs text-ink-soft hover:text-ink"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
