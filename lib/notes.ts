import type { Note, NoteSection } from "./types";

/** Field Notes helpers: ordering and date display, shared by the
 * homepage preview strip, the /notes index and the note pages. */

/** Newest first. Dates are ISO strings, so a plain string compare
 * orders them correctly. */
export function sortNotes(notes: Note[]): Note[] {
  return [...notes].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

/** "2026-10-06" → "6 Oct 2026". Falls back to the raw value when the
 * stored date does not parse, rather than printing NaN parts. */
export function formatNoteDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(iso);
  if (!m) return iso;
  const [, year, month, day] = m;
  const monthName = MONTHS[Number(month) - 1];
  if (!monthName) return iso;
  return `${Number(day)} ${monthName} ${year}`;
}

/**
 * The card kicker: the note's topic, derived from its related project.
 * Notes carry no category field of their own (the admin editor has no
 * input for one), so the topic lives here — one line per project that
 * has notes, with a plain fallback for any future project.
 */
const NOTE_CATEGORIES: Record<string, string> = {
  "legaltrace-finetuning": "Model fine-tuning",
  jiraba: "Fraud detection",
  moj: "Model calibration",
  venu: "Systems design",
  ssip25: "Computer vision",
};

export function noteCategory(note: Note): string {
  return (note.relatedProject && NOTE_CATEGORIES[note.relatedProject]) || "Field note";
}

/** URL slug from a note title: lowercase, words joined by hyphens. */
export function slugifyNoteTitle(title: string): string {
  return (
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 80) || "note"
  );
}

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** A stored slug must be a single URL-safe segment. */
export function isValidNoteSlug(slug: string): boolean {
  return slug.length <= 80 && SLUG_RE.test(slug);
}

/** Strict YYYY-MM-DD that names a real calendar date. */
export function isValidNoteDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

/**
 * Validate an untrusted sections payload from the admin API: an array
 * of 1–12 sections, each with a short heading and 1–10 non-empty
 * paragraphs. Returns the cleaned sections, or null when invalid.
 */
export function parseNoteSections(value: unknown): NoteSection[] | null {
  if (!Array.isArray(value) || value.length === 0 || value.length > 12) return null;
  const sections: NoteSection[] = [];
  for (const raw of value) {
    if (typeof raw !== "object" || raw === null) return null;
    const record = raw as Record<string, unknown>;
    const heading = typeof record.heading === "string" ? record.heading.trim() : "";
    if (!heading || heading.length > 120) return null;
    if (!Array.isArray(record.paragraphs) || record.paragraphs.length === 0 || record.paragraphs.length > 10) {
      return null;
    }
    const paragraphs: string[] = [];
    for (const p of record.paragraphs) {
      if (typeof p !== "string") return null;
      const text = p.trim();
      if (!text || text.length > 4000) return null;
      paragraphs.push(text);
    }
    sections.push({ heading, paragraphs });
  }
  return sections;
}
