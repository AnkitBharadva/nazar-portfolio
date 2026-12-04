import type { Metadata } from "next";
import Link from "next/link";
import { getSiteData } from "@/lib/store";
import { formatNoteDate, sortNotes } from "@/lib/notes";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Field Notes — Ankit Bharadva",
  description:
    "Field Notes from Ahmedabad: short first-person write-ups of engineering decisions by Ankit Bharadva — the problem, what was tried, and what was learned.",
  alternates: { canonical: "/notes" },
  openGraph: {
    title: "Field Notes — Ankit Bharadva",
    description:
      "Short write-ups of engineering decisions — the problem, what was tried, what was learned.",
    url: "/notes",
    siteName: "Ankit Bharadva",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Field Notes — Ankit Bharadva",
    description:
      "Short write-ups of engineering decisions — the problem, what was tried, what was learned.",
  },
};

/**
 * Field Notes index. The portfolio shows what was built; the notes
 * explain why it was built that way. Entries come from
 * data/notes.json, newest first.
 */
export default async function NotesIndex() {
  const { notes } = await getSiteData();
  const ordered = sortNotes(notes);

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-widest text-muted hover:text-ink"
      >
        ← Back to portfolio
      </Link>

      <header className="mt-8 border-b-2 border-ink pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-muted">
          Field Notes — from Ahmedabad
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.05] sm:text-5xl">
          Field Notes
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
          The portfolio shows what I built. These notes explain why I built it
          that way — one engineering decision at a time: the problem, what I
          tried, and what I learned.
        </p>
      </header>

      {ordered.length === 0 ? (
        <p className="mt-10 text-ink-soft">No notes yet.</p>
      ) : (
        <ol className="mt-4">
          {ordered.map((note) => (
            <li key={note.id} className="border-b border-hairline py-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                {formatNoteDate(note.date)}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold leading-snug sm:text-3xl">
                <Link href={`/notes/${note.slug}`} className="hover:text-accent-deep">
                  {note.title}
                </Link>
              </h2>
              <p className="mt-2 leading-relaxed text-ink-soft">{note.excerpt}</p>
              <Link
                href={`/notes/${note.slug}`}
                className="mt-3 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
              >
                Read the note
              </Link>
            </li>
          ))}
        </ol>
      )}
    </main>
  );
}
