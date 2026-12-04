import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSiteData, saveNotes } from "@/lib/store";
import type { Note } from "@/lib/types";
import {
  isValidNoteDate,
  isValidNoteSlug,
  parseNoteSections,
  slugifyNoteTitle,
} from "@/lib/notes";
import {
  asRecord,
  asString,
  badRequest,
  readJsonBody,
  requireAdmin,
} from "@/lib/http";

export const dynamic = "force-dynamic";

/**
 * Create a Field Note. The slug is the note's URL segment and its id;
 * it must be unique — a clash is a 400, never a silent rename, because
 * the admin typed (or approved) that URL.
 */
export async function POST(req: NextRequest) {
  const guard = requireAdmin(req);
  if (guard) return guard;
  const body = asRecord(await readJsonBody(req));
  if (!body) return badRequest("Invalid JSON body.");

  const title = asString(body.title, 200);
  if (!title) return badRequest("A title is required.");
  const date = asString(body.date, 10);
  if (!date || !isValidNoteDate(date)) {
    return badRequest("A valid date (YYYY-MM-DD) is required.");
  }
  const excerpt = asString(body.excerpt, 600);
  if (!excerpt) return badRequest("An excerpt is required.");

  let slug = slugifyNoteTitle(title);
  if (body.slug !== undefined && body.slug !== "") {
    const given = asString(body.slug, 80);
    if (!given || !isValidNoteSlug(given)) {
      return badRequest("The URL slug may only use lowercase letters, numbers and hyphens.");
    }
    slug = given;
  }

  const sections = parseNoteSections(body.sections);
  if (!sections) {
    return badRequest("A note needs 1–12 sections, each with a heading and at least one paragraph.");
  }

  const data = await getSiteData();

  let relatedProject: string | null = null;
  if (body.relatedProject !== undefined && body.relatedProject !== null && body.relatedProject !== "") {
    const rp = asString(body.relatedProject, 120);
    if (!rp || !data.projects.some((p) => p.id === rp)) {
      return badRequest("The related project does not exist.");
    }
    relatedProject = rp;
  }

  if (data.notes.some((n) => n.slug === slug)) {
    return badRequest(`A note already uses the URL /notes/${slug}.`);
  }

  const note: Note = { id: slug, slug, title, date, excerpt, relatedProject, sections };
  await saveNotes([...data.notes, note]);
  return NextResponse.json({ ok: true, note }, { status: 201 });
}
