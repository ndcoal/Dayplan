import { describe, expect, it } from "vitest";
import { calculatePercentage, percentOf } from "./logic";

describe("percentOf", () => {
  it("follows the documented formula", () => {
    expect(percentOf(200, 10)).toBe(20);
    expect(percentOf(50, 100)).toBe(50);
    expect(percentOf(80, 12.5)).toBe(10);
  });

  it("handles zero and fractional percentages", () => {
    expect(percentOf(0, 50)).toBe(0);
    expect(percentOf(120, 0)).toBe(0);
    expect(percentOf(64, 0.5)).toBeCloseTo(0.32, 10);
  });

  it("handles negative values", () => {
    expect(percentOf(-40, 50)).toBe(-20);
    expect(percentOf(10, -25)).toBe(-2.5);
  });
});

describe("calculatePercentage", () => {
  it("is idle while inputs are empty", () => {
    expect(calculatePercentage("", "10").status).toBe("idle");
    expect(calculatePercentage("100", "").status).toBe("idle");
  });

  it("rejects invalid input", () => {
    expect(calculatePercentage("abc", "10").status).toBe("error");
  });

  it("computes the result", () => {
    expect(calculatePercentage("250", "15")).toEqual({ status: "ok", value: 37.5 });
  });
});
