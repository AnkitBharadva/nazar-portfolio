import type { Note } from "./types";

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
