import Link from "next/link";
import type { Note } from "@/lib/types";
import { formatNoteDate, noteCategory } from "@/lib/notes";

/**
 * A field note as a sticky note: pastel tints cycling through the
 * site's own palette (the note beige, then green, rust and gold
 * tints), a slight rotation that straightens on hover, a strip of
 * tape at the top and a soft shadow. Used by the homepage Field Notes
 * board and the /notes index, so a note looks the same in both.
 */
const TINTS = ["bg-note", "bg-[#dde5d8]", "bg-[#efdcd2]", "bg-[#f0e6c8]"];
const ROTATIONS = [
  "-rotate-[1.1deg]",
  "rotate-[0.9deg]",
  "-rotate-[0.5deg]",
  "rotate-[1.3deg]",
];

export default function NoteCard({
  note,
  index,
}: {
  note: Note;
  index: number;
}) {
  const tint = TINTS[index % TINTS.length];
  const rotation = ROTATIONS[index % ROTATIONS.length];
  return (
    <Link
      href={`/notes/${note.slug}`}
      className={`group relative block ${tint} ${rotation} px-6 pb-6 pt-7 shadow-[0_12px_28px_rgba(25,23,20,0.10)] transition-transform duration-300 hover:rotate-0 motion-reduce:transform-none motion-reduce:transition-none sm:px-7`}
    >
      {/* The tape strip holding the note up. */}
      <span
        aria-hidden
        className="absolute -top-2.5 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2 bg-[#faf6e9]/70 shadow-sm"
      />
      <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
        {noteCategory(note)}
        <span className="text-muted">
          {"  "}·{"  "}
          {formatNoteDate(note.date)}
        </span>
      </p>
      <h3 className="mt-3 font-display text-2xl font-semibold leading-snug text-accent group-hover:underline group-hover:decoration-1 group-hover:underline-offset-[5px] sm:text-[1.7rem]">
        {note.title}
      </h3>
      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-soft">
        {note.excerpt}
      </p>
      <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
        Read the note →
      </p>
    </Link>
  );
}
