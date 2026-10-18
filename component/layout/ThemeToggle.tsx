"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const ThemeToggle = () => {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const currentTheme =
      document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    const syncTimer = window.setTimeout(() => setTheme(currentTheme), 0);

    return () => window.clearTimeout(syncTimer);
  }, []);

  useEffect(() => {
    if (!theme) return;

    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const isDark = theme === "dark";
  const nextTheme: Theme = isDark ? "light" : "dark";
  const label = `Switch to ${nextTheme} mode`;

  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={() => setTheme(nextTheme)}
      className="group grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-black/10 bg-white/65 text-lg leading-none text-[#56534d] shadow-sm backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-black/20 hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand dark:border-white/10 dark:bg-white/6 dark:text-white/70 dark:hover:border-white/20 dark:hover:bg-white/10 dark:hover:text-white"
    >
      <span
        key={nextTheme}
        aria-hidden="true"
        className="inline-block transition-transform duration-300 group-hover:rotate-12"
      >
        {isDark ? "☼" : "☾"}
      </span>
    </button>
  );
};

export default ThemeToggle;
