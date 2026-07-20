import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { testimonials } from "@/content/testimonials";

export async function Testimonials() {
  const t = await getTranslations("home");
  const tt = await getTranslations("testimonials");

  return (
    <section className="section-pad border-y border-line bg-bg-elevated">
      <div className="container-x">
        <SectionHeader
          eyebrow={t("testimonialsEyebrow")}
          title={t("testimonialsTitle")}
          align="center"
          className="mb-12"
        />

        <Stagger className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item) => (
            <StaggerItem
              key={item.id}
              className="border border-line bg-bg/60 p-6 md:p-8"
            >
              <p className="font-display text-4xl leading-none text-gold/50">
                “
              </p>
              <p className="mt-2 text-base leading-relaxed text-ink/90">
                {tt(item.quoteKey)}
              </p>
              <div className="mt-6 border-t border-line pt-4">
                <p className="text-sm font-medium text-ink">
                  {tt(item.nameKey)}
                </p>
                <p className="text-xs uppercase tracking-[0.14em] text-muted">
                  {tt(item.roleKey)}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
