import { Phone, MessageCircle, MapPin } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ArtCorners, ArtOrnament } from "@/components/ui/Art";
import {
  defaultCallHref,
  defaultWhatsAppHref,
} from "@/lib/contact";

export async function HomeCta({ whatsappMessage }: { whatsappMessage: string }) {
  const t = await getTranslations("home");
  const tc = await getTranslations("common");

  return (
    <section className="theme-inverse relative overflow-hidden border-t border-line">
      <div className="absolute inset-0 bg-bg-inverse" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--glow-ink-mid),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--glow-gold-soft),transparent_50%)]" />
      <div className="texture-noise absolute inset-0 opacity-30" />
      <ArtCorners inverse />
      <div className="container-x relative section-pad text-center">
        <Reveal>
          <ArtOrnament className="mb-6" />
          <p className="font-display text-[clamp(2rem,5vw,3.5rem)] text-ink-inverse">
            {t("ctaTitle")}
          </p>
          <p className="mx-auto mt-4 max-w-lg text-ink-inverse/70">
            {t("ctaBody")}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button href={defaultCallHref()}>
              <Phone className="size-4" />
              {tc("callNow")}
            </Button>
            <Button
              variant="secondary"
              href={defaultWhatsAppHref(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="border-white/25 text-ink-inverse hover:border-gold hover:text-gold-soft"
            >
              <MessageCircle className="size-4" />
              {tc("whatsappUs")}
            </Button>
            <Button
              variant="ghost"
              href="/branches"
              className="text-ink-inverse/80 hover:text-gold-soft"
            >
              <MapPin className="size-4" />
              {t("ctaBranches")}
            </Button>
          </div>
          <p className="mt-5 text-xs text-ink-inverse/55">{tc("walkInNote")}</p>
        </Reveal>
      </div>
    </section>
  );
}
