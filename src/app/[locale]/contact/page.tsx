"use client";

import { useState } from "react";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { branches } from "@/content/branches";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/ui/PageHero";
import { OpenStatusBadge } from "@/components/ui/OpenStatusBadge";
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
    <div>
      <PageHero
        eyebrow={t("eyebrow")}
        title={t("title")}
        subtitle={t("subtitle")}
      />

      <section className="section-pad !pt-10">
        <div className="container-x max-w-3xl">
          <Reveal>
            <div className="mb-4 flex items-center justify-between gap-3">
              <p className="text-xs uppercase tracking-[0.18em] text-muted">
                {t("chooseBranch")}
              </p>
              <OpenStatusBadge compact />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {branches.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setActive(b.id)}
                  className={cn(
                    "min-h-[88px] rounded-[var(--radius)] border p-4 text-left transition-colors",
                    active === b.id
                      ? "border-gold bg-gold-dim"
                      : "border-line hover:border-ink/20",
                  )}
                >
                  <p className="font-display text-xl text-ink">
                    {b.name.split("—")[1]?.trim() ?? b.name}
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
                    <MapPin className="size-3 text-gold" />
                    {b.addressLines[0]}
                  </p>
                </button>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 border border-line bg-surface p-6 md:p-8">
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
          <Link
            href="/branches"
            className="mt-4 inline-flex min-h-11 items-center text-sm text-gold hover:text-gold-soft"
          >
            {t("seeBranches")} →
          </Link>
        </div>
      </section>
    </div>
  );
}
