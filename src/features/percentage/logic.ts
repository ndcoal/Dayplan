export type PercentageResult =
  | { status: "idle" }
  | { status: "ok"; value: number }
  | { status: "error"; message: string };

/**
 * Computes P% of V using the documented formula value × percentage ÷ 100.
 */
export function percentOf(value: number, percent: number): number {
  return (value * percent) / 100;
}

export function calculatePercentage(valueRaw: string, percentRaw: string): PercentageResult {
  if (valueRaw.trim() === "" || percentRaw.trim() === "") return { status: "idle" };

  const value = Number(valueRaw);
  const percent = Number(percentRaw);
  if (!Number.isFinite(value) || !Number.isFinite(percent)) {
    return { status: "error", message: "Please enter a valid value and percentage." };
  }

  return { status: "ok", value: percentOf(value, percent) };
}

export const percentageFormula = "value \u00D7 percentage \u00F7 100";
