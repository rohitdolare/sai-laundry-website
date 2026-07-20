import { setRequestLocale } from "next-intl/server";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PopularRates } from "@/components/home/PopularRates";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { ImageBreak } from "@/components/home/ImageBreak";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { VisualStrip } from "@/components/home/VisualStrip";
import { Testimonials } from "@/components/home/Testimonials";
import { FaqSection } from "@/components/home/FaqSection";
import { HomeCta } from "@/components/home/HomeCta";
import { ServiceMarquee } from "@/components/home/ServiceMarquee";
import { WaveDivider } from "@/components/ui/Art";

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
      <ServiceMarquee />
      <HowItWorks />
      <WaveDivider className="container-x" />
      <PopularRates />
      <ServicesPreview />
      <WaveDivider className="container-x" />
      <ImageBreak />
      <WhyChooseUs />
      <VisualStrip />
      <WaveDivider className="container-x" />
      <Testimonials />
      <FaqSection />
      <HomeCta whatsappMessage={whatsappMessage} />
    </>
  );
}
