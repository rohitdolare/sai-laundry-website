import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { BranchCard } from "@/components/sections/BranchCard";
import { branches } from "@/content/branches";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "branches" });
  return { title: t("title") };
}

export default async function BranchesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("branches");
  const messages = (await import(`../../../../messages/${locale}.json`)).default;
  const whatsappMessage = messages.whatsappMessage as string;

  return (
    <div className="pt-24 md:pt-28">
      <section className="section-pad">
        <div className="container-x">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("subtitle")}
            className="mb-12"
          />
          <p className="mb-8 text-sm text-muted">{t("sameRates")}</p>
          <div className="space-y-8">
            {branches.map((branch, i) => (
              <BranchCard
                key={branch.id}
                branch={branch}
                whatsappMessage={whatsappMessage}
                index={i}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
