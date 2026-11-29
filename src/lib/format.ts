/**
 * Formats a numeric result for display with light grouping and sensible
 * precision. Very large or non-finite values get an explicit message instead
 * of "Infinity" or "NaN".
 */
export function formatResult(value: number): string {
  if (Number.isNaN(value)) return "Not a number";
  if (!Number.isFinite(value)) return "Result is too large to display";

  const abs = Math.abs(value);
  let digits = 2;
  if (abs !== 0 && abs < 1) digits = 6;
  else if (abs < 1000) digits = 4;

  return value.toLocaleString("en-US", { maximumFractionDigits: digits });
}

/** Formats a clock value as MM:SS, clamping negatives to 00:00. */
export function formatClock(totalSeconds: number): string {
  const safe = Number.isFinite(totalSeconds) && totalSeconds > 0 ? Math.floor(totalSeconds) : 0;
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

/** Renders a reading-time estimate from a raw word count at 200 wpm. */
export function formatReadingTime(words: number): string {
  if (!Number.isFinite(words) || words <= 0) return "0 min";
  if (words < 200) return "< 1 min";
  return `${Math.ceil(words / 200)} min`;
}

/** Returns a local-timezone ISO date string (YYYY-MM-DD) for a Date. */
export function toLocalISODate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/** Formats an ISO date (YYYY-MM-DD) as a long English date, e.g. 15 March 2026. */
export function formatISODateLong(iso: string): string {
  const date = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric" }).format(date);
}
