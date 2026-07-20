"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { cn } from "@/lib/cn";

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-[var(--radius)] border border-line p-1 text-xs uppercase tracking-wider",
        className,
      )}
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => router.replace(pathname, { locale: l })}
          className={cn(
            "min-h-9 min-w-9 rounded-[var(--radius)] px-2 transition-colors",
            locale === l
              ? "bg-gold text-on-gold"
              : "text-muted hover:text-ink",
          )}
          aria-pressed={locale === l}
        >
          {l === "en" ? "EN" : "मर"}
        </button>
      ))}
    </div>
  );
}
