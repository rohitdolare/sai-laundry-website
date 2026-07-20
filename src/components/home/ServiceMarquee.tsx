"use client";

import { useTranslations } from "next-intl";

const KEYS = [
  "laundry",
  "dryCleaning",
  "ironing",
  "steamIroning",
  "washFold",
  "blanketCleaning",
  "curtainCleaning",
  "weddingWear",
] as const;

/** Slow horizontal service marquee — light engagement, not noisy */
export function ServiceMarquee() {
  const t = useTranslations("services");
  const items = [...KEYS, ...KEYS];

  return (
    <div className="relative overflow-hidden border-y border-line bg-bg-elevated py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg-elevated to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg-elevated to-transparent" />
      <div className="animate-marquee flex w-max gap-0">
        {items.map((key, i) => (
          <span
            key={`${key}-${i}`}
            className="flex items-center gap-6 px-6 text-xs uppercase tracking-[0.22em] text-muted"
          >
            <span className="text-ink/80">{t(`items.${key}.title`)}</span>
            <span
              className="size-1 rotate-45 border border-gold/60"
              aria-hidden
            />
          </span>
        ))}
      </div>
    </div>
  );
}
