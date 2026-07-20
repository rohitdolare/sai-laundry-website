"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { useTranslations } from "next-intl";
import { pricing, type PriceCategory } from "@/content/pricing";
import { cn } from "@/lib/cn";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

function formatPrice(value: number | null, na: string) {
  if (value === null) return na;
  return `₹${value}`;
}

export function PriceTable({
  initialCategory = "mens",
}: {
  initialCategory?: PriceCategory["id"];
}) {
  const t = useTranslations("pricing");
  const tc = useTranslations("common");
  const [active, setActive] = useState<PriceCategory["id"]>(initialCategory);
  const category = pricing.find((c) => c.id === active)!;

  return (
    <div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {pricing.map((cat) => {
          const isActive = cat.id === active;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={cn(
                "relative shrink-0 snap-start rounded-[var(--radius)] px-5 py-2.5 text-sm tracking-wide transition-colors min-h-11",
                isActive ? "text-bg" : "text-muted hover:text-ink",
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="price-tab"
                  className="absolute inset-0 rounded-[var(--radius)] bg-gold"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative z-10">{t(`categories.${cat.id}`)}</span>
            </button>
          );
        })}
      </div>

      {/* Desktop table */}
      <div className="hidden md:block">
        <div className="grid grid-cols-[1.6fr_0.7fr_0.7fr] gap-4 border-b border-line pb-3 text-xs uppercase tracking-[0.18em] text-muted">
          <span>Item</span>
          <span className="text-right">{tc("iron")}</span>
          <span className="text-right">{tc("dryClean")}</span>
        </div>
        <Stagger key={active}>
          {category.items.map((row) => (
            <StaggerItem key={row.item}>
              <div className="grid grid-cols-[1.6fr_0.7fr_0.7fr] gap-4 border-b border-line/60 py-4 transition-colors hover:bg-gold-dim/40">
                <span className="text-ink">{row.item}</span>
                <span className="text-right tabular-nums text-ink/90">
                  {formatPrice(row.iron, tc("na"))}
                </span>
                <span className="text-right tabular-nums text-ink/90">
                  {formatPrice(row.dryClean, tc("na"))}
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>

      {/* Mobile stacked blocks */}
      <Stagger className="space-y-3 md:hidden" key={`m-${active}`}>
        {category.items.map((row) => (
          <StaggerItem key={row.item}>
            <div className="border border-line bg-surface/60 px-4 py-4">
              <p className="font-medium text-ink">{row.item}</p>
              <div className="mt-3 flex justify-between text-sm">
                <span className="text-muted">
                  {tc("iron")}:{" "}
                  <span className="text-ink tabular-nums">
                    {formatPrice(row.iron, tc("na"))}
                  </span>
                </span>
                <span className="text-muted">
                  {tc("dryClean")}:{" "}
                  <span className="text-ink tabular-nums">
                    {formatPrice(row.dryClean, tc("na"))}
                  </span>
                </span>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>

      <p className="mt-6 text-sm text-muted">{t("note")}</p>
    </div>
  );
}
