"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { DEFAULT_FOCUS_SECONDS, remainingSeconds } from "@/features/focus-timer/timer";
import { formatClock } from "@/lib/format";

/**
 * A 25-minute focus session. The countdown is computed from wall-clock
 * timestamps, so throttling of intervals in background tabs cannot make it
 * drift (a requirement from the interaction spec).
 */
export function FocusTimerTool() {
  const [secondsLeft, setSecondsLeft] = useState(DEFAULT_FOCUS_SECONDS);
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(false);
  const endAtRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const left = remainingSeconds(endAtRef.current ?? 0, Date.now());
      setSecondsLeft(left);
      if (left <= 0) {
        setRunning(false);
        setCompleted(true);
        endAtRef.current = null;
      }
    };
    tick();
    const interval = window.setInterval(tick, 250);
    return () => window.clearInterval(interval);
  }, [running]);

  const start = () => {
    setCompleted(false);
    endAtRef.current = Date.now() + secondsLeft * 1000;
    setRunning(true);
  };

  const pause = () => {
    const left = remainingSeconds(endAtRef.current ?? 0, Date.now());
    setSecondsLeft(left);
    endAtRef.current = null;
    setRunning(false);
  };

  const reset = () => {
    setRunning(false);
    setCompleted(false);
    endAtRef.current = null;
    setSecondsLeft(DEFAULT_FOCUS_SECONDS);
  };

  return (
    <div className="py-5 text-center">
      <p className="muted text-sm font-semibold">FOCUS SESSION</p>
      <p className="my-7 text-6xl font-bold tabular-nums tracking-tight sm:text-7xl" role="timer" aria-live={completed ? "assertive" : "off"}>
        {formatClock(secondsLeft)}
      </p>
      {completed ? (
        <p className="mb-5 font-semibold" style={{ color: "var(--accent)" }}>
          Focus session complete. Take a short break.
        </p>
      ) : null}
      <div className="flex justify-center gap-3">
        {running ? (
          <button type="button" className="btn btn-primary" onClick={pause}>
            <Pause size={17} aria-hidden="true" /> Pause
          </button>
        ) : (
          <button type="button" className="btn btn-primary" onClick={start} disabled={secondsLeft === 0}>
            <Play size={17} aria-hidden="true" /> {secondsLeft === DEFAULT_FOCUS_SECONDS ? "Start" : "Resume"}
          </button>
        )}
        <button type="button" className="btn" onClick={reset}>
          <RotateCcw size={16} aria-hidden="true" /> Reset
        </button>
      </div>
      <p className="muted mt-5 text-sm">
        A 25-minute focus session. The timer stays accurate if you switch tabs.
      </p>
    </div>
  );
}
