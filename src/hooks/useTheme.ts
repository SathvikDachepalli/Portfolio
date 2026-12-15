import { useEffect, useState } from "react";

export type Theme = "dark" | "light";
/** "system" follows the OS; "dark" / "light" are manual choices that persist across visits. */
export type ThemeMode = "system" | Theme;

const STORAGE_KEY = "theme";
const LIGHT_QUERY = "(prefers-color-scheme: light)";
const THEME_COLOR: Record<Theme, string> = { dark: "#080A09", light: "#F8F9F6" };

function readMode(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
}

function systemTheme(): Theme {
  return window.matchMedia(LIGHT_QUERY).matches ? "light" : "dark";
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[theme]);
}

/** index.html resolves the first theme before paint; this hook keeps it in sync afterwards. */
export function useTheme() {
  const [mode, setModeState] = useState<ThemeMode>(readMode);
  const [system, setSystem] = useState<Theme>(systemTheme);
  const theme: Theme = mode === "system" ? system : mode;

  useEffect(() => {
    const mq = window.matchMedia(LIGHT_QUERY);
    const onChange = () => setSystem(mq.matches ? "light" : "dark");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const setMode = (next: ThemeMode) => {
    if (next === mode) return;
    const resolved = next === "system" ? systemTheme() : next;
    const commit = () => {
      applyTheme(resolved);
      setModeState(next);
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (doc.startViewTransition && !reduced && resolved !== theme) doc.startViewTransition(commit);
    else commit();
    try {
      if (next === "system") localStorage.removeItem(STORAGE_KEY);
      else localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be unavailable (private mode); the choice still applies for this visit.
    }
  };

  return { mode, theme, setMode };
}
