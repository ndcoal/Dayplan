"use client";

import { useCallback, useEffect, useState } from "react";

export type ThemeChoice = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export const THEME_STORAGE_KEY = "daywise-theme";

function mediaQuery(): MediaQueryList | null {
  return typeof window !== "undefined" && "matchMedia" in window
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;
}

export function resolveTheme(choice: ThemeChoice): ResolvedTheme {
  if (choice === "system") return mediaQuery()?.matches ? "dark" : "light";
  return choice;
}

function applyThemeClass(resolved: ResolvedTheme): void {
  document.documentElement.classList.toggle("dark", resolved === "dark");
}

/**
 * Theme state with persistence and system-preference support. The stored
 * choice is applied by an inline head script before hydration to avoid a
 * flash of the wrong theme; this hook keeps React in sync afterwards.
 */
export function useTheme() {
  const [choice, setChoiceState] = useState<ThemeChoice>("system");
  const [resolved, setResolved] = useState<ResolvedTheme>("light");

  useEffect(() => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem(THEME_STORAGE_KEY);
    } catch {
      stored = null;
    }
    const initial: ThemeChoice =
      stored === "light" || stored === "dark" || stored === "system" ? stored : "system";

    setChoiceState(initial);
    const initialResolved = resolveTheme(initial);
    setResolved(initialResolved);
    applyThemeClass(initialResolved);

    const media = mediaQuery();
    const onSystemChange = () => {
      // Re-resolve only while following the system preference.
      const current = (() => {
        try {
          return localStorage.getItem(THEME_STORAGE_KEY);
        } catch {
          return null;
        }
      })();
      if (current !== "light" && current !== "dark") {
        const next = resolveTheme("system");
        setResolved(next);
        applyThemeClass(next);
      }
    };
    media?.addEventListener("change", onSystemChange);
    return () => media?.removeEventListener("change", onSystemChange);
  }, []);

  const setChoice = useCallback((next: ThemeChoice) => {
    setChoiceState(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Preference simply will not persist; the session value still applies.
    }
    const nextResolved = resolveTheme(next);
    setResolved(nextResolved);
    applyThemeClass(nextResolved);
  }, []);

  const toggle = useCallback(() => {
    setChoice(resolved === "dark" ? "light" : "dark");
  }, [resolved, setChoice]);

  return { choice, resolved, setChoice, toggle };
}
