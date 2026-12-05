import type { Metadata } from "next";
import Link from "next/link";
import { getSiteData } from "@/lib/store";
import { formatNoteDate, noteCategory, sortNotes } from "@/lib/notes";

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

      <header className="mt-8">
        <h1 className="font-display text-5xl font-semibold leading-none text-accent sm:text-6xl">
          Field Notes<span className="text-rust">.</span>
        </h1>
        <p className="mt-5 max-w-2xl leading-relaxed text-ink-soft">
          The portfolio shows what I built. These notes explain why I built it
          that way — one engineering decision at a time: the problem, what I
          tried, and what I learned.
        </p>
      </header>

      {ordered.length === 0 ? (
        <p className="mt-10 text-ink-soft">No notes yet.</p>
      ) : (
        <div className="mt-10 flex flex-col gap-5">
          {ordered.map((note, i) => (
            <article
              key={note.id}
              className="border-l-4 border-rust bg-note px-6 py-7 sm:px-8"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
                {noteCategory(note)}
                <span className="text-muted">
                  {"  "}·{"  "}
                  {formatNoteDate(note.date)}
                </span>
              </p>
              <h2
                className={`mt-3 font-display font-semibold leading-[1.08] text-accent ${
                  i === 0 ? "text-4xl sm:text-5xl" : "text-3xl"
                }`}
              >
                <Link
                  href={`/notes/${note.slug}`}
                  className="underline decoration-1 underline-offset-[6px] hover:text-accent-deep"
                >
                  {note.title}
                </Link>
              </h2>
              <p className="mt-3 line-clamp-2 leading-relaxed text-ink-soft">
                {note.excerpt}
              </p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
