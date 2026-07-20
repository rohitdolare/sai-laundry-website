import { getTranslations } from "next-intl/server";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { faqItems } from "@/content/faq";

export async function FaqSection() {
  const t = await getTranslations("home");
  const tf = await getTranslations("faq");

  const items = faqItems.map((item) => ({
    id: item.id,
    question: tf(item.questionKey),
    answer: tf(item.answerKey),
  }));

  return (
    <section className="section-pad">
      <div className="container-x grid gap-10 md:grid-cols-[0.85fr_1.15fr]">
        <SectionHeader eyebrow={t("faqEyebrow")} title={t("faqTitle")} />
        <FaqAccordion items={items} />
      </div>
    </section>
  );
}
