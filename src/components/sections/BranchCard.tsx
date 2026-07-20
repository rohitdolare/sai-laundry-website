"use client";

import { Phone, MessageCircle, MapPin, Clock, ExternalLink } from "lucide-react";
import { useTranslations } from "next-intl";
import type { Branch } from "@/content/branches";
import { formatPhone, telHref, whatsappHref } from "@/lib/contact";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { OpenStatusBadge } from "@/components/ui/OpenStatusBadge";

export function BranchCard({
  branch,
  whatsappMessage,
  index = 0,
}: {
  branch: Branch;
  whatsappMessage: string;
  index?: number;
}) {
  const t = useTranslations("common");
  const tb = useTranslations("branches");

  return (
    <Reveal delay={index * 0.08} className="border border-line bg-surface">
      <div className="grid gap-0 lg:grid-cols-2">
        <div className="p-6 md:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs uppercase tracking-[0.2em] text-gold">
              {branch.name}
            </p>
            <OpenStatusBadge compact />
          </div>
          <p className="mt-3 text-sm text-muted">{t("manager")}</p>
          <p className="font-display text-2xl text-ink md:text-3xl">
            {branch.manager}
          </p>

          <div className="mt-6 space-y-3 text-sm text-muted">
            <p className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>
                {branch.addressLines.map((line) => (
                  <span key={line} className="block text-ink/85">
                    {line}
                  </span>
                ))}
              </span>
            </p>
            <p className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-gold" />
              <span>
                <span className="block text-ink/85">{tb("hoursOpen")}</span>
                <span className="block">{tb("hoursClosed")}</span>
              </span>
            </p>
            <p className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-gold" />
              <a
                href={telHref(branch.phone)}
                className="text-ink transition-colors hover:text-gold"
              >
                {formatPhone(branch.phone)}
              </a>
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href={telHref(branch.phone)}>
              <Phone className="size-4" />
              {t("callNow")}
            </Button>
            <Button
              variant="secondary"
              href={whatsappHref(branch.whatsapp, whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle className="size-4" />
              {t("whatsappUs")}
            </Button>
            <Button
              variant="ghost"
              href={branch.mapLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("getDirections")}
            </Button>
          </div>
        </div>

        <div className="flex min-h-[240px] flex-col border-t border-line lg:border-l lg:border-t-0">
          <a
            href={branch.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-center gap-2 border-b border-line bg-bg/50 text-sm text-ink transition-colors hover:text-gold"
          >
            <ExternalLink className="size-4 text-gold" />
            {t("openInMaps")}
          </a>
          <iframe
            title={branch.name}
            src={branch.mapEmbedUrl}
            className="h-full min-h-[220px] w-full flex-1 grayscale contrast-125"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Reveal>
  );
}
