import { openDb, type Note } from "@/lib/db";

export async function getNotes(): Promise<Note[] | null> {
  const database = await openDb();
  if (!database) return null;
  try {
    const notes = await database.notes.toArray();
    return notes.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
  } catch {
    return null;
  }
}

export async function createNote(): Promise<Note | null> {
  const database = await openDb();
  if (!database) return null;
  const updatedAt = new Date().toISOString();
  try {
    const id = await database.notes.add({ title: "", content: "", updatedAt });
    return { id, title: "", content: "", updatedAt };
  } catch {
    return null;
  }
}

export async function saveNote(id: number, changes: Partial<Pick<Note, "title" | "content">>): Promise<boolean> {
  const database = await openDb();
  if (!database) return false;
  try {
    await database.notes.update(id, { ...changes, updatedAt: new Date().toISOString() });
    return true;
  } catch {
    return false;
  }
}

export async function deleteNote(id: number): Promise<boolean> {
  const database = await openDb();
  if (!database) return false;
  try {
    await database.notes.delete(id);
    return true;
  } catch {
    return false;
  }
}

export function filterNotes(notes: Note[], query: string): Note[] {
  const q = query.trim().toLowerCase();
  if (!q) return notes;
  return notes.filter((note) => `${note.title}\n${note.content}`.toLowerCase().includes(q));
}
