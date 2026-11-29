"use client";

import { useState } from "react";
import { daysBetween } from "@/features/date-tools/logic";
import { formatISODateLong } from "@/lib/format";
import { ResultCard } from "@/components/ui/ResultCard";

export function DateDiffTool() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");

  const result: { status: "idle" } | ReturnType<typeof daysBetween> =
    start === "" || end === "" ? { status: "idle" } : daysBetween(start, end);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Start date
          <input
            className="field mt-2"
            type="date"
            value={start}
            onChange={(event) => setStart(event.target.value)}
          />
        </label>
        <label className="text-sm font-semibold">
          End date
          <input
            className="field mt-2"
            type="date"
            value={end}
            onChange={(event) => setEnd(event.target.value)}
          />
        </label>
      </div>

      <ResultCard
        label="Difference"
        value={
          result.status === "ok"
            ? `${result.days.toLocaleString("en-US")} ${result.days === 1 ? "day" : "days"}`
            : result.status === "idle"
              ? "Choose two dates"
              : "—"
        }
        note={
          result.status === "ok"
            ? `From ${formatISODateLong(start)} to ${formatISODateLong(end)}. The count is absolute and the start day itself is not counted.`
            : result.status === "error"
              ? result.message
              : undefined
        }
        error={result.status === "error"}
      />
    </div>
  );
}
