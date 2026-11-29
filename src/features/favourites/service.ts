import { openDb } from "@/lib/db";

/** Returns favourited tool ids in pin order, or null when storage is off. */
export async function getFavouriteIds(): Promise<string[] | null> {
  const database = await openDb();
  if (!database) return null;
  try {
    const rows = await database.favourites.toArray();
    return rows.sort((a, b) => (a.id ?? 0) - (b.id ?? 0)).map((row) => row.toolId);
  } catch {
    return null;
  }
}

/** Toggles a favourite. Returns the updated ids, or null when storage is off. */
export async function toggleFavourite(toolId: string): Promise<string[] | null> {
  const database = await openDb();
  if (!database) return null;
  try {
    const existing = await database.favourites.where("toolId").equals(toolId).first();
    if (existing?.id !== undefined) {
      await database.favourites.delete(existing.id);
    } else {
      await database.favourites.add({ toolId, addedAt: new Date().toISOString() });
    }
    return getFavouriteIds();
  } catch {
    return null;
  }
}
