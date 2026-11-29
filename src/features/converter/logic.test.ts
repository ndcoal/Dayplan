import { describe, expect, it } from "vitest";
import { categoryForUnit, convert, factorStatement } from "./logic";

describe("convert", () => {
  it("converts length using documented factors", () => {
    expect(convert(1, "km", "mi")).toBeCloseTo(0.621371192237334, 10);
    expect(convert(5, "km", "mi")).toBeCloseTo(3.106855961, 6);
    expect(convert(10, "mi", "km")).toBeCloseTo(16.09344, 6);
    expect(convert(1, "mi", "km")).toBe(1.609344);
  });

  it("converts mass using documented factors", () => {
    expect(convert(1, "kg", "lb")).toBeCloseTo(2.2046226218, 6);
    expect(convert(100, "kg", "lb")).toBeCloseTo(220.46226218, 4);
    expect(convert(100, "lb", "kg")).toBeCloseTo(45.359237, 6);
  });

  it("converts temperature with the exact formulas", () => {
    expect(convert(0, "c", "f")).toBe(32);
    expect(convert(100, "c", "f")).toBe(212);
    expect(convert(98.6, "f", "c")).toBeCloseTo(37, 6);
    expect(convert(-40, "c", "f")).toBe(-40);
    expect(convert(-40, "f", "c")).toBe(-40);
    expect(convert(-15, "c", "f")).toBe(5);
  });

  it("returns the same value for identical units", () => {
    expect(convert(7, "km", "km")).toBe(7);
    expect(convert(7, "c", "c")).toBe(7);
  });

  it("returns NaN for mismatched categories and rejects invalid input", () => {
    expect(Number.isNaN(convert(1, "km", "kg"))).toBe(true);
    expect(Number.isNaN(convert(NaN, "km", "mi"))).toBe(true);
    expect(Number.isNaN(convert(1, "x", "mi"))).toBe(true);
  });
});

describe("categoryForUnit", () => {
  it("maps units to their categories", () => {
    expect(categoryForUnit("km")).toBe("length");
    expect(categoryForUnit("lb")).toBe("mass");
    expect(categoryForUnit("c")).toBe("temperature");
    expect(categoryForUnit("zz")).toBeNull();
  });
});

describe("factorStatement", () => {
  it("describes the factor in use", () => {
    expect(factorStatement("mi", "km")).toBe("1 mi = 1.609344 km");
    expect(factorStatement("kg", "lb")).toContain("2.204623");
    expect(factorStatement("c", "f")).toContain("9");
    expect(factorStatement("zz", "mi")).toBeNull();
  });
});
