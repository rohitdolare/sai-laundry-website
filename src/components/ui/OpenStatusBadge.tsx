"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { getOpenStatus } from "@/lib/hours";
import { cn } from "@/lib/cn";

export function OpenStatusBadge({
  className,
  compact = false,
  inverse = false,
}: {
  className?: string;
  compact?: boolean;
  inverse?: boolean;
}) {
  const t = useTranslations("common");
  const [status, setStatus] = useState<
    "open" | "closedToday" | "closedHours" | null
  >(null);

  useEffect(() => {
    setStatus(getOpenStatus());
  }, []);

  if (!status) {
    return (
      <span
        className={cn(
          "inline-flex items-center gap-1.5 text-xs",
          inverse ? "text-ink-inverse/60" : "text-muted",
          className,
        )}
      >
        <span className="size-1.5 rounded-full bg-line" />
        …
      </span>
    );
  }

  const label =
    status === "open"
      ? t("openNow")
      : status === "closedToday"
        ? t("closedTuesday")
        : t("closedNow");

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-xs",
        compact &&
          "rounded-[var(--radius)] border px-2 py-1 text-[10px] uppercase tracking-wider",
        status === "open"
          ? compact
            ? "border-emerald-600/30 text-emerald-700"
            : inverse
              ? "text-ink-inverse/90"
              : "text-ink/90"
          : compact
            ? "border-line text-muted"
            : inverse
              ? "text-ink-inverse/80"
              : "text-ink/90",
        className,
      )}
    >
      <span
        className={cn(
          "size-1.5 rounded-full",
          status === "open" ? "bg-emerald-500" : "bg-muted",
        )}
      />
      {label}
    </span>
  );
}
