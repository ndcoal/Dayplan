"use client";

import { useState } from "react";
import { calculatePercentage, percentageFormula } from "@/features/percentage/logic";
import { formatResult } from "@/lib/format";
import { ResultCard } from "@/components/ui/ResultCard";

export function PercentageTool() {
  const [value, setValue] = useState("");
  const [percent, setPercent] = useState("");

  const result = calculatePercentage(value, percent);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Value
          <input
            className="field mt-2"
            type="number"
            inputMode="decimal"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Enter a value"
          />
        </label>
        <label className="text-sm font-semibold">
          Percentage (%)
          <input
            className="field mt-2"
            type="number"
            inputMode="decimal"
            value={percent}
            onChange={(event) => setPercent(event.target.value)}
            placeholder="Enter a percentage"
          />
        </label>
      </div>

      <ResultCard
        label="Percentage result"
        value={
          result.status === "ok"
            ? formatResult(result.value)
            : result.status === "error"
              ? "—"
              : "Enter a value and percentage"
        }
        note={
          result.status === "ok"
            ? `${percent}% of ${value} is ${formatResult(result.value)}`
            : result.status === "error"
              ? result.message
              : undefined
        }
        error={result.status === "error"}
      />

      <p className="text-xs muted">
        Formula: <code className="formula">{percentageFormula}</code> — this finds the given percentage of the
        value you enter. Works with zero, decimals and negative numbers.
      </p>
    </div>
  );
}
