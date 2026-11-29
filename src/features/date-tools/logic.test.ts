import { describe, expect, it } from "vitest";
import { ageFromBirthDate, daysBetween, daysInMonth, parseISODate } from "./logic";

describe("parseISODate", () => {
  it("accepts valid dates as local calendar dates", () => {
    const date = parseISODate("2026-03-15");
    expect(date).not.toBeNull();
    expect(date?.getFullYear()).toBe(2026);
    expect(date?.getMonth()).toBe(2);
    expect(date?.getDate()).toBe(15);
  });

  it("accepts leap days", () => {
    expect(parseISODate("2024-02-29")).not.toBeNull();
  });

  it("rejects impossible and malformed dates", () => {
    expect(parseISODate("2026-02-30")).toBeNull();
    expect(parseISODate("2026-13-01")).toBeNull();
    expect(parseISODate("2026-00-10")).toBeNull();
    expect(parseISODate("not-a-date")).toBeNull();
    expect(parseISODate("")).toBeNull();
  });
});

describe("daysInMonth", () => {
  it("is leap-year aware", () => {
    expect(daysInMonth(2024, 2)).toBe(29);
    expect(daysInMonth(2026, 2)).toBe(28);
    expect(daysInMonth(2026, 4)).toBe(30);
    expect(daysInMonth(2026, 12)).toBe(31);
  });
});

describe("ageFromBirthDate", () => {
  const today = new Date(2026, 5, 15); // 15 June 2026

  it("returns completed years on the birthday", () => {
    expect(ageFromBirthDate("1990-06-15", today)).toEqual({ status: "ok", years: 36, months: 0, days: 0 });
  });

  it("subtracts a year before the birthday", () => {
    expect(ageFromBirthDate("1990-06-16", today)).toEqual({ status: "ok", years: 35, months: 11, days: 30 });
  });

  it("handles a leap-day birth date", () => {
    // Convention: the birthday stays 29 February and rolls to 1 March in
    // non-leap years. On 28 Feb 2026 the birthday has not occurred yet, so
    // the age is exactly one day short of 26 years.
    expect(ageFromBirthDate("2000-02-29", new Date(2026, 1, 28))).toEqual({
      status: "ok", years: 25, months: 11, days: 30,
    });
    // On 1 March 2026 the birthday has passed.
    expect(ageFromBirthDate("2000-02-29", new Date(2026, 2, 1))).toEqual({
      status: "ok", years: 26, months: 0, days: 0,
    });
  });

  it("rejects future birth dates", () => {
    expect(ageFromBirthDate("2030-01-01", today).status).toBe("error");
    expect(ageFromBirthDate("2026-06-16", new Date(2026, 5, 15)).status).toBe("error");
  });

  it("rejects invalid dates", () => {
    expect(ageFromBirthDate("2026-02-30", today).status).toBe("error");
  });
});

describe("daysBetween", () => {
  it("returns 0 for the same day", () => {
    expect(daysBetween("2026-03-15", "2026-03-15")).toEqual({ status: "ok", days: 0 });
  });

  it("counts calendar days across a year boundary", () => {
    expect(daysBetween("2025-12-31", "2026-01-01")).toEqual({ status: "ok", days: 1 });
    expect(daysBetween("2025-12-01", "2026-01-31")).toEqual({ status: "ok", days: 61 });
  });

  it("handles leap years and month boundaries", () => {
    expect(daysBetween("2024-02-28", "2024-03-01")).toEqual({ status: "ok", days: 2 });
    expect(daysBetween("2023-02-28", "2023-03-01")).toEqual({ status: "ok", days: 1 });
  });

  it("is absolute for reversed date order", () => {
    expect(daysBetween("2026-01-01", "2025-12-01")).toEqual({ status: "ok", days: 31 });
  });

  it("rejects invalid dates", () => {
    expect(daysBetween("bad", "2026-01-01").status).toBe("error");
    expect(daysBetween("2026-01-01", "").status).toBe("error");
  });
});
