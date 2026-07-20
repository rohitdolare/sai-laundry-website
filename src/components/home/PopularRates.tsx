"use client";

import Image from "next/image";
import { Shirt } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { IconFrame } from "@/components/ui/IconFrame";
import { ArtOrnament } from "@/components/ui/Art";
import { getPopularItems } from "@/content/pricing";
import { popularItemIcons } from "@/lib/icons";

export function PopularRates() {
  const t = useTranslations("home");
  const tp = useTranslations("pricing");
  const tc = useTranslations("common");
  const items = getPopularItems();

  return (
    <section className="section-pad relative overflow-hidden border-y border-line bg-bg-elevated">
      <div
        className="pointer-events-none absolute -right-16 top-8 h-56 w-56 rounded-full bg-gold-dim blur-3xl"
        aria-hidden
      />
      <div className="container-x">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow={t("popularEyebrow")}
            title={t("popularTitle")}
          />
          <Link
            href="/pricing"
            className="inline-flex min-h-11 items-center text-sm tracking-wide text-gold hover:text-gold-soft"
          >
            {t("pricingCta")} →
          </Link>
        </div>
        <ArtOrnament className="mt-6 justify-start" />

        <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ categoryId, item, image }) => {
            const Icon = popularItemIcons[item.id] ?? Shirt;
            return (
              <StaggerItem key={item.id}>
                <Link
                  href={`/pricing?category=${categoryId}`}
                  className="group relative flex h-full flex-col overflow-hidden border border-line bg-surface transition-colors hover:border-gold/45"
                >
                  <div className="relative h-36 overflow-hidden md:h-40">
                    {image ? (
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="(max-width:768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-bg-inverse/20" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/20 to-transparent" />
                    <div className="absolute left-4 top-4">
                      <IconFrame icon={Icon} size="sm" />
                    </div>
                    <div className="absolute bottom-3 right-4 rounded-[var(--radius)] border border-gold/30 bg-surface/90 px-2 py-1 text-[10px] uppercase tracking-[0.16em] text-gold backdrop-blur-sm">
                      {tp(`categories.${categoryId}`)}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5 pt-3">
                    <p className="font-display text-xl text-ink transition-colors group-hover:text-gold-soft md:text-2xl">
                      {tp(`items.${item.id}`)}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                          {tc("iron")}
                        </p>
                        <p className="mt-1 font-display text-lg tabular-nums text-ink">
                          {item.iron !== null
                            ? `₹${item.iron}`
                            : tc("askAtCounter")}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.16em] text-muted">
                          {tc("dryClean")}
                        </p>
                        <p className="mt-1 font-display text-lg tabular-nums text-ink">
                          {item.dryClean !== null
                            ? `₹${item.dryClean}`
                            : tc("askAtCounter")}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
        <p className="mt-6 text-xs text-muted">{tc("sameRates")}</p>
      </div>
    </section>
  );
}
