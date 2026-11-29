"use client";

import { useState } from "react";
import {
  categoryForUnit,
  convert,
  factorStatement,
  unitsFor,
  unitCategories,
  type UnitCategory,
} from "@/features/converter/logic";
import { formatResult } from "@/lib/format";
import { ResultCard } from "@/components/ui/ResultCard";

export function UnitConverterTool() {
  const [value, setValue] = useState("");
  const [from, setFrom] = useState("km");
  const [to, setTo] = useState("mi");

  const category = (categoryForUnit(from) ?? "length") as UnitCategory;
  const fromOk = unitsFor(category).some((unit) => unit.id === from);
  const activeFrom = fromOk ? from : unitsFor(category)[0].id;
  const activeTo = unitsFor(category).some((unit) => unit.id === to) ? to : unitsFor(category).find((unit) => unit.id !== activeFrom)!.id;

  const parsed = Number(value);
  const hasValue = value.trim() !== "" && Number.isFinite(parsed);
  const converted = hasValue ? convert(parsed, activeFrom, activeTo) : NaN;
  const label = (unitId: string) => unitsFor(category).find((unit) => unit.id === unitId)?.short ?? unitId;

  const changeCategory = (next: UnitCategory) => {
    const units = unitsFor(next);
    setFrom(units[0].id);
    setTo(units[1].id);
  };

  const statement = hasValue
    ? `${value} ${label(activeFrom)} = ${formatResult(converted)} ${label(activeTo)}`
    : undefined;

  return (
    <div className="space-y-5">
      <label className="text-sm font-semibold">
        Category
        <select
          className="field mt-2"
          value={category}
          onChange={(event) => changeCategory(event.target.value as UnitCategory)}
        >
          {unitCategories.map((entry) => (
            <option key={entry.id} value={entry.id}>
              {entry.label}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-4 sm:grid-cols-3">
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
          From
          <select className="field mt-2" value={activeFrom} onChange={(event) => setFrom(event.target.value)}>
            {unitsFor(category).map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.label}
              </option>
            ))}
          </select>
        </label>
        <label className="text-sm font-semibold">
          To
          <select className="field mt-2" value={activeTo} onChange={(event) => setTo(event.target.value)}>
            {unitsFor(category).map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <ResultCard
        label="Converted value"
        value={hasValue ? `${formatResult(converted)} ${label(activeTo)}` : "Enter a value"}
        note={statement}
      />

      <p className="text-xs muted">
        Factor used: <code className="formula">{factorStatement(activeFrom, activeTo)}</code> — the selected
        units are always shown next to the result.
      </p>
    </div>
  );
}
