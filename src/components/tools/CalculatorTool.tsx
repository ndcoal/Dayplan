"use client";

import { useState } from "react";
import { operations, calculate, type Operation } from "@/features/calculator/logic";
import { formatResult } from "@/lib/format";
import { ResultCard } from "@/components/ui/ResultCard";

export function CalculatorTool() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState<Operation>("add");

  const result = calculate(a, b, operation);
  const symbol = operations.find((entry) => entry.id === operation)?.symbol ?? "+";

  const value =
    result.status === "ok"
      ? formatResult(result.value)
      : result.status === "error"
        ? "—"
        : "Enter two numbers";
  const note =
    result.status === "ok"
      ? `${a} ${symbol} ${b} = ${formatResult(result.value)}`
      : result.status === "error"
        ? result.message
        : undefined;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          First number
          <input
            className="field mt-2"
            type="number"
            inputMode="decimal"
            value={a}
            onChange={(event) => setA(event.target.value)}
            placeholder="Enter a number"
          />
        </label>
        <label className="text-sm font-semibold">
          Second number
          <input
            className="field mt-2"
            type="number"
            inputMode="decimal"
            value={b}
            onChange={(event) => setB(event.target.value)}
            placeholder="Enter a number"
          />
        </label>
      </div>

      <div role="group" aria-label="Operation">
        <div className="grid grid-cols-4 gap-2">
          {operations.map((entry) => (
            <button
              key={entry.id}
              type="button"
              className="btn"
              aria-pressed={operation === entry.id}
              onClick={() => setOperation(entry.id)}
              style={
                operation === entry.id
                  ? { background: "var(--brand)", color: "white", borderColor: "var(--brand)" }
                  : undefined
              }
            >
              <span aria-hidden="true">{entry.symbol}</span>
              <span className="sr-only">{entry.label}</span>
            </button>
          ))}
        </div>
      </div>

      <ResultCard
        label="Result"
        value={value}
        note={note}
        error={result.status === "error"}
      />

      <div className="flex gap-2">
        <button
          type="button"
          className="btn"
          onClick={() => {
            setA("");
            setB("");
            setOperation("add");
          }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
