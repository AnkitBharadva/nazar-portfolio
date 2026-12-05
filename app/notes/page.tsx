import type { Metadata } from "next";
import Link from "next/link";
import { getSiteData } from "@/lib/store";
import { sortNotes } from "@/lib/notes";
import NoteCard from "@/components/NoteCard";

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
        <h1 className="font-display text-5xl font-semibold leading-none text-ink sm:text-6xl">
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
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2">
          {ordered.map((note, i) => (
            <NoteCard key={note.id} note={note} index={i} />
          ))}
        </div>
      )}
    </main>
  );
}
