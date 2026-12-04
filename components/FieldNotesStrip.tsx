import Link from "next/link";
import LemonChilli from "./LemonChilli";
import type { Note } from "@/lib/types";
import { sortNotes } from "@/lib/notes";

/**
 * The Field Notes band — it sits where the old nazar-concept strip
 * sat, between the hero and the work. The portfolio shows what was
 * built; this previews the newest note on why it was built that way.
 * (The seal mechanic itself is now explained in the Projects header,
 * and the "Built by the guy who ships." sign-off moved to the footer.)
 *
 * Renders nothing when there are no notes, so an empty notes file
 * never leaves a hollow band on the page.
 */
export default function FieldNotesStrip({ notes }: { notes: Note[] }) {
  const latest = sortNotes(notes)[0];
  if (!latest) return null;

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
        </div>
      </div>
    </section>
  );
}
