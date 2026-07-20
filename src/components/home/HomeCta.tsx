import { Phone, MessageCircle } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import {
  defaultCallHref,
  defaultWhatsAppHref,
} from "@/lib/contact";

export async function HomeCta({ whatsappMessage }: { whatsappMessage: string }) {
  const t = await getTranslations("home");
  const tc = await getTranslations("common");

  return (
    <section className="relative overflow-hidden border-t border-line">
      <div className="absolute inset-0 bg-gradient-to-br from-bg-elevated via-bg to-surface" />
      <div className="texture-noise absolute inset-0 opacity-40" />
      <div className="container-x relative section-pad text-center">
        <Reveal>
          <p className="font-display text-[clamp(2rem,5vw,3.5rem)] text-ink">
            {t("ctaTitle")}
          </p>
          <p className="mx-auto mt-4 max-w-lg text-muted">{t("ctaBody")}</p>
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
            >
              <MessageCircle className="size-4" />
              {tc("whatsappUs")}
            </Button>
          </div>
          <p className="mt-5 text-xs text-muted">{tc("walkInNote")}</p>
        </Reveal>
      </div>
    </section>
  );
}
