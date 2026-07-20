import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { pricing } from "@/content/pricing";

export async function PricingTeaser() {
  const t = await getTranslations("home");
  const tc = await getTranslations("common");
  const sample = pricing[0].items.slice(0, 3);

  return (
    <section className="section-pad border-y border-line bg-bg-elevated">
      <div className="container-x grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">
        <div>
          <SectionHeader
            eyebrow={t("pricingEyebrow")}
            title={t("pricingTitle")}
          />
          <Link
            href="/pricing"
            className="mt-6 inline-flex min-h-11 items-center text-sm tracking-wide text-gold hover:text-gold-soft"
          >
            {t("pricingCta")} →
          </Link>
        </div>

        <Stagger>
          <div className="hidden grid-cols-[1.4fr_0.6fr_0.6fr] gap-3 border-b border-line pb-3 text-xs uppercase tracking-[0.16em] text-muted md:grid">
            <span>Item</span>
            <span className="text-right">{tc("iron")}</span>
            <span className="text-right">{tc("dryClean")}</span>
          </div>
          {sample.map((row) => (
            <StaggerItem key={row.item}>
              <div className="border-b border-line/70 py-4 md:grid md:grid-cols-[1.4fr_0.6fr_0.6fr] md:gap-3">
                <p className="text-ink">{row.item}</p>
                <div className="mt-2 flex justify-between text-sm text-muted md:mt-0 md:contents">
                  <span className="md:text-right md:tabular-nums md:text-ink/90">
                    <span className="md:hidden">{tc("iron")}: </span>₹{row.iron}
                  </span>
                  <span className="md:text-right md:tabular-nums md:text-ink/90">
                    <span className="md:hidden">{tc("dryClean")}: </span>₹
                    {row.dryClean}
                  </span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
