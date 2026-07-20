"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Reveal } from "@/components/motion/Reveal";
import { GoldLine } from "@/components/motion/GoldLine";
import { galleryImages } from "@/content/gallery";

/** Editorial image + copy break — breaks text walls without clutter */
export function ImageBreak() {
  const t = useTranslations("home");
  const image = galleryImages[2];

  return (
    <section className="relative overflow-hidden">
      <div className="grid md:grid-cols-2">
        <div className="relative min-h-[280px] md:min-h-[420px]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width:768px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-bg/20 to-bg/40 md:from-transparent md:to-bg/60" />
        </div>
        <div className="flex items-center bg-bg-elevated px-6 py-14 md:px-12 md:py-16">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-gold">
              {t("aboutEyebrow")}
            </p>
            <p className="mt-4 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight text-ink">
              {t("aboutTitle")}
            </p>
            <GoldLine className="mt-5 w-12" />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted md:text-base">
              {t("aboutBody")}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
