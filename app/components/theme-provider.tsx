"use client";

import { Moon, Sun } from "lucide-react";
import { createContext, useContext, useSyncExternalStore, type ReactNode } from "react";

type Theme = "cream" | "forest";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);
const themeStorageKey = "aditya-portfolio-theme";
const themeChangeEvent = "aditya-portfolio-theme-change";

function readTheme(): Theme {
  try {
    const savedTheme = window.localStorage.getItem(themeStorageKey);
    return savedTheme === "forest" ? "forest" : "cream";
  } catch {
    return "cream";
  }
}

function subscribeToTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(themeChangeEvent, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(themeChangeEvent, callback);
  };
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const theme = useSyncExternalStore<Theme>(subscribeToTheme, readTheme, () => "cream");

  function toggleTheme() {
    const nextTheme = theme === "cream" ? "forest" : "cream";
    try {
      window.localStorage.setItem(themeStorageKey, nextTheme);
    } catch {
      // Keep the active theme for this visit when browser storage is unavailable.
    }
    window.dispatchEvent(new Event(themeChangeEvent));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div className="theme-root" data-theme={theme}>{children}</div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "cream" ? "forest" : "cream"} theme`}
      title="Change color theme"
    >
      {theme === "cream" ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
      <span>{theme === "cream" ? "Night" : "Day"}</span>
    </button>
  );
}
