import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { AboutTeaser } from "@/components/home/AboutTeaser";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { PricingTeaser } from "@/components/home/PricingTeaser";
import { GalleryStrip } from "@/components/home/GalleryStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { FaqSection } from "@/components/home/FaqSection";
import { HomeCta } from "@/components/home/HomeCta";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = (await import(`../../../messages/${locale}.json`)).default;
  const whatsappMessage = messages.whatsappMessage as string;

  return (
    <>
      <Hero />
      <AboutTeaser />
      <WhyChooseUs />
      <ServicesPreview />
      <PricingTeaser />
      <GalleryStrip />
      <Testimonials />
      <FaqSection />
      <HomeCta whatsappMessage={whatsappMessage} />
    </>
  );
}
