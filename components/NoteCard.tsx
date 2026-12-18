import Link from "next/link";
import type { Note } from "@/lib/types";
import { formatNoteDate, noteCategory } from "@/lib/notes";

/**
 * A field note as a flat card in the site's editorial language — the
 * card from Ankit's reference screenshot (Dec 5), multiplied into a
 * grid: note beige, a brick-rust left border, a rust mono kicker (the
 * note's topic, with its date), the title in green Fraunces underlined
 * as the link, and the excerpt as a three-line dek. Square corners, no
 * shadow, no tilt — it sits with the rest of the theme. Used by the
 * homepage Field Notes section and the /notes index.
 */
export default function NoteCard({ note }: { note: Note }) {
  return (
    <Link
      href={`/notes/${note.slug}`}
      data-reveal
      className="note-card group block border-l-4 border-rust bg-note px-6 py-7 sm:px-7"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
        {noteCategory(note)}
        <span className="text-muted">
          {"  "}·{"  "}
          {formatNoteDate(note.date)}
        </span>
      </p>
      <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-accent underline decoration-1 underline-offset-[5px] group-hover:text-accent-deep sm:text-[1.7rem]">
        {note.title}
      </h3>
      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-soft">
        {note.excerpt}
      </p>
    </Link>
  );
}
