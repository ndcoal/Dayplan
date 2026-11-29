/**
 * Parses a YYYY-MM-DD string as a local calendar date.
 * Returns null for malformed or impossible dates such as 2026-02-30.
 */
export function parseISODate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return null;
  return date;
}

/** Days in a month (1-based month number), leap-year aware. */
export function daysInMonth(year: number, month1based: number): number {
  return new Date(year, month1based, 0).getDate();
}

export type AgeResult =
  | { status: "ok"; years: number; months: number; days: number }
  | { status: "error"; message: string };

/**
 * Completed calendar age from a birth date, relative to `today`.
 * Calendar-aware: the age increments on the birthday itself.
 */
export function ageFromBirthDate(birthIso: string, today: Date = new Date()): AgeResult {
  const birth = parseISODate(birthIso);
  if (!birth) return { status: "error", message: "Please pick a valid birth date." };

  const todayStart = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  if (birth.getTime() > todayStart.getTime()) {
    return { status: "error", message: "That date is in the future. Please pick a past birth date." };
  }

  const by = birth.getFullYear();
  const bm = birth.getMonth() + 1;
  const bd = birth.getDate();
  const ty = todayStart.getFullYear();
  const tm = todayStart.getMonth() + 1;
  const td = todayStart.getDate();

  let years = ty - by;
  let months = tm - bm;
  let days = td - bd;

  if (days < 0) {
    months -= 1;
    days += daysInMonth(ty, tm - 1);
  }
  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { status: "ok", years, months, days };
}

export type DateDiffResult =
  | { status: "ok"; days: number }
  | { status: "error"; message: string };

/**
 * Absolute number of calendar days between two dates. The start date itself
 * is not counted, so the same start and end date is 0 days.
 */
export function daysBetween(startIso: string, endIso: string): DateDiffResult {
  const start = parseISODate(startIso);
  const end = parseISODate(endIso);
  if (!start || !end) return { status: "error", message: "Please choose two valid dates." };

  const ms =
    Date.UTC(end.getFullYear(), end.getMonth(), end.getDate()) -
    Date.UTC(start.getFullYear(), start.getMonth(), start.getDate());

  return { status: "ok", days: Math.abs(Math.round(ms / 86_400_000)) };
}
