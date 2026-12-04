import Link from "next/link";
import LemonChilli from "./LemonChilli";
import type { Note } from "@/lib/types";
import { sortNotes } from "@/lib/notes";

/**
 * The Field Notes band — it sits after the Experience section
 * (it originally sat under the hero, where the nazar-concept strip
 * was; Ankit moved it down the page on Dec 5, and the same day asked
 * for it restyled: the full-bleed navy slab fought the paper theme,
 * so the band now uses the site's own editorial language — the
 * standard section column, a hairline-bordered paper-deep block like
 * the Repo #00 origin block, ink type, accent links). The portfolio
 * shows what was built; this previews the newest note on why it was
 * built that way. (The seal mechanic itself is explained in the
 * Projects header, and the "Built by the guy who ships." sign-off
 * lives in the footer.)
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
        <div className="flex flex-wrap items-center gap-4 border border-hairline bg-paper-deep px-5 py-5 sm:px-7">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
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
      <div className="flex flex-col items-start gap-5 border border-hairline bg-paper-deep px-5 py-6 sm:flex-row sm:items-center sm:gap-7 sm:px-7">
        <div className="shrink-0">
          <LemonChilli width={80} />
        </div>
        <div className="min-w-0">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
            Field Notes — from Ahmedabad
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold leading-snug text-ink sm:text-3xl">
            {latest.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-soft">
            {latest.excerpt}
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <Link
              href={`/notes/${latest.slug}`}
              className="text-accent underline-offset-4 hover:underline"
            >
              Read the note
            </Link>
            <Link
              href="/notes"
              className="text-accent underline-offset-4 hover:underline"
            >
              All field notes
            </Link>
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
      </div>
    </section>
  );
}
