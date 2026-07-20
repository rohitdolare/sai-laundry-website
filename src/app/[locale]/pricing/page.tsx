import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PriceTable } from "@/components/ui/PriceTable";
import { Button } from "@/components/ui/Button";
import { defaultCallHref } from "@/lib/contact";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing" });
  return { title: t("title") };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("pricing");

  return (
    <div className="pt-24 md:pt-28">
      <section className="section-pad">
        <div className="container-x">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
            className="mb-10"
          />
          <PriceTable />
          <div className="mt-10">
            <Button href={defaultCallHref()}>
              <Phone className="size-4" />
              {t("callCustom")}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
