import { openDb, type DailyPlan } from "@/lib/db";

/** Returns the plan saved for an ISO date, or null (also when none saved). */
export async function getPlan(dateIso: string): Promise<DailyPlan | null> {
  const database = await openDb();
  if (!database) return null;
  try {
    return (await database.plans.where("date").equals(dateIso).first()) ?? null;
  } catch {
    return null;
  }
}

/** Creates or updates the free-form plan for an ISO date. */
export async function savePlan(dateIso: string, content: string): Promise<boolean> {
  const database = await openDb();
  if (!database) return false;
  const updatedAt = new Date().toISOString();
  try {
    const existing = await database.plans.where("date").equals(dateIso).first();
    if (existing?.id !== undefined) {
      await database.plans.update(existing.id, { content, updatedAt });
    } else {
      await database.plans.add({ date: dateIso, content, updatedAt });
    }
    return true;
  } catch {
    return false;
  }
}
