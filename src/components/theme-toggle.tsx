"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      aria-label="Switch theme"
      className="footer-icon cursor-pointer"
    >
      <svg viewBox="0 0 24 24" aria-hidden className="dark:hidden">
        <path d="M20 14.5A8.5 8.5 0 1 1 9.5 4A7 7 0 0 0 20 14.5Z" />
      </svg>
      <svg viewBox="0 0 24 24" aria-hidden className="hidden dark:block">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6.4 6.4M17.6 17.6L19 19M5 19L6.4 17.6M17.6 6.4L19 5" />
      </svg>
    </button>
  );
}
