import Dexie, { type EntityTable } from "dexie";
export type Task = { id?:number; title:string; done:boolean; createdAt:string };
export type Note = { id?:number; title:string; content:string; updatedAt:string };
class DayWiseDB extends Dexie {
 tasks!:EntityTable<Task,"id">;
 notes!:EntityTable<Note,"id">;
 constructor(){ super("daywise"); this.version(1).stores({tasks:"++id,done,createdAt",notes:"++id,updatedAt"}); }
}
export const db = typeof window !== "undefined" ? new DayWiseDB() : null;