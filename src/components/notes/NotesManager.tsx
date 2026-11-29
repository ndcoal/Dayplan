"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { FilePlus2, Search, Trash2 } from "lucide-react";
import { createNote, deleteNote, filterNotes, getNotes, saveNote } from "@/features/notes/service";
import type { Note } from "@/lib/db";
import { StorageNotice } from "@/components/ui/ResultCard";

type SaveState = "idle" | "saving" | "saved" | "error";

const AUTOSAVE_DELAY_MS = 600;

/**
 * Notes with create, edit, delete, search and debounced autosave showing a
 * visible saved state (spec 5.11). All content stays on the device.
 */
export function NotesManager() {
  const [notes, setNotes] = useState<Note[] | null>(null);
  const [storageUnavailable, setStorageUnavailable] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [draftTitle, setDraftTitle] = useState("");
  const [draftContent, setDraftContent] = useState("");
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const saveTimer = useRef<number | null>(null);

  const refresh = useCallback(async () => {
    const next = await getNotes();
    if (next === null) setStorageUnavailable(true);
    setNotes(next ?? []);
    return next ?? [];
  }, []);

  useEffect(() => {
    void refresh().then((all) => {
      if (all.length > 0) {
        setSelectedId(all[0].id ?? null);
        setDraftTitle(all[0].title);
        setDraftContent(all[0].content);
      }
    });
  }, [refresh]);

  useEffect(() => {
    return () => {
      if (saveTimer.current !== null) window.clearTimeout(saveTimer.current);
    };
  }, []);

  const select = (note: Note) => {
    setSelectedId(note.id ?? null);
    setDraftTitle(note.title);
    setDraftContent(note.content);
    setSaveState("idle");
  };

  const scheduleSave = useCallback(
    (id: number, title: string, content: string) => {
      if (saveTimer.current !== null) window.clearTimeout(saveTimer.current);
      setSaveState("saving");
      saveTimer.current = window.setTimeout(async () => {
        const ok = await saveNote(id, { title, content });
        setSaveState(ok ? "saved" : "error");
        await refresh();
      }, AUTOSAVE_DELAY_MS);
    },
    [refresh],
  );

  const onTitleChange = (value: string) => {
    setDraftTitle(value);
    if (selectedId !== null) scheduleSave(selectedId, value, draftContent);
  };

  const onContentChange = (value: string) => {
    setDraftContent(value);
    if (selectedId !== null) scheduleSave(selectedId, draftTitle, value);
  };

  const create = async () => {
    const note = await createNote();
    if (!note) {
      setStorageUnavailable(true);
      return;
    }
    const all = await refresh();
    select(note);
    setNotes([{ ...note }, ...all.filter((entry) => entry.id !== note.id)]);
  };

  const remove = async (id: number) => {
    const confirmed = window.confirm("Delete this note? This cannot be undone.");
    if (!confirmed) return;
    await deleteNote(id);
    const all = await refresh();
    setSelectedId(null);
    setDraftTitle("");
    setDraftContent("");
    setSaveState("idle");
    if (all.length > 0) select(all[0]);
  };

  const visible = notes === null ? [] : filterNotes(notes, query);

  return (
    <div className="space-y-4">
      {storageUnavailable ? <StorageNotice what="your notes" /> : null}

      <div className="grid gap-4 lg:grid-cols-[320px_1fr]">
        <div className="space-y-3">
          <div className="flex gap-2">
            <label className="relative flex-1">
              <span className="sr-only">Search notes</span>
              <Search className="muted absolute left-3 top-3" size={18} aria-hidden="true" />
              <input
                className="field pl-10"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search notes…"
                type="search"
              />
            </label>
            <button type="button" className="btn btn-primary" onClick={create} aria-label="Create a new note">
              <FilePlus2 size={16} aria-hidden="true" />
              <span aria-hidden="true" className="hidden sm:inline">New</span>
            </button>
          </div>

          <div className="panel notes-list max-h-96 space-y-1 overflow-y-auto p-2">
            {notes === null ? (
              <p className="muted p-3 text-sm">Loading notes…</p>
            ) : visible.length === 0 ? (
              <p className="muted p-3 text-sm">
                {query ? "No notes match that search." : "No notes yet. Create your first note."}
              </p>
            ) : (
              visible.map((note) => {
                const active = note.id === selectedId;
                const id = note.id;
                return (
                  <div key={id} className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => select(note)}
                      aria-current={active ? "true" : undefined}
                      className="flex-1 rounded-xl p-3 text-left"
                      style={
                        active
                          ? { background: "color-mix(in srgb, var(--accent) 12%, transparent)" }
                          : { background: "var(--bg)" }
                      }
                    >
                      <span className="block truncate text-sm font-semibold">
                        {note.title.trim() || "Untitled note"}
                      </span>
                      <span className="muted block truncate text-xs">
                        {note.content.trim() ? note.content.trim().split("\n")[0] : "Empty note"}
                      </span>
                    </button>
                    {id !== undefined ? (
                      <button
                        type="button"
                        onClick={() => void remove(id)}
                        aria-label={`Delete note "${note.title.trim() || "Untitled note"}"`}
                        className="btn icon-btn"
                      >
                        <Trash2 size={15} aria-hidden="true" />
                      </button>
                    ) : null}
                  </div>
                );
              })
            )}
          </div>
        </div>

        <div className="panel p-5">
          {selectedId === null ? (
            <p className="muted py-10 text-center text-sm">
              Select a note on the left, or create a new one to start writing.
            </p>
          ) : (
            <div className="space-y-4">
              <label className="text-sm font-semibold">
                Title
                <input
                  className="field mt-2"
                  value={draftTitle}
                  onChange={(event) => onTitleChange(event.target.value)}
                  placeholder="Note title"
                  maxLength={120}
                />
              </label>
              <label className="text-sm font-semibold">
                Content
                <textarea
                  className="field mt-2 min-h-64"
                  value={draftContent}
                  onChange={(event) => onContentChange(event.target.value)}
                  placeholder="Start writing…"
                />
              </label>
              <p className="muted text-xs" role="status" aria-live="polite">
                {saveState === "saving"
                  ? "Saving…"
                  : saveState === "saved"
                    ? "Saved on this device."
                    : saveState === "error"
                      ? "Saving failed — your browser may be blocking local storage."
                      : "Changes save automatically."}
              </p>
            </div>
          )}
        </div>
      </div>

      <p className="muted text-xs">
        Notes are saved only in this browser. Clearing site data may remove them — export your data from
        Settings if you want a copy.
      </p>
    </div>
  );
}
