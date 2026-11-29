"use client";

import { useState } from "react";
import { Download, Trash2 } from "lucide-react";
import { openDb } from "@/lib/db";
import { THEME_STORAGE_KEY, useTheme, type ThemeChoice } from "@/hooks/useTheme";
import { toLocalISODate } from "@/lib/format";

const themeOptions: { id: ThemeChoice; label: string; hint: string }[] = [
  { id: "system", label: "System", hint: "Follow your device preference" },
  { id: "light", label: "Light", hint: "Always use the light theme" },
  { id: "dark", label: "Dark", hint: "Always use the dark theme" },
];

export function SettingsPanel() {
  const { choice, setChoice } = useTheme();
  const [busy, setBusy] = useState<"export" | "clear" | null>(null);

  const exportData = async () => {
    setBusy("export");
    try {
      const database = await openDb();
      const payload = {
        app: "DayWise",
        exportedAt: new Date().toISOString(),
        tasks: (await database?.tasks.toArray()) ?? [],
        notes: (await database?.notes.toArray()) ?? [],
        plans: (await database?.plans.toArray()) ?? [],
        favourites: (await database?.favourites.toArray()) ?? [],
        recents: (await database?.recents.toArray()) ?? [],
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `daywise-export-${toLocalISODate(new Date())}.json`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } finally {
      setBusy(null);
    }
  };

  const clearData = async () => {
    const confirmed = window.confirm(
      "Clear all DayWise data saved in this browser? Your tasks, notes, plans, favourites and theme preference will be removed. This cannot be undone.",
    );
    if (!confirmed) return;
    setBusy("clear");
    try {
      const database = await openDb();
      if (database) await database.delete();
      try {
        localStorage.removeItem(THEME_STORAGE_KEY);
      } catch {
        // Nothing to clear.
      }
      window.location.reload();
    } catch {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-8">
      <section className="panel p-5 sm:p-7">
        <h2 className="text-xl font-bold">Theme</h2>
        <p className="muted mt-1 text-sm">Choose how DayWise looks on this device.</p>
        <div className="mt-4 space-y-2" role="radiogroup" aria-label="Theme">
          {themeOptions.map((option) => (
            <label
              key={option.id}
              className="flex cursor-pointer items-center gap-3 rounded-xl p-3"
              style={{
                background:
                  choice === option.id ? "color-mix(in srgb, var(--accent) 10%, transparent)" : "var(--bg)",
              }}
            >
              <input
                type="radio"
                name="theme"
                value={option.id}
                checked={choice === option.id}
                onChange={() => setChoice(option.id)}
                className="accent-[var(--brand)]"
              />
              <span>
                <span className="block text-sm font-semibold">{option.label}</span>
                <span className="muted block text-xs">{option.hint}</span>
              </span>
            </label>
          ))}
        </div>
      </section>

      <section className="panel p-5 sm:p-7">
        <h2 className="text-xl font-bold">Your data</h2>
        <p className="muted mt-1 text-sm">
          DayWise keeps tasks, notes, plans, favourites and recent tools in this browser only. Local browser
          storage is not a backup: clearing site data, private browsing or changing devices can remove it.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn btn-primary" onClick={exportData} disabled={busy !== null}>
            <Download size={16} aria-hidden="true" /> {busy === "export" ? "Preparing…" : "Export data (JSON)"}
          </button>
          <button type="button" className="btn" onClick={clearData} disabled={busy !== null}>
            <Trash2 size={16} aria-hidden="true" /> {busy === "clear" ? "Clearing…" : "Clear local data"}
          </button>
        </div>
        <p className="muted mt-4 text-xs">
          Export gives you a JSON copy of everything stored locally. Clearing removes all DayWise records from
          this browser and cannot be undone.
        </p>
      </section>
    </div>
  );
}
