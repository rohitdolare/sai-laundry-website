"use client";

import { useTranslations } from "next-intl";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { IconFrame } from "@/components/ui/IconFrame";
import { ArtOrnament } from "@/components/ui/Art";
import { policies } from "@/content/policies";
import { howStepIcons } from "@/lib/icons";

export function HowItWorks() {
  const t = useTranslations("home");

  return (
    <section className="section-pad relative overflow-hidden">
      <div className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[var(--glow-ink-soft)] blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -left-16 bottom-0 h-56 w-56 rounded-full bg-gold-dim blur-3xl" aria-hidden />
      <div className="container-x">
        <SectionHeader
          eyebrow={t("howEyebrow")}
          title={t("howTitle")}
          align="center"
          className="mb-4"
        />
        <ArtOrnament className="mb-12" />
        <Stagger className="grid gap-10 md:grid-cols-3 md:gap-8">
          {policies.howItWorks.map((step, i) => {
            const Icon = howStepIcons[step.id];
            return (
              <StaggerItem
                key={step.id}
                className="relative border border-line bg-surface p-6 text-center md:p-8 md:text-left"
              >
                {i < policies.howItWorks.length - 1 ? (
                  <div
                    className="pointer-events-none absolute left-[calc(100%+0.25rem)] top-1/2 hidden h-px w-8 -translate-y-1/2 bg-gradient-to-r from-gold/50 to-transparent lg:block"
                    aria-hidden
                  />
                ) : null}
                <div className="flex flex-col items-center md:items-start">
                  <IconFrame icon={Icon} size="lg" />
                  <p className="mt-5 text-xs uppercase tracking-[0.2em] text-gold">
                    0{step.step}
                  </p>
                  <p className="mt-2 font-display text-2xl text-ink">
                    {t(`howSteps.${step.id}.title`)}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                    {t(`howSteps.${step.id}.body`)}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
