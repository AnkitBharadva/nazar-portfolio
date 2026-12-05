import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCachedSiteData } from "@/lib/store";
import { formatNoteDate, noteCategory } from "@/lib/notes";

export const dynamic = "force-dynamic";

type Params = { slug: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { notes } = await getCachedSiteData();
  const note = notes.find((n) => n.slug === slug);
  if (!note) {
    return { title: "Note not found — Ankit Bharadva" };
  }
  const title = `${note.title} — Field Notes | Ankit Bharadva`;
  const url = `/notes/${note.slug}`;
  return {
    title,
    description: note.excerpt,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: note.excerpt,
      url,
      siteName: "Ankit Bharadva",
      locale: "en_IN",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: note.excerpt,
    },
  };
}

/**
 * One Field Note: an engineering decision written up in three moves —
 * the problem, what was tried, what was learned. When the note belongs
 * to a project, it closes with a link to that project's case study.
 */
export default async function NotePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { slug } = await params;
  const data = await getCachedSiteData();
  const note = data.notes.find((n) => n.slug === slug);
  if (!note) notFound();

  const related = note.relatedProject
    ? data.projects.find((p) => p.id === note.relatedProject)
    : undefined;

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/notes"
        className="font-mono text-xs uppercase tracking-widest text-muted hover:text-ink"
      >
        ← All field notes
      </Link>

      <header className="mt-8 border-b-2 border-ink pb-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-rust">
          {noteCategory(note)}
          <span className="text-muted">
            {"  "}·{"  "}
            {formatNoteDate(note.date)}
          </span>
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.08] text-accent sm:text-5xl">
          {note.title}
        </h1>
      </header>

      <article>
        {note.sections.map((section) => (
          <section key={section.heading} className="mt-10">
            <h2 className="font-display text-2xl font-semibold">{section.heading}</h2>
            {section.paragraphs.map((paragraph, i) => (
              <p key={i} className="mt-3 leading-relaxed text-ink-soft">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </article>

      {related && (
        <aside className="mt-12 border-l-4 border-rust bg-note px-5 py-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-rust">
            From the case study
          </p>
          <p className="mt-2 font-display text-xl font-medium leading-snug">
            {related.displayTitle}
          </p>
          <Link
            href={`/projects/${related.id}`}
            className="mt-2 inline-block text-sm font-semibold text-accent underline-offset-4 hover:underline"
          >
            Read the {related.name} case study
          </Link>
        </aside>
      )}
    </main>
  );
}
