import { openDb, type Task } from "@/lib/db";

/** Returns all tasks oldest-first, or null when local storage is unavailable. */
export async function getTasks(): Promise<Task[] | null> {
  const database = await openDb();
  if (!database) return null;
  try {
    const tasks = await database.tasks.toArray();
    return tasks.sort((a, b) => (a.id ?? 0) - (b.id ?? 0));
  } catch {
    return null;
  }
}

/** Adds a task. Returns the stored task, or null when storage is unavailable. */
export async function addTask(title: string): Promise<Task | null> {
  const database = await openDb();
  if (!database) return null;
  const createdAt = new Date().toISOString();
  try {
    const id = await database.tasks.add({ title, done: false, createdAt });
    return { id, title, done: false, createdAt };
  } catch {
    return null;
  }
}

export async function setTaskDone(id: number, done: boolean): Promise<boolean> {
  const database = await openDb();
  if (!database) return false;
  try {
    await database.tasks.update(id, { done });
    return true;
  } catch {
    return false;
  }
}

export async function deleteTask(id: number): Promise<Task | null> {
  const database = await openDb();
  if (!database) return null;
  try {
    const task = await database.tasks.get(id);
    if (!task) return null;
    await database.tasks.delete(id);
    return task;
  } catch {
    return null;
  }
}

/** Re-inserts a previously deleted task (used by undo). Gets a new id. */
export async function restoreTask(task: Task): Promise<Task | null> {
  const database = await openDb();
  if (!database) return null;
  try {
    const id = await database.tasks.add({ title: task.title, done: task.done, createdAt: task.createdAt });
    return { ...task, id };
  } catch {
    return null;
  }
}
