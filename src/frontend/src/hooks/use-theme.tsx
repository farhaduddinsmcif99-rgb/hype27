// Theme hook — reads/writes localStorage 'theme', default dark
import { useCallback, useEffect, useState } from "react";

type Theme = "dark" | "light";

// Set dark class synchronously before first render to avoid flash
const getInitialTheme = (): Theme => {
  const saved = localStorage.getItem("theme") as Theme;
  const theme = saved ?? "dark";
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }
  return theme;
};

export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  const setTheme = useCallback((next: Theme) => {
    localStorage.setItem("theme", next);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return { theme, setTheme, toggleTheme, isDark: theme === "dark" };
}
