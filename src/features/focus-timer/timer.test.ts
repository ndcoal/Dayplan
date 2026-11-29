import { describe, expect, it } from "vitest";
import { DEFAULT_FOCUS_SECONDS, remainingSeconds } from "./timer";
import { formatClock } from "@/lib/format";

describe("remainingSeconds", () => {
  it("counts down from the end timestamp", () => {
    expect(remainingSeconds(10_500, 9_000)).toBe(2); // ceil so 1.5s shows as 2
    expect(remainingSeconds(10_000, 9_000)).toBe(1);
  });

  it("clamps at zero when the deadline has passed", () => {
    expect(remainingSeconds(9_000, 10_000)).toBe(0);
    expect(remainingSeconds(9_000, 99_000)).toBe(0);
  });

  it("survives invalid timestamps", () => {
    expect(remainingSeconds(NaN, 1_000)).toBe(0);
  });
});

describe("formatClock", () => {
  it("formats minutes and seconds", () => {
    expect(formatClock(0)).toBe("00:00");
    expect(formatClock(65)).toBe("01:05");
    expect(formatClock(DEFAULT_FOCUS_SECONDS)).toBe("25:00");
    expect(formatClock(3600)).toBe("60:00");
  });

  it("clamps negative values", () => {
    expect(formatClock(-5)).toBe("00:00");
  });
});
