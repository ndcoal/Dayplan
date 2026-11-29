export type Operation = "add" | "subtract" | "multiply" | "divide";

export type CalculationResult =
  | { status: "idle" }
  | { status: "ok"; value: number }
  | { status: "error"; message: string };

export const operations: { id: Operation; symbol: string; label: string }[] = [
  { id: "add", symbol: "+", label: "Add" },
  { id: "subtract", symbol: "\u2212", label: "Subtract" },
  { id: "multiply", symbol: "\u00D7", label: "Multiply" },
  { id: "divide", symbol: "\u00F7", label: "Divide" },
];

/**
 * Evaluates a two-operand calculation from raw input strings.
 * Returns "idle" while either input is empty, "error" for invalid input or
 * division by zero, and "ok" with the numeric result otherwise.
 */
export function calculate(aRaw: string, bRaw: string, operation: Operation): CalculationResult {
  if (aRaw.trim() === "" || bRaw.trim() === "") return { status: "idle" };

  const a = Number(aRaw);
  const b = Number(bRaw);
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { status: "error", message: "Please enter two valid numbers." };
  }

  switch (operation) {
    case "add":
      return { status: "ok", value: a + b };
    case "subtract":
      return { status: "ok", value: a - b };
    case "multiply":
      return { status: "ok", value: a * b };
    case "divide":
      if (b === 0) return { status: "error", message: "Cannot divide by zero. Change the second number." };
      return { status: "ok", value: a / b };
  }
}
