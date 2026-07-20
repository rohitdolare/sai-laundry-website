"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Counter } from "@/components/motion/Counter";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { IconFrame } from "@/components/ui/IconFrame";
import { whyIcons } from "@/lib/icons";
import { Sparkles } from "lucide-react";

const whyKeys = [
  "family",
  "quality",
  "pricing",
  "fast",
  "care",
  "community",
] as const;

export function WhyChooseUs() {
  const t = useTranslations("home");
  const tc = useTranslations("common");

  return (
    <section className="section-pad border-y border-line bg-bg-elevated">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <SectionHeader
              eyebrow={t("whyEyebrow")}
              title={t("whyTitle")}
            />
            <div className="mt-8">
              <p className="font-display text-6xl text-gold md:text-7xl">
                <Counter value={25} suffix="+" />
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted">
                {tc("yearsLabel")}
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex min-h-11 items-center text-sm tracking-wide text-gold hover:text-gold-soft"
              >
                {tc("learnMore")} →
              </Link>
            </div>
          </div>

          <Stagger className="grid gap-0 sm:grid-cols-2">
            {whyKeys.map((key, i) => {
              const Icon = whyIcons[key] ?? Sparkles;
              return (
                <StaggerItem
                  key={key}
                  className="border-t border-line py-5 sm:odd:pr-6 sm:even:border-l sm:even:pl-6"
                >
                  <div className="flex items-start gap-3">
                    <IconFrame icon={Icon} size="sm" />
                    <div>
                      <p className="text-xs text-gold/70">0{i + 1}</p>
                      <p className="mt-1 font-display text-xl text-ink md:text-2xl">
                        {t(`whyItems.${key}`)}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
