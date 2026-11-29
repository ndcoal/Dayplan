"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Plus, RotateCcw, Trash2 } from "lucide-react";
import {
  addTask,
  deleteTask,
  getTasks,
  restoreTask,
  setTaskDone,
} from "@/features/tasks/service";
import type { Task } from "@/lib/db";
import { StorageNotice } from "@/components/ui/ResultCard";

const UNDO_WINDOW_MS = 6000;

/**
 * Local task list: add, complete, delete with undo. Persists through Dexie
 * and explains when local persistence is unavailable (spec: Journey B).
 */
export function TasksTool({ compact = false }: { compact?: boolean }) {
  const [tasks, setTasks] = useState<Task[] | null>(null);
  const [newTask, setNewTask] = useState("");
  const [storageUnavailable, setStorageUnavailable] = useState(false);
  const [lastDeleted, setLastDeleted] = useState<Task | null>(null);
  const undoTimer = useRef<number | null>(null);

  const refresh = useCallback(async () => {
    const next = await getTasks();
    if (next === null) setStorageUnavailable(true);
    setTasks(next ?? []);
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    return () => {
      if (undoTimer.current !== null) window.clearTimeout(undoTimer.current);
    };
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const title = newTask.trim();
    if (!title) return;
    const created = await addTask(title);
    if (!created) setStorageUnavailable(true);
    setNewTask("");
    await refresh();
  };

  const toggle = async (task: Task) => {
    if (task.id === undefined) return;
    await setTaskDone(task.id, !task.done);
    await refresh();
  };

  const remove = async (task: Task) => {
    if (task.id === undefined) return;
    const removed = await deleteTask(task.id);
    if (!removed) return;
    setLastDeleted(removed);
    if (undoTimer.current !== null) window.clearTimeout(undoTimer.current);
    undoTimer.current = window.setTimeout(() => setLastDeleted(null), UNDO_WINDOW_MS);
    await refresh();
  };

  const undo = async () => {
    if (!lastDeleted) return;
    if (undoTimer.current !== null) window.clearTimeout(undoTimer.current);
    await restoreTask(lastDeleted);
    setLastDeleted(null);
    await refresh();
  };

  const doneCount = (tasks ?? []).filter((task) => task.done).length;

  return (
    <div className="space-y-4">
      {storageUnavailable ? <StorageNotice what="your tasks" /> : null}

      <form onSubmit={submit} className="flex gap-2">
        <label className="flex-1">
          <span className="sr-only">Add a task</span>
          <input
            className="field"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
            placeholder="Add a task…"
            maxLength={200}
          />
        </label>
        <button type="submit" className="btn btn-primary">
          <Plus size={16} aria-hidden="true" /> Add
        </button>
      </form>

      {lastDeleted ? (
        <p className="banner flex items-center justify-between gap-3" role="status">
          <span>Task deleted.</span>
          <button type="button" className="btn" onClick={undo}>
            <RotateCcw size={14} aria-hidden="true" /> Undo
          </button>
        </p>
      ) : null}

      {tasks === null ? (
        <p className="muted py-4 text-sm">Loading your tasks…</p>
      ) : tasks.length === 0 ? (
        <p className="muted py-4 text-sm">Nothing on your list yet. Add a task to get started.</p>
      ) : (
        <ul className="space-y-2">
          {tasks.map((task) => (
            <li key={task.id} className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => void toggle(task)}
                aria-pressed={task.done}
                aria-label={task.done ? `Mark "${task.title}" as not done` : `Mark "${task.title}" as done`}
                className="flex flex-1 items-center gap-3 rounded-xl p-3 text-left"
                style={{ background: "var(--bg)" }}
              >
                <span
                  aria-hidden="true"
                  className="grid h-5 w-5 shrink-0 place-items-center rounded-md text-xs font-bold"
                  style={{
                    background: task.done ? "var(--brand)" : "transparent",
                    color: "white",
                    border: task.done ? "1px solid var(--brand)" : "1.5px solid var(--line)",
                  }}
                >
                  {task.done ? "✓" : ""}
                </span>
                <span className={task.done ? "muted line-through" : undefined}>{task.title}</span>
              </button>
              <button
                type="button"
                onClick={() => void remove(task)}
                aria-label={`Delete task "${task.title}"`}
                className="btn icon-btn"
              >
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}

      {tasks !== null && tasks.length > 0 ? (
        <p className="muted text-xs">
          {doneCount} of {tasks.length} completed · Your tasks are saved in this browser. Clearing site data
          may remove them.
        </p>
      ) : null}
      {compact ? null : (
        <p className="text-xs muted">Tip: the planner keeps this same list alongside your daily plan.</p>
      )}
    </div>
  );
}
