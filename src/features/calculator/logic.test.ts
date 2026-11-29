import { describe, expect, it } from "vitest";
import { calculate } from "./logic";

describe("calculate", () => {
  it("adds two numbers", () => {
    expect(calculate("2", "3", "add")).toEqual({ status: "ok", value: 5 });
  });

  it("supports negative results", () => {
    expect(calculate("2", "5", "subtract")).toEqual({ status: "ok", value: -3 });
  });

  it("supports decimals", () => {
    expect(calculate("4", "2.5", "multiply")).toEqual({ status: "ok", value: 10 });
  });

  it("divides and detects division by zero", () => {
    expect(calculate("10", "4", "divide")).toEqual({ status: "ok", value: 2.5 });
    expect(calculate("10", "0", "divide").status).toBe("error");
    expect(calculate("0", "5", "divide")).toEqual({ status: "ok", value: 0 });
  });

  it("is idle while inputs are empty", () => {
    expect(calculate("", "3", "add").status).toBe("idle");
    expect(calculate("  ", "3", "add").status).toBe("idle");
    expect(calculate("2", "", "add").status).toBe("idle");
  });

  it("rejects non-numeric input", () => {
    expect(calculate("abc", "3", "add").status).toBe("error");
    expect(calculate("2", "1e999", "add").status).toBe("error");
  });

  it("handles zero and large magnitudes", () => {
    expect(calculate("0", "0", "add")).toEqual({ status: "ok", value: 0 });
    expect(calculate("1e308", "10", "multiply")).toEqual({ status: "ok", value: Infinity });
  });
});
