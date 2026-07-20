"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Stagger, StaggerItem } from "@/components/motion/Reveal";
import { testimonials } from "@/content/testimonials";
import { easings } from "@/lib/motion";
import { cn } from "@/lib/cn";

function QuoteCard({
  name,
  role,
  quote,
  className,
}: {
  name: string;
  role: string;
  quote: string;
  className?: string;
}) {
  return (
    <div className={cn("border border-line bg-surface p-6 md:p-8", className)}>
      <p className="font-display text-4xl leading-none text-gold/50">“</p>
      <p className="mt-2 text-base leading-relaxed text-ink/90">{quote}</p>
      <div className="mt-6 border-t border-line pt-4">
        <p className="text-sm font-medium text-ink">{name}</p>
        <p className="text-xs uppercase tracking-[0.14em] text-muted">{role}</p>
      </div>
    </div>
  );
}

export function Testimonials() {
  const t = useTranslations("home");
  const tt = useTranslations("testimonials");
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  const current = testimonials[index];

  return (
    <section className="section-pad border-y border-line bg-bg-elevated">
      <div className="container-x">
        <SectionHeader
          eyebrow={t("testimonialsEyebrow")}
          title={t("testimonialsTitle")}
          align="center"
          className="mb-12"
        />

        {/* Mobile carousel */}
        <div className="md:hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: easings.luxury }}
            >
              <QuoteCard
                name={tt(current.nameKey)}
                role={tt(current.roleKey)}
                quote={tt(current.quoteKey)}
              />
            </motion.div>
          </AnimatePresence>
          <div className="mt-5 flex items-center justify-between">
            <button
              type="button"
              onClick={prev}
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line text-ink"
              aria-label="Previous"
            >
              <ChevronLeft className="size-5" />
            </button>
            <div className="flex gap-1.5">
              {testimonials.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Go to ${i + 1}`}
                  onClick={() => setIndex(i)}
                  className={cn(
                    "h-1.5 w-1.5 rounded-full transition-colors",
                    i === index ? "bg-gold" : "bg-line",
                  )}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              className="inline-flex min-h-11 min-w-11 items-center justify-center border border-line text-ink"
              aria-label="Next"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>
        </div>

        {/* Desktop grid — show first 3 for calm layout */}
        <Stagger className="hidden gap-6 md:grid md:grid-cols-3">
          {testimonials.slice(0, 3).map((item) => (
            <StaggerItem key={item.id}>
              <QuoteCard
                name={tt(item.nameKey)}
                role={tt(item.roleKey)}
                quote={tt(item.quoteKey)}
              />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
