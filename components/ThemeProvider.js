"use client";
import { createContext, useEffect, useState } from "react";

export const ThemeContext = createContext();

export default function ThemeProvider({ children }) {
  const [dark, setDark] = useState(false);

  // Read the saved theme after the first paint, since localStorage only exists in the browser
  useEffect(() => {
    const id = requestAnimationFrame(() => setDark(localStorage.getItem("theme") === "dark"));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  function toggleTheme() {
    localStorage.setItem("theme", dark ? "light" : "dark");
    setDark(!dark);
  }

  return <ThemeContext.Provider value={{ dark, toggleTheme }}>{children}</ThemeContext.Provider>;
}
