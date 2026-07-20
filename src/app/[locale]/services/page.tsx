import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Phone } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { services, serviceGroups } from "@/content/services";
import { defaultCallHref } from "@/lib/contact";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "services" });
  return { title: t("title") };
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const tc = await getTranslations("common");

  return (
    <div className="pt-24 md:pt-28">
      <section className="section-pad !pb-8">
        <div className="container-x">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
          />
        </div>
      </section>

      <section className="pb-[clamp(4rem,8vw,8rem)]">
        <div className="container-x space-y-16">
          {serviceGroups.map((group) => {
            const groupServices = services.filter((s) => s.group === group);
            return (
              <div key={group}>
                <Reveal>
                  <p className="text-xs uppercase tracking-[0.22em] text-gold">
                    {t(`groups.${group}`)}
                  </p>
                </Reveal>
                <Stagger className="mt-5 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                  {groupServices.map((service) => (
                    <StaggerItem
                      key={service.id}
                      className="bg-bg p-6 md:p-8"
                    >
                      <p className="font-display text-2xl text-ink">
                        {t(`items.${service.id}.title`)}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {t(`items.${service.id}.desc`)}
                      </p>
                      <div className="mt-5 space-y-1.5 border-t border-line pt-4 text-xs text-muted">
                        <p>
                          <span className="text-gold/80">{tc("bestFor")}: </span>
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
                  ))}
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
    </div>
  );
}
