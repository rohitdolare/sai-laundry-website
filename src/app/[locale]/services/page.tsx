import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { services } from "@/content/services";
import { defaultCallHref } from "@/lib/contact";
import { Phone } from "lucide-react";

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
        <div className="container-x">
          <Stagger className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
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
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-12 flex flex-col items-start gap-4 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between">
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
