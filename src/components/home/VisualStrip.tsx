"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ArtOrnament } from "@/components/ui/Art";
import { homeGalleryPreview } from "@/content/gallery";
import { cn } from "@/lib/cn";
import { easings } from "@/lib/motion";

function previewSpan(span?: string, index?: number) {
  if (span === "feature" || index === 0) {
    return "md:col-span-2 md:row-span-2 min-h-[240px] md:min-h-[420px]";
  }
  if (span === "tall") return "min-h-[220px] md:min-h-[280px]";
  if (span === "wide") return "md:col-span-2 min-h-[200px]";
  return "min-h-[180px] md:min-h-[200px]";
}

export function VisualStrip() {
  const t = useTranslations("home");
  const tg = useTranslations("gallery");
  const tc = useTranslations("common");
  const reduce = useReducedMotion();
  const images = homeGalleryPreview;

  return (
    <section className="section-pad relative overflow-hidden border-y border-line">
      <div className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-[var(--glow-ink-soft)] blur-3xl" />
      <div className="container-x">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow={t("galleryEyebrow")}
            title={t("galleryTitle")}
          />
          <Link
            href="/gallery"
            className="inline-flex min-h-11 items-center text-sm tracking-wide text-gold hover:text-gold-soft"
          >
            {tc("seeAll")} →
          </Link>
        </div>
        <ArtOrnament className="mt-6 justify-start md:justify-start" />

        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {images.map((img, i) => (
            <Link
              key={img.id}
              href="/gallery"
              className={cn(
                "group relative overflow-hidden",
                previewSpan(img.span, i),
              )}
            >
              <motion.div
                className="absolute inset-0"
                whileHover={reduce ? undefined : { scale: 1.05 }}
                transition={{ duration: 0.7, ease: easings.luxury }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width:768px) 50vw, 25vw"
                  className="object-cover"
                  priority={i < 2}
                />
              </motion.div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg-inverse/55 via-transparent to-transparent opacity-70 transition-opacity group-hover:opacity-90" />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-gold/15" />
              <div className="absolute inset-x-0 bottom-0 p-3 md:p-4">
                <p className="text-[10px] uppercase tracking-[0.18em] text-gold-soft">
                  {tg(`filters.${img.category}`)}
                </p>
                {img.captionKey ? (
                  <p className="mt-1 font-display text-sm text-ink-inverse md:text-base">
                    {tg(`captions.${img.captionKey}`)}
                  </p>
                ) : null}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
