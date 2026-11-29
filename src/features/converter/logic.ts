export type UnitCategory = "length" | "mass" | "temperature";

export type UnitOption = { id: string; label: string; short: string };

export const unitCategories: { id: UnitCategory; label: string; units: UnitOption[] }[] = [
  {
    id: "length",
    label: "Length",
    units: [
      { id: "km", label: "Kilometres", short: "km" },
      { id: "mi", label: "Miles", short: "mi" },
    ],
  },
  {
    id: "mass",
    label: "Mass",
    units: [
      { id: "kg", label: "Kilograms", short: "kg" },
      { id: "lb", label: "Pounds", short: "lb" },
    ],
  },
  {
    id: "temperature",
    label: "Temperature",
    units: [
      { id: "c", label: "Celsius", short: "\u00B0C" },
      { id: "f", label: "Fahrenheit", short: "\u00B0F" },
    ],
  },
];

// Documented, exact conversion definitions.
const metresPerUnit: Record<string, number> = { km: 1000, mi: 1609.344 };
const kgPerUnit: Record<string, number> = { kg: 1, lb: 0.45359237 };

export function unitsFor(category: UnitCategory): UnitOption[] {
  return unitCategories.find((entry) => entry.id === category)?.units ?? [];
}

export function categoryForUnit(unitId: string): UnitCategory | null {
  const entry = unitCategories.find((category) => category.units.some((unit) => unit.id === unitId));
  return entry?.id ?? null;
}

function trimZeros(value: string): string {
  return value.replace(/0+$/, "").replace(/\.$/, "");
}

/**
 * Converts a value between two units of the same category.
 * Returns NaN for unknown or mismatched unit pairs.
 */
export function convert(value: number, from: string, to: string): number {
  if (!Number.isFinite(value)) return NaN;
  if (from === to) return value;

  if (from in metresPerUnit && to in metresPerUnit) {
    return (value * metresPerUnit[from]) / metresPerUnit[to];
  }
  if (from in kgPerUnit && to in kgPerUnit) {
    return (value * kgPerUnit[from]) / kgPerUnit[to];
  }
  if (from === "c" && to === "f") return value * (9 / 5) + 32;
  if (from === "f" && to === "c") return (value - 32) * (5 / 9);

  return NaN;
}

/** A short statement of the factor used, e.g. "1 mi = 1.609344 km". */
export function factorStatement(from: string, to: string): string | null {
  const short = (unitId: string) =>
    unitsFor(categoryForUnit(unitId) ?? "length").find((unit) => unit.id === unitId)?.short ?? unitId;

  if (from === to) return `1 ${short(from)} = 1 ${short(to)}`;
  if (from in metresPerUnit && to in metresPerUnit) {
    return `1 ${short(from)} = ${trimZeros((metresPerUnit[from] / metresPerUnit[to]).toFixed(6))} ${short(to)}`;
  }
  if (from in kgPerUnit && to in kgPerUnit) {
    return `1 ${short(from)} = ${trimZeros((kgPerUnit[from] / kgPerUnit[to]).toFixed(6))} ${short(to)}`;
  }
  if (from === "c" && to === "f") return "\u00B0F = \u00B0C \u00D7 9\u20445 + 32";
  if (from === "f" && to === "c") return "\u00B0C = (\u00B0F \u2212 32) \u00D7 5\u20449";
  return null;
}
