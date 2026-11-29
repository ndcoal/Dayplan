export const DEFAULT_FOCUS_SECONDS = 25 * 60;

/**
 * Seconds remaining until the given end timestamp. Uses wall-clock
 * timestamps so background-tab interval throttling cannot make the
 * countdown drift. Always clamps at zero.
 */
export function remainingSeconds(endAtMs: number, nowMs: number): number {
  if (!Number.isFinite(endAtMs) || !Number.isFinite(nowMs)) return 0;
  return Math.max(0, Math.ceil((endAtMs - nowMs) / 1000));
}
