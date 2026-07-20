import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Counter } from "@/components/motion/Counter";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";

const whyKeys = [
  "family",
  "quality",
  "pricing",
  "fast",
  "care",
  "community",
] as const;

export async function WhyChooseUs() {
  const t = await getTranslations("home");
  const tc = await getTranslations("common");

  return (
    <section className="section-pad border-y border-line bg-bg-elevated">
      <div className="container-x">
        <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:items-end">
          <div>
            <SectionHeader
              eyebrow={t("whyEyebrow")}
              title={t("whyTitle")}
            />
            <div className="mt-8">
              <p className="font-display text-6xl text-gold md:text-7xl">
                <Counter value={25} suffix="+" />
              </p>
              <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted">
                {tc("yearsLabel")}
              </p>
            </div>
          </div>

          <Stagger className="grid gap-0 sm:grid-cols-2">
            {whyKeys.map((key, i) => (
              <StaggerItem
                key={key}
                className="border-t border-line py-5 sm:odd:pr-6 sm:even:pl-6 sm:even:border-l"
              >
                <p className="text-xs text-gold/70">0{i + 1}</p>
                <p className="mt-2 font-display text-xl text-ink md:text-2xl">
                  {t(`whyItems.${key}`)}
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
