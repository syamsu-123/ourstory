import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { STORAGE_KEYS, THEMES } from "../utils/constants";

const ThemeContext = createContext(null);

const DEFAULT_THEME = THEMES[0].key;

function readStoredTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME);
    return THEMES.some((t) => t.key === stored) ? stored : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function ThemeProvider({ children }) {
  const [theme, setThemeState] = useState(readStoredTheme);

  const applyTheme = useCallback((nextTheme) => {
    const root = document.documentElement;
    root.classList.remove("dark", "light");
    root.classList.add(nextTheme);
    root.style.colorScheme = "dark";

    const active = THEMES.find((t) => t.key === nextTheme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta && active) meta.setAttribute("content", active.preview.app);
  }, []);

  useEffect(() => {
    applyTheme(theme);
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, theme);
    } catch {
      /* mode privat / storage penuh - abaikan, tema tetap aktif di sesi ini */
    }
  }, [theme, applyTheme]);

  /* Jaga sinkron jika tab lain mengubah tema. */
  useEffect(() => {
    const handleStorage = (event) => {
      if (event.key !== STORAGE_KEYS.THEME) return;
      const next = event.newValue;
      if (THEMES.some((t) => t.key === next)) {
        setThemeState(next);
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const setTheme = useCallback((nextTheme) => {
    if (THEMES.some((t) => t.key === nextTheme)) {
      setThemeState(nextTheme);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme, isDark: theme === "dark" }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
