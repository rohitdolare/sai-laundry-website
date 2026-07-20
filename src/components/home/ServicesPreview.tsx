"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { IconFrame } from "@/components/ui/IconFrame";
import { featuredServiceIds } from "@/content/services";
import { serviceIcons } from "@/lib/icons";
import { Shirt } from "lucide-react";

export function ServicesPreview() {
  const t = useTranslations("home");
  const ts = useTranslations("services");
  const tc = useTranslations("common");

  return (
    <section className="section-pad">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow={t("servicesEyebrow")}
            title={t("servicesTitle")}
          />
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center text-sm tracking-wide text-gold hover:text-gold-soft"
          >
            {tc("seeAll")} →
          </Link>
        </div>

        <Stagger className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {featuredServiceIds.map((id) => {
            const Icon = serviceIcons[id] ?? Shirt;
            return (
              <StaggerItem
                key={id}
                className="group bg-bg-elevated p-6 transition-colors hover:bg-surface md:p-8"
              >
                <IconFrame icon={Icon} className="mb-5" />
                <p className="font-display text-2xl text-ink transition-colors group-hover:text-gold-soft">
                  {ts(`items.${id}.title`)}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {ts(`items.${id}.desc`)}
                </p>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
