"use client";
import { useContext } from "react";
import { ThemeContext } from "./ThemeProvider";

export default function ThemeToggle() {
  const { dark, toggleTheme } = useContext(ThemeContext);
  return (
    <button onClick={toggleTheme} className="rounded border border-current px-3 py-1 text-sm">
      {dark ? "Light mode" : "Dark mode"}
    </button>
  );
}
