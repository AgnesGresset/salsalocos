"use client";

import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { focusRingClass } from "@/components/styles";

const themes = [
  { id: "tedoy", label: "TeDoy" },
  { id: "vengo", label: "Vengo" },
  { id: "compaygato", label: "CompayGato" },
] as const;

const emptySubscribe = () => () => {};

const buttonClass = `${focusRingClass} border-secondary rounded-full border px-3 py-1 text-sm`;

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  return (
    <div className="flex gap-2" role="group" aria-label="Theme">
      {themes.map((t) => {
        const pressed = mounted && theme === t.id;
        return (
          <button
            key={t.id}
            type="button"
            aria-pressed={pressed}
            onClick={() => setTheme(t.id)}
            className={`${buttonClass} ${pressed ? "bg-primary text-tertiary" : "text-primary"}`}
          >
            {t.label}
          </button>
        );
      })}
    </div>
  );
}
