import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GoldLine } from "@/components/motion/GoldLine";
import { Reveal } from "@/components/motion/Reveal";

export async function AboutTeaser() {
  const t = await getTranslations("home");
  const tc = await getTranslations("common");

  return (
    <section className="section-pad">
      <div className="container-x grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <SectionHeader
            eyebrow={t("aboutEyebrow")}
            title={t("aboutTitle")}
          />
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              {t("aboutBody")}
            </p>
            <Link
              href="/about"
              className="mt-6 inline-flex min-h-11 items-center text-sm tracking-wide text-gold transition-colors hover:text-gold-soft"
            >
              {tc("learnMore")} →
            </Link>
          </Reveal>
        </div>
        <Reveal delay={0.15} className="relative border border-line bg-surface/50 p-8 md:p-10">
          <p className="font-display text-6xl text-gold md:text-7xl">2001</p>
          <GoldLine className="mt-5 w-12" />
          <p className="mt-5 text-sm leading-relaxed text-muted">
            {tc("tagline")}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
