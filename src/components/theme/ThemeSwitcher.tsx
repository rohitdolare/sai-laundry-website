"use client";

import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { useTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/cn";
import type { ThemeId } from "@/lib/theme";

const options: { id: ThemeId; icon: typeof Sun }[] = [
  { id: "navy", icon: Sun },
  { id: "noir", icon: Moon },
];

export function ThemeSwitcher({ className }: { className?: string }) {
  const t = useTranslations("theme");
  const { theme, setTheme } = useTheme();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-[var(--radius)] border border-line p-1",
        className,
      )}
      role="group"
      aria-label={t("label")}
    >
      {options.map(({ id, icon: Icon }) => {
        const active = theme === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setTheme(id)}
            className={cn(
              "inline-flex min-h-9 min-w-9 items-center justify-center rounded-[var(--radius)] transition-colors",
              active
                ? "bg-gold text-on-gold"
                : "text-muted hover:text-ink",
            )}
            aria-label={t(id)}
            aria-pressed={active}
            title={t(id)}
          >
            <Icon className="size-4" strokeWidth={1.75} />
          </button>
        );
      })}
    </div>
  );
}
