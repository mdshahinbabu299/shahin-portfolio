"use client";

import { useCallback, useSyncExternalStore } from "react";
import { IconMoon, IconSun } from "@/components/icons";

type Theme = "dark" | "light";

const STORAGE_KEY = "shahin-theme";
const EVENT = "shahin-theme-change";

/**
 * Inline script that applies the saved theme before first paint.
 * Prevents a flash of the wrong theme. Default is dark.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t!=="light"&&t!=="dark"){t="dark"}document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){}})();`;

function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/**
 * Reads the theme from the DOM (source of truth set by themeInitScript)
 * via useSyncExternalStore, so there is no setState-in-effect and no hydration mismatch.
 */
export function ThemeToggle() {
  const theme = useSyncExternalStore<Theme>(subscribe, readTheme, () => "dark");

  const toggle = useCallback(() => {
    const next: Theme = readTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage blocked — theme still applies for this session */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);

  const nextLabel = theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={nextLabel}
      title={nextLabel}
      className="relative grid size-10 place-items-center rounded-full border border-line bg-surface text-ink transition-colors hover:border-line-strong hover:text-brand"
    >
      <span aria-hidden="true" className="relative block size-5">
        <IconSun
          size={20}
          className={`absolute inset-0 transition-all duration-300 ${
            theme === "dark" ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"
          }`}
        />
        <IconMoon
          size={20}
          className={`absolute inset-0 transition-all duration-300 ${
            theme === "light" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-50 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}
