import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { policies } from "@/content/policies";

export async function HowItWorks() {
  const t = await getTranslations("home");

  return (
    <section className="section-pad border-y border-line">
      <div className="container-x">
        <SectionHeader
          eyebrow={t("howEyebrow")}
          title={t("howTitle")}
          align="center"
          className="mb-12"
        />
        <Stagger className="grid gap-8 md:grid-cols-3 md:gap-10">
          {policies.howItWorks.map((step) => (
            <StaggerItem key={step.id} className="text-center md:text-left">
              <p className="font-display text-5xl text-gold/40">
                0{step.step}
              </p>
              <p className="mt-3 font-display text-2xl text-ink">
                {t(`howSteps.${step.id}.title`)}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
                {t(`howSteps.${step.id}.body`)}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
