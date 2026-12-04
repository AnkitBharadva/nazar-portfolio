import Link from "next/link";
import LemonChilli from "./LemonChilli";
import type { Note } from "@/lib/types";
import { sortNotes } from "@/lib/notes";

/**
 * The Field Notes band — it sits after the Experience section
 * (it originally sat under the hero, where the nazar-concept strip
 * was; Ankit moved it down the page on Dec 5). The portfolio shows
 * what was built; this previews the newest note on why it was built
 * that way. (The seal mechanic itself is explained in the Projects
 * header, and the "Built by the guy who ships." sign-off lives in
 * the footer.)
 *
 * Renders nothing when there are no notes, so an empty notes file
 * never leaves a hollow band on the page.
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
  // With no notes the band disappears for visitors — but the admin
  // still needs a way in, so they get a slim placeholder band instead.
  if (!latest) {
    if (!admin || !onAddNote) return null;
    return (
      <section aria-label="Field Notes" className="bg-veil text-white">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-4 px-5 py-6 sm:px-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/60">
            Field Notes — no notes yet
          </p>
          <button
            type="button"
            onClick={onAddNote}
            className="border border-white/35 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-white hover:bg-white/10"
          >
            + Add note
          </button>
        </div>
      </section>
    );
  }

  return (
    <section aria-label="Field Notes" className="bg-veil text-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-5 px-5 py-10 sm:flex-row sm:items-center sm:gap-8 sm:px-8">
        <div className="shrink-0">
          <LemonChilli width={96} />
        </div>
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/60">
            Field Notes — from Ahmedabad
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-3xl">
            {latest.title}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/75">
            {latest.excerpt}
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
            <Link
              href={`/notes/${latest.slug}`}
              className="underline underline-offset-4 hover:text-white/80"
            >
              Read the note
            </Link>
            <Link
              href="/notes"
              className="underline underline-offset-4 hover:text-white/80"
            >
              All field notes
            </Link>
          </p>

          {/* Admin only: notes are managed from here, like every other
              section is managed from its place on the homepage. */}
          {admin && onAddNote && onEditNote && onRemoveNote && (
            <div className="mt-6 border-t border-white/15 pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-white/50">
                Admin — field notes
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onAddNote}
                  className="border border-white/35 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-white hover:bg-white/10"
                >
                  + Add note
                </button>
                {ordered.map((note) => (
                  <span key={note.id} className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEditNote(note)}
                      className="max-w-56 truncate border border-white/35 px-3 py-1.5 font-mono text-xs uppercase tracking-widest text-white hover:bg-white/10"
                      title={`Edit — ${note.title}`}
                    >
                      Edit: {note.title}
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemoveNote(note)}
                      aria-label={`Remove note — ${note.title}`}
                      className="border border-white/35 px-2 py-1.5 font-mono text-xs text-white hover:bg-white/10"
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
