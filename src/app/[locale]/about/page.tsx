import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { GoldLine } from "@/components/motion/GoldLine";
import { Counter } from "@/components/motion/Counter";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const tc = await getTranslations("common");
  const missionItems = t.raw("missionItems") as string[];
  const values = t.raw("values") as string[];

  return (
    <div className="pt-24 md:pt-28">
      <section className="section-pad !pb-10">
        <div className="container-x">
          <SectionHeader
            eyebrow={t("eyebrow")}
            title={t("title")}
            subtitle={t("intro")}
          />
        </div>
      </section>

      <section className="border-y border-line bg-bg-elevated section-pad">
        <div className="container-x grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <h3 className="font-display text-3xl text-ink">{t("storyTitle")}</h3>
            <GoldLine className="mt-4 w-12" />
            <p className="mt-5 leading-relaxed text-muted">{t("storyBody")}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h3 className="font-display text-3xl text-ink">{t("legacyTitle")}</h3>
            <GoldLine className="mt-4 w-12" />
            <p className="mt-5 leading-relaxed text-muted">{t("legacyBody")}</p>
          </Reveal>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x grid gap-10 md:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="font-display text-6xl text-gold md:text-7xl">
              <Counter value={25} suffix="+" />
            </p>
            <p className="mt-2 text-sm uppercase tracking-[0.18em] text-muted">
              {tc("yearsLabel")}
            </p>
          </div>
          <div className="space-y-10">
            <Reveal>
              <h3 className="font-display text-3xl text-ink">{t("visionTitle")}</h3>
              <p className="mt-4 leading-relaxed text-muted">{t("visionBody")}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h3 className="font-display text-3xl text-ink">{t("missionTitle")}</h3>
              <ul className="mt-4 space-y-3">
                {missionItems.map((item) => (
                  <li key={item} className="flex gap-3 text-muted">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-bg-elevated section-pad">
        <div className="container-x">
          <SectionHeader title={t("valuesTitle")} className="mb-10" />
          <Stagger className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <StaggerItem
                key={value}
                className="border border-line bg-bg/50 px-5 py-6"
              >
                <p className="font-display text-xl text-ink">{value}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-x">
          <SectionHeader title={t("timelineTitle")} className="mb-12" />
          <div className="relative space-y-0 border-l border-gold/40 pl-8">
            {(
              [
                ["2001", "t2001"],
                ["Growth", "growth"],
                ["Branch 2", "branch2"],
                ["Today", "today"],
              ] as const
            ).map(([label, key], i) => (
              <Reveal key={key} delay={i * 0.1} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[2.4rem] top-1.5 size-3 rounded-full bg-gold" />
                <p className="text-xs uppercase tracking-[0.2em] text-gold">
                  {label}
                </p>
                <p className="mt-2 font-display text-2xl text-ink">
                  {t(`timeline.${key}`)}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
