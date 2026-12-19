"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  mounted: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  toggleTheme: () => {},
  mounted: false,
});

const listeners = new Set<() => void>();

function readClientTheme(): Theme {
  if (typeof window === "undefined") return "dark";
  const stored = window.localStorage.getItem("sahil-theme") as Theme | null;
  if (stored === "light" || stored === "dark") return stored;
  return "dark";
}

function subscribeTheme(callback: () => void) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

const emptySubscribe = () => () => {};

function applyThemeClasses(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("light", theme === "light");
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const theme = useSyncExternalStore<Theme>(
    subscribeTheme,
    readClientTheme,
    () => "dark"
  );

  useEffect(() => {
    applyThemeClasses(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    const current = readClientTheme();
    const next: Theme = current === "dark" ? "light" : "dark";
    window.localStorage.setItem("sahil-theme", next);
    applyThemeClasses(next);
    listeners.forEach((l) => l());
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
