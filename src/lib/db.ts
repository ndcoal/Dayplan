import Dexie, { type EntityTable } from "dexie";

export type Task = { id?: number; title: string; done: boolean; createdAt: string };
export type Note = { id?: number; title: string; content: string; updatedAt: string };
export type DailyPlan = { id?: number; date: string; content: string; updatedAt: string };
export type Favourite = { id?: number; toolId: string; addedAt: string };
export type RecentTool = { id?: number; toolId: string; lastUsedAt: string };

class DayWiseDB extends Dexie {
  tasks!: EntityTable<Task, "id">;
  notes!: EntityTable<Note, "id">;
  plans!: EntityTable<DailyPlan, "id">;
  favourites!: EntityTable<Favourite, "id">;
  recents!: EntityTable<RecentTool, "id">;

  constructor() {
    super("daywise");
    this.version(1).stores({
      tasks: "++id,done,createdAt",
      notes: "++id,updatedAt",
    });
    this.version(2).stores({
      tasks: "++id,done,createdAt",
      notes: "++id,updatedAt",
      plans: "++id,&date",
      favourites: "++id,&toolId",
      recents: "++id,&toolId",
    });
  }
}

export const db = typeof window !== "undefined" ? new DayWiseDB() : null;

/**
 * Opens the database and returns null when local storage is unavailable
 * (for example private browsing or a full quota) so callers can degrade
 * gracefully instead of crashing.
 */
export async function openDb(): Promise<DayWiseDB | null> {
  if (!db) return null;
  try {
    await db.open();
    return db;
  } catch {
    return null;
  }
}
