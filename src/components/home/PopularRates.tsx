import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { getPopularItems } from "@/content/pricing";

export async function PopularRates() {
  const t = await getTranslations("home");
  const tp = await getTranslations("pricing");
  const tc = await getTranslations("common");
  const items = getPopularItems();

  return (
    <section className="section-pad border-y border-line bg-bg-elevated">
      <div className="container-x">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow={t("popularEyebrow")}
            title={t("popularTitle")}
          />
          <Link
            href="/pricing"
            className="inline-flex min-h-11 items-center text-sm tracking-wide text-gold hover:text-gold-soft"
          >
            {t("pricingCta")} →
          </Link>
        </div>

        <Stagger className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ categoryId, item }) => (
            <StaggerItem
              key={item.id}
              className="border border-line bg-bg/70 p-5 transition-colors hover:border-gold/40"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-muted">
                {tp(`categories.${categoryId}`)}
              </p>
              <p className="mt-2 font-display text-xl text-ink">
                {tp(`items.${item.id}`)}
              </p>
              <div className="mt-4 flex justify-between text-sm">
                <span className="text-muted">
                  {tc("iron")}{" "}
                  <span className="tabular-nums text-ink">
                    {item.iron !== null ? `₹${item.iron}` : tc("ask")}
                  </span>
                </span>
                <span className="text-muted">
                  {tc("dryClean")}{" "}
                  <span className="tabular-nums text-ink">
                    {item.dryClean !== null ? `₹${item.dryClean}` : tc("ask")}
                  </span>
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-6 text-xs text-muted">{tc("sameRates")}</p>
      </div>
    </section>
  );
}
