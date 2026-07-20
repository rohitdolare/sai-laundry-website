"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import {
  galleryCategories,
  galleryImages,
  type GalleryCategory,
  type GalleryImage,
} from "@/content/gallery";
import { ArtCorners } from "@/components/ui/Art";
import { cn } from "@/lib/cn";
import { easings } from "@/lib/motion";

function spanClass(span?: GalleryImage["span"]) {
  switch (span) {
    case "feature":
      return "sm:col-span-2 sm:row-span-2 aspect-[4/3] sm:aspect-auto sm:min-h-[420px]";
    case "wide":
      return "sm:col-span-2 aspect-[16/9]";
    case "tall":
      return "aspect-[3/4] sm:row-span-2 sm:aspect-auto sm:min-h-[360px]";
    default:
      return "aspect-[4/3]";
  }
}

export function GalleryGrid() {
  const t = useTranslations("gallery");
  const reduce = useReducedMotion();
  const [active, setActive] = useState<GalleryCategory>("all");
  const [lightbox, setLightbox] = useState<GalleryImage | null>(null);

  const filtered = useMemo(() => {
    if (active === "all") return galleryImages;
    return galleryImages.filter((img) => img.category === active);
  }, [active]);

  return (
    <div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-1 snap-x [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {galleryCategories.map((cat) => {
          const isActive = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={cn(
                "relative min-h-11 shrink-0 snap-start rounded-[var(--radius)] px-5 py-2.5 text-sm tracking-wide transition-colors",
                isActive
                  ? "bg-gold text-on-gold"
                  : "border border-line text-muted hover:text-ink",
              )}
            >
              {t(`filters.${cat}`)}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((img) => (
            <motion.button
              key={img.id}
              type="button"
              layout
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease: easings.luxury }}
              onClick={() => setLightbox(img)}
              className={cn(
                "group relative overflow-hidden text-left",
                spanClass(img.span),
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width:768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-inverse/70 via-bg-inverse/10 to-transparent opacity-80 transition-opacity group-hover:opacity-95" />
              <ArtCorners
                inverse
                className="opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                <p className="text-[10px] uppercase tracking-[0.2em] text-gold-soft">
                  {t(`filters.${img.category}`)}
                </p>
                <p className="mt-1 font-display text-lg text-ink-inverse md:text-xl">
                  {img.captionKey
                    ? t(`captions.${img.captionKey}`)
                    : img.alt}
                </p>
              </div>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {lightbox ? (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-bg-inverse/90 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              className="absolute right-4 top-4 inline-flex min-h-11 min-w-11 items-center justify-center text-ink-inverse"
              aria-label="Close"
              onClick={() => setLightbox(null)}
            >
              <X className="size-6" />
            </button>
            <motion.div
              className="relative aspect-[4/3] w-full max-w-4xl overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ ease: easings.luxury }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox.src}
                alt={lightbox.alt}
                fill
                sizes="100vw"
                className="object-cover"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-bg-inverse/80 to-transparent p-5">
                <p className="font-display text-xl text-ink-inverse">
                  {lightbox.captionKey
                    ? t(`captions.${lightbox.captionKey}`)
                    : lightbox.alt}
                </p>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
