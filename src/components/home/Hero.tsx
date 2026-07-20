"use client";

import { Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { motion, useReducedMotion } from "motion/react";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import { Button } from "@/components/ui/Button";
import { heroImage } from "@/content/gallery";
import { defaultCallHref } from "@/lib/contact";
import { easings } from "@/lib/motion";

export function Hero() {
  const t = useTranslations("home");
  const tc = useTranslations("common");
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] items-end overflow-hidden pb-24 pt-28 md:items-center md:pb-20 md:pt-24">
      <ParallaxImage
        src={heroImage}
        alt="Premium laundry and garment care"
        priority
      />

      <div className="container-x relative z-10 w-full">
        <motion.p
          className="font-display text-[clamp(3rem,10vw,6.5rem)] leading-[0.95] tracking-tight text-ink"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: easings.luxury }}
        >
          <span className="gold-gradient-text">{tc("brand")}</span>
        </motion.p>

        <motion.h1
          className="mt-5 max-w-xl font-display text-[clamp(1.5rem,3.5vw,2.35rem)] leading-snug text-ink/95"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.18, duration: 0.75, ease: easings.luxury }}
        >
          {t("headline")}
        </motion.h1>

        <motion.p
          className="mt-4 max-w-md text-sm uppercase tracking-[0.2em] text-gold md:text-base md:tracking-[0.18em]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          {t("subheadline")}
        </motion.p>

        <motion.div
          className="mt-8 flex flex-wrap gap-3"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.65, ease: easings.luxury }}
        >
          <Button href={defaultCallHref()}>
            <Phone className="size-4" />
            {tc("callNow")}
          </Button>
          <Button variant="secondary" href="/pricing">
            {tc("viewPricing")}
          </Button>
        </motion.div>

        <motion.p
          className="mt-5 text-xs text-muted"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.65 }}
        >
          {tc("walkInNote")}
        </motion.p>
      </div>
    </section>
  );
}
