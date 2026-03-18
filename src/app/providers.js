"use client";

import { useState, useEffect, createContext } from "react";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { getTheme } from "./theme";

export const ThemeModeContext = createContext(null);

export default function Providers({ children }) {
  const [mode, setMode] = useState("dark");

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    setMode(stored === "light" ? "light" : "dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark-mode", mode === "dark");
    document.body.classList.toggle("dark-mode", mode === "dark");
    localStorage.setItem("theme", mode);
  }, [mode]);

  const toggleDarkMode = () => {
    setMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeModeContext.Provider value={{ mode, toggleDarkMode }}>
      <ThemeProvider theme={getTheme(mode)}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}
