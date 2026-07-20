"use client";

import { useState } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { branches } from "@/content/branches";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { GoldLine } from "@/components/motion/GoldLine";
import { formatPhone, telHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import en from "../../../../messages/en.json";
import mr from "../../../../messages/mr.json";

export default function ContactPage() {
  const t = useTranslations("contact");
  const tc = useTranslations("common");
  const locale = useLocale();
  const [active, setActive] = useState(branches[0].id);
  const branch = branches.find((b) => b.id === active)!;
  const whatsappMessage =
    locale === "mr" ? mr.whatsappMessage : en.whatsappMessage;

  return (
    <div className="pt-24 md:pt-28">
      <section className="relative section-pad overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(201,168,76,0.12),transparent_55%)]" />
        <div className="container-x relative">
          <Reveal>
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
              {t("eyebrow")}
            </p>
            <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] text-ink">
              {t("title")}
            </h1>
            <GoldLine className="mt-5 w-16" />
            <p className="mt-5 max-w-xl text-muted md:text-lg">{t("subtitle")}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              {t("chooseBranch")}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {branches.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActive(b.id)}
                  className={cn(
                    "min-h-11 rounded-[var(--radius)] border px-4 text-sm transition-colors",
                    active === b.id
                      ? "border-gold bg-gold text-bg"
                      : "border-line text-muted hover:text-ink",
                  )}
                >
                  {b.name.split("—")[1]?.trim() ?? b.name}
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="mt-8 border border-line bg-surface/50 p-6 md:p-8">
            <p className="font-display text-2xl text-ink md:text-3xl">
              {branch.manager}
            </p>
            <p className="mt-2 text-muted">
              {branch.addressLines.join(", ")}
            </p>
            <p className="mt-1 text-ink">{formatPhone(branch.phone)}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={telHref(branch.phone)}>
                <Phone className="size-4" />
                {tc("callNow")}
              </Button>
              <Button
                variant="secondary"
                href={whatsappHref(branch.whatsapp, whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="size-4" />
                {tc("whatsappUs")}
              </Button>
            </div>
          </Reveal>

          <p className="mt-8 text-sm text-muted">{t("note")}</p>
        </div>
      </section>
    </div>
  );
}
