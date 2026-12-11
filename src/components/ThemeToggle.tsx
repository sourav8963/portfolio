"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const obs = new MutationObserver(cb);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => obs.disconnect();
}
const getSnapshot = () => document.documentElement.classList.contains("dark");
const getServerSnapshot = () => true;

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next = !dark;
    const root = document.documentElement;
    // Cross-fade colours briefly, then remove the class so hovers stay instant.
    root.classList.add("theme-transition");
    root.classList.toggle("dark", next);
    window.setTimeout(() => root.classList.remove("theme-transition"), 320);
    // Status bar / browser chrome follows the chosen theme, not only the OS setting.
    document.querySelectorAll('meta[name="theme-color"]').forEach((m) => {
      m.removeAttribute("media");
      m.setAttribute("content", next ? "#08090b" : "#f7f7f5");
    });
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={!dark}
      className="relative grid size-9 place-items-center rounded-full border border-line text-muted transition-colors duration-200 hover:text-fg active:scale-[0.96]"
    >
      <Sun size={16} className="absolute transition-[opacity,transform,filter] duration-300 ease-[var(--ease-out)] dark:scale-75 dark:opacity-0 dark:blur-[2px]" />
      <Moon size={16} className="absolute scale-75 opacity-0 blur-[2px] transition-[opacity,transform,filter] duration-300 ease-[var(--ease-out)] dark:scale-100 dark:opacity-100 dark:blur-none" />
    </button>
  );
}
