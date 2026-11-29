"use client";

import { useEffect, useRef, useState } from "react";
import { getPlan, savePlan } from "@/features/planner/service";
import { formatISODateLong, toLocalISODate } from "@/lib/format";
import { TasksTool } from "@/components/tools/TasksTool";
import { StorageNotice } from "@/components/ui/ResultCard";

type SaveState = "idle" | "saving" | "saved" | "error";

const AUTOSAVE_DELAY_MS = 600;

/**
 * Daily planner: a date selector with a free-form daily plan plus the shared
 * local task list (spec 5.11). Plans autosave per date on this device.
 */
export function PlannerClient() {
  const [date, setDate] = useState(toLocalISODate(new Date()));
  const [plan, setPlan] = useState("");
  const [loaded, setLoaded] = useState(false);
  const [storageUnavailable, setStorageUnavailable] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const saveTimer = useRef<number | null>(null);
  const dirtyRef = useRef(false);
  const cancelledRef = useRef(false);

  useEffect(() => {
    cancelledRef.current = false;
    return () => {
      cancelledRef.current = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const existing = await getPlan(date);
      if (cancelled) return;
      dirtyRef.current = false;
      setPlan(existing?.content ?? "");
      setLoaded(true);
      setSaveState("idle");
    })();
    return () => {
      cancelled = true;
    };
  }, [date]);

  useEffect(() => {
    return () => {
      if (saveTimer.current !== null) window.clearTimeout(saveTimer.current);
    };
  }, []);

  const onChange = (value: string) => {
    setPlan(value);
    dirtyRef.current = true;
    if (saveTimer.current !== null) window.clearTimeout(saveTimer.current);
    setSaveState("saving");
    saveTimer.current = window.setTimeout(async () => {
      const ok = await savePlan(date, value);
      if (cancelledRef.current) return;
      if (!ok) setStorageUnavailable(true);
      setSaveState(ok ? "saved" : "error");
    }, AUTOSAVE_DELAY_MS);
  };

  return (
    <div className="space-y-8">
      <section className="panel p-5 sm:p-7">
        <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold">Daily plan</h2>
            <p className="muted mt-1 text-sm">{formatISODateLong(date)}</p>
          </div>
          <label className="text-sm font-semibold">
            Date
            <input
              className="field mt-2 sm:w-44"
              type="date"
              value={date}
              onChange={(event) => {
                if (event.target.value) setDate(event.target.value);
              }}
            />
          </label>
        </div>

        {storageUnavailable ? <StorageNotice what="your daily plan" /> : null}

        <label className="text-sm font-semibold">
          Plan for the day
          <textarea
            className="field mt-2 min-h-48"
            value={plan}
            onChange={(event) => onChange(event.target.value)}
            placeholder="What would make today count? One line per intention…"
            disabled={!loaded}
          />
        </label>
        <p className="muted mt-3 text-xs" role="status" aria-live="polite">
          {saveState === "saving"
            ? "Saving…"
            : saveState === "saved"
              ? "Saved on this device."
              : saveState === "error"
                ? "Saving failed — your browser may be blocking local storage."
                : "Your plan saves automatically for each date."}
        </p>
      </section>

      <section className="panel p-5 sm:p-7">
        <h2 className="mb-5 text-xl font-bold">Tasks</h2>
        <TasksTool compact />
      </section>
    </div>
  );
}
