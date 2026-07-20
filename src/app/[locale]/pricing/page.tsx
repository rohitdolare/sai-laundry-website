import type { Metadata } from "next";
import { Suspense } from "react";
import { Phone } from "lucide-react";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { PageHero } from "@/components/ui/PageHero";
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
    <div>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />
      <section className="section-pad !pt-10">
        <div className="container-x">
          <Suspense
            fallback={
              <div className="py-20 text-center text-sm text-muted">…</div>
            }
          >
            <PriceTable />
          </Suspense>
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
