"use client";

import { useState } from "react";
import { ageFromBirthDate } from "@/features/date-tools/logic";
import { toLocalISODate } from "@/lib/format";
import { ResultCard } from "@/components/ui/ResultCard";

export function AgeTool() {
  const [birthDate, setBirthDate] = useState("");
  const result: { status: "idle" } | ReturnType<typeof ageFromBirthDate> =
    birthDate === "" ? { status: "idle" } : ageFromBirthDate(birthDate);

  return (
    <div className="space-y-5">
      <label className="text-sm font-semibold">
        Birth date
        <input
          className="field mt-2"
          type="date"
          value={birthDate}
          max={toLocalISODate(new Date())}
          onChange={(event) => setBirthDate(event.target.value)}
        />
      </label>

      <ResultCard
        label="Your age"
        value={
          result.status === "ok" ? `${result.years} ${result.years === 1 ? "year" : "years"}` : result.status === "idle" ? "Choose your birth date" : "—"
        }
        note={
          result.status === "ok"
            ? `That is ${result.years} years, ${result.months} ${result.months === 1 ? "month" : "months"} and ${result.days} ${result.days === 1 ? "day" : "days"}. This is a calendar calculation.`
            : result.status === "error"
              ? result.message
              : undefined
        }
        error={result.status === "error"}
      />
    </div>
  );
}
