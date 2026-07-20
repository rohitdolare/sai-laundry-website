"use client";

import { Phone, Shirt } from "lucide-react";
import { useTranslations } from "next-intl";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { IconFrame } from "@/components/ui/IconFrame";
import { services, serviceGroups } from "@/content/services";
import { serviceIcons } from "@/lib/icons";
import { defaultCallHref } from "@/lib/contact";

export function ServicesContent() {
  const t = useTranslations("services");
  const tc = useTranslations("common");

  return (
    <>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="pb-[clamp(4rem,8vw,8rem)] pt-10">
        <div className="container-x space-y-16">
          {serviceGroups.map((group, groupIndex) => {
            const groupServices = services.filter((s) => s.group === group);
            return (
              <div key={group}>
                <Reveal>
                  <div className="mb-5 flex items-baseline gap-4">
                    <span className="font-display text-3xl text-gold/40">
                      0{groupIndex + 1}
                    </span>
                    <p className="text-xs uppercase tracking-[0.22em] text-gold">
                      {t(`groups.${group}`)}
                    </p>
                  </div>
                  <div className="mb-5 h-px w-full bg-gradient-to-r from-gold/50 to-transparent" />
                </Reveal>
                <Stagger className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                  {groupServices.map((service) => {
                    const Icon = serviceIcons[service.id] ?? Shirt;
                    return (
                      <StaggerItem
                        key={service.id}
                        className="group bg-bg-elevated p-6 md:p-8"
                      >
                        <IconFrame icon={Icon} className="mb-5" />
                        <p className="font-display text-2xl text-ink transition-colors group-hover:text-gold-soft">
                          {t(`items.${service.id}.title`)}
                        </p>
                        <p className="mt-3 text-sm leading-relaxed text-muted">
                          {t(`items.${service.id}.desc`)}
                        </p>
                        <div className="mt-5 space-y-1.5 border-t border-line pt-4 text-xs text-muted">
                          <p>
                            <span className="text-gold/80">
                              {tc("bestFor")}:{" "}
                            </span>
                            {t(`bestFor.${service.bestForKey}`)}
                          </p>
                          <p>
                            <span className="text-gold/80">
                              {tc("turnaround")}:{" "}
                            </span>
                            {t(`turnaround.${service.turnaroundKey}`)}
                          </p>
                        </div>
                      </StaggerItem>
                    );
                  })}
                </Stagger>
              </div>
            );
          })}

          <div className="flex flex-col items-start gap-4 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-muted">{t("cta")}</p>
            <Button href={defaultCallHref()}>
              <Phone className="size-4" />
              {tc("callNow")}
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
