import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getSiteData, saveNotes } from "@/lib/store";
import {
  isValidNoteDate,
  isValidNoteSlug,
  parseNoteSections,
} from "@/lib/notes";
import {
  asRecord,
  asString,
  badRequest,
  notFound,
  readJsonBody,
  requireAdmin,
} from "@/lib/http";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

/**
 * Edit or delete one Field Note, addressed by its id (which is its
 * slug). A slug change renames the id with it and must not collide
 * with another note's URL.
 */
export async function PATCH(req: NextRequest, { params }: Params) {
  const guard = requireAdmin(req);
  if (guard) return guard;
  const { id } = await params;
  const body = asRecord(await readJsonBody(req));
  if (!body) return badRequest("Invalid JSON body.");

  const data = await getSiteData();
  const index = data.notes.findIndex((n) => n.id === id);
  if (index === -1) return notFound("Note not found.");
  const next = { ...data.notes[index] };

  if (body.title !== undefined) {
    const v = asString(body.title, 200);
    if (!v) return badRequest("Invalid title.");
    next.title = v;
  }
  if (body.date !== undefined) {
    const v = asString(body.date, 10);
    if (!v || !isValidNoteDate(v)) return badRequest("Invalid date (use YYYY-MM-DD).");
    next.date = v;
  }
  if (body.excerpt !== undefined) {
    const v = asString(body.excerpt, 600);
    if (!v) return badRequest("Invalid excerpt.");
    next.excerpt = v;
  }
  if (body.slug !== undefined) {
    const v = asString(body.slug, 80);
    if (!v || !isValidNoteSlug(v)) {
      return badRequest("The URL slug may only use lowercase letters, numbers and hyphens.");
    }
    if (v !== next.slug && data.notes.some((n) => n.slug === v)) {
      return badRequest(`A note already uses the URL /notes/${v}.`);
    }
    next.slug = v;
    next.id = v;
  }
  if (body.relatedProject !== undefined) {
    if (body.relatedProject === null || body.relatedProject === "") {
      next.relatedProject = null;
    } else {
      const v = asString(body.relatedProject, 120);
      if (!v || !data.projects.some((p) => p.id === v)) {
        return badRequest("The related project does not exist.");
      }
      next.relatedProject = v;
    }
  }
  if (body.sections !== undefined) {
    const sections = parseNoteSections(body.sections);
    if (!sections) {
      return badRequest("A note needs 1–12 sections, each with a heading and at least one paragraph.");
    }
    next.sections = sections;
  }

  const notes = [...data.notes];
  notes[index] = next;
  await saveNotes(notes);
  return NextResponse.json({ ok: true, note: next });
}

export async function DELETE(req: NextRequest, { params }: Params) {
  const guard = requireAdmin(req);
  if (guard) return guard;
  const { id } = await params;
  const data = await getSiteData();
  const notes = data.notes.filter((n) => n.id !== id);
  if (notes.length === data.notes.length) {
    return notFound("Note not found.");
  }
  await saveNotes(notes);
  return NextResponse.json({ ok: true });
}
