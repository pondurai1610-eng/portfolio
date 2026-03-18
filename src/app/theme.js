"use client";

import { createTheme } from "@mui/material/styles";

export const getTheme = (mode) =>
  createTheme({
    palette: {
      mode,
      primary: {
        main: "#6366F1",
      },
      background: {
        default: mode === "light" ? "#ffffff" : "#0f0f0f",
        paper: mode === "light" ? "#ffffff" : "#1a1a1a",
      },
      text: {
        primary: mode === "light" ? "#111" : "#fff",
      },
    },
    typography: {
      fontFamily: "Inter, sans-serif",
    },
  });
