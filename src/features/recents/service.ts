import { openDb } from "@/lib/db";

const MAX_RECENTS = 5;

/** Records that a tool was opened; keeps at most MAX_RECENTS entries. */
export async function recordRecentTool(toolId: string): Promise<void> {
  const database = await openDb();
  if (!database) return;
  try {
    const lastUsedAt = new Date().toISOString();
    const existing = await database.recents.where("toolId").equals(toolId).first();
    if (existing?.id !== undefined) {
      await database.recents.update(existing.id, { lastUsedAt });
    } else {
      await database.recents.add({ toolId, lastUsedAt });
    }

    const rows = await database.recents.toArray();
    if (rows.length > MAX_RECENTS) {
      const stale = rows.sort((a, b) => b.lastUsedAt.localeCompare(a.lastUsedAt)).slice(MAX_RECENTS);
      await database.recents.bulkDelete(stale.map((row) => row.id).filter((id): id is number => id !== undefined));
    }
  } catch {
    // Recents are a convenience; failures are silently ignored.
  }
}

/** Most recently used tool ids first, or null when storage is off. */
export async function getRecentToolIds(): Promise<string[] | null> {
  const database = await openDb();
  if (!database) return null;
  try {
    const rows = await database.recents.toArray();
    return rows
      .sort((a, b) => b.lastUsedAt.localeCompare(a.lastUsedAt))
      .slice(0, MAX_RECENTS)
      .map((row) => row.toolId);
  } catch {
    return null;
  }
}
