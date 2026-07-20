"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import {
  pricing,
  type PriceCategoryId,
  type PriceItem,
} from "@/content/pricing";
import { cn } from "@/lib/cn";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

function formatPrice(
  item: PriceItem,
  field: "iron" | "dryClean",
  askLabel: string,
  na: string,
) {
  if (item.ask) return askLabel;
  const value = item[field];
  if (value === null) return na;
  return `₹${value}`;
}

const validCategories = new Set(pricing.map((c) => c.id));

export function PriceTable({
  initialCategory = "mens",
}: {
  initialCategory?: PriceCategoryId;
}) {
  const t = useTranslations("pricing");
  const tc = useTranslations("common");
  const searchParams = useSearchParams();
  const fromQuery = searchParams.get("category") as PriceCategoryId | null;

  const [active, setActive] = useState<PriceCategoryId>(
    fromQuery && validCategories.has(fromQuery) ? fromQuery : initialCategory,
  );
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (fromQuery && validCategories.has(fromQuery)) {
      setActive(fromQuery);
    }
  }, [fromQuery]);

  const category = pricing.find((c) => c.id === active)!;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return category.items;
    return category.items.filter((item) => {
      const name = t(`items.${item.id}`).toLowerCase();
      const note = item.noteKey
        ? t(`notes.${item.noteKey}`).toLowerCase()
        : "";
      return name.includes(q) || note.includes(q);
    });
  }, [category.items, query, t]);

  return (
    <div>
      <div className="sticky top-16 z-20 -mx-4 mb-6 border-b border-line bg-bg/95 px-4 py-3 backdrop-blur-md md:top-20 md:mx-0 md:px-0">
        <div className="mb-3 flex gap-2 overflow-x-auto pb-1 snap-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {pricing.map((cat) => {
            const isActive = cat.id === active;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setActive(cat.id);
                  setQuery("");
                }}
                className={cn(
                  "relative min-h-11 shrink-0 snap-start rounded-[var(--radius)] px-5 py-2.5 text-sm tracking-wide transition-colors",
                  isActive ? "text-on-gold" : "text-muted hover:text-ink",
                )}
              >
                {isActive ? (
                  <motion.span
                    layoutId="price-tab"
                    className="absolute inset-0 rounded-[var(--radius)] bg-gold"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative z-10">
                  {t(`categories.${cat.id}`)}
                </span>
              </button>
            );
          })}
        </div>

        <label className="relative block">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="min-h-11 w-full rounded-[var(--radius)] border border-line bg-surface py-2.5 pl-10 pr-4 text-sm text-ink outline-none transition-colors placeholder:text-muted focus:border-gold/50"
          />
        </label>
      </div>

      <div className="hidden md:block">
        <div className="grid grid-cols-[1.6fr_0.7fr_0.7fr] gap-4 border-b border-line pb-3 text-xs uppercase tracking-[0.18em] text-muted">
          <span>Item</span>
          <span className="text-right">{tc("iron")}</span>
          <span className="text-right">{tc("dryClean")}</span>
        </div>
        <Stagger key={`${active}-${query}`}>
          {filtered.length === 0 ? (
            <p className="py-8 text-sm text-muted">{t("noResults")}</p>
          ) : (
            filtered.map((row) => (
              <StaggerItem key={row.id}>
                <div className="grid grid-cols-[1.6fr_0.7fr_0.7fr] gap-4 border-b border-line/60 py-4 transition-colors hover:bg-gold-dim/40">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-ink">{t(`items.${row.id}`)}</span>
                      {row.ask ? (
                        <span className="rounded-[var(--radius)] border border-gold/30 bg-gold-dim px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold">
                          {tc("askAtCounter")}
                        </span>
                      ) : null}
                      {row.popular ? (
                        <span className="text-[10px] uppercase tracking-wider text-muted">
                          {t("popularBadge")}
                        </span>
                      ) : null}
                    </div>
                    {row.noteKey ? (
                      <p className="mt-1 text-xs text-muted">
                        {t(`notes.${row.noteKey}`)}
                      </p>
                    ) : null}
                  </div>
                  <span className="text-right tabular-nums text-ink/90">
                    {formatPrice(row, "iron", tc("askAtCounter"), tc("na"))}
                  </span>
                  <span className="text-right tabular-nums text-ink/90">
                    {formatPrice(row, "dryClean", tc("askAtCounter"), tc("na"))}
                  </span>
                </div>
              </StaggerItem>
            ))
          )}
        </Stagger>
      </div>

      <Stagger className="space-y-3 md:hidden" key={`m-${active}-${query}`}>
        {filtered.length === 0 ? (
          <p className="py-6 text-sm text-muted">{t("noResults")}</p>
        ) : (
          filtered.map((row) => (
            <StaggerItem key={row.id}>
              <div className="border border-line bg-surface px-4 py-4">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium text-ink">{t(`items.${row.id}`)}</p>
                  {row.ask ? (
                    <span className="rounded-[var(--radius)] border border-gold/30 bg-gold-dim px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold">
                      {tc("askAtCounter")}
                    </span>
                  ) : null}
                </div>
                {row.noteKey ? (
                  <p className="mt-1 text-xs text-muted">
                    {t(`notes.${row.noteKey}`)}
                  </p>
                ) : null}
                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-muted">
                    {tc("iron")}:{" "}
                    <span className="text-ink tabular-nums">
                      {formatPrice(row, "iron", tc("askAtCounter"), tc("na"))}
                    </span>
                  </span>
                  <span className="text-muted">
                    {tc("dryClean")}:{" "}
                    <span className="text-ink tabular-nums">
                      {formatPrice(
                        row,
                        "dryClean",
                        tc("askAtCounter"),
                        tc("na"),
                      )}
                    </span>
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))
        )}
      </Stagger>

      <div className="mt-8 border border-line bg-surface p-5 md:p-6">
        <p className="text-xs uppercase tracking-[0.18em] text-gold">
          {t("policyTitle")}
        </p>
        <ul className="mt-3 space-y-2 text-sm text-muted">
          {(
            [
              "turnaroundIron",
              "turnaroundDry",
              "sameBranches",
              "askCounter",
            ] as const
          ).map((key) => (
            <li key={key} className="flex gap-2">
              <span className="mt-2 size-1 shrink-0 rounded-full bg-gold" />
              {t(`policies.${key}`)}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-6 text-sm text-muted">{t("note")}</p>
    </div>
  );
}
