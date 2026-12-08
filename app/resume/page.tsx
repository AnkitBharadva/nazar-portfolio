import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resume — Ankit Bharadva",
  description:
    "Resume of Ankit Bharadva — AI/ML Engineer, B.E. Computer Engineering student (2028) at Gujarat Technological University, Ahmedabad.",
  alternates: { canonical: "/resume" },
  openGraph: {
    title: "Resume — Ankit Bharadva",
    description:
      "Resume of Ankit Bharadva — AI/ML Engineer, B.E. Computer Engineering student (2028), Gujarat Technological University, Ahmedabad.",
    url: "/resume",
    siteName: "Ankit Bharadva",
    locale: "en_IN",
    type: "website",
    // og:image comes from app/opengraph-image.tsx (nearest in the tree)
  },
  twitter: {
    card: "summary_large_image",
    title: "Resume — Ankit Bharadva",
    description:
      "Resume of Ankit Bharadva — AI/ML Engineer, B.E. Computer Engineering student (2028), Gujarat Technological University, Ahmedabad.",
  },
};

/**
 * /resume serves the author's own resume PDF (Ankit_resume.pdf), not the
 * generated page that used to live here. The generated ResumePage
 * component is kept in the repo, unused, so the generated version can
 * come back if he ever asks for it.
 */
const RESUME_URL = "/uploads/Ankit_resume.pdf";

export default function Resume() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <Link
        href="/"
        className="font-mono text-xs uppercase tracking-widest text-muted hover:text-ink"
      >
        ← Back to portfolio
      </Link>

      <header className="mt-8 flex flex-wrap items-end justify-between gap-4">
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
          Résumé<span className="text-rust">.</span>
        </h1>
        <a
          href={RESUME_URL}
          download="Ankit_resume.pdf"
          className="border border-ink bg-ink px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-accent-deep"
        >
          Download PDF ↓
        </a>
      </header>

      <div className="mt-8 border border-hairline bg-paper-deep p-2 sm:p-3">
        <iframe
          src={RESUME_URL}
          title="Ankit Bharadva — resume"
          className="h-[1050px] w-full bg-white"
        />
      </div>

      <p className="mt-4 text-sm text-muted">
        Having trouble viewing it?{" "}
        <a
          href={RESUME_URL}
          target="_blank"
          rel="noreferrer"
          className="underline underline-offset-2"
        >
          Open the PDF directly
        </a>
        .
      </p>
    </main>
  );
}
