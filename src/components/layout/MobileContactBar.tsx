"use client";

import { MessageCircle, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import {
  defaultCallHref,
  defaultWhatsAppHref,
} from "@/lib/contact";

export function MobileContactBar({
  whatsappMessage,
}: {
  whatsappMessage: string;
}) {
  const t = useTranslations("nav");

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-bg/95 backdrop-blur-md md:hidden pb-[var(--safe-bottom)]">
      <div className="grid grid-cols-2">
        <a
          href={defaultCallHref()}
          className="flex min-h-14 items-center justify-center gap-2 border-r border-line text-sm font-medium text-ink"
        >
          <Phone className="size-4 text-gold" />
          {t("call")}
        </a>
        <a
          href={defaultWhatsAppHref(whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 items-center justify-center gap-2 text-sm font-medium text-ink"
        >
          <MessageCircle className="size-4 text-gold" />
          {t("whatsapp")}
        </a>
      </div>
    </div>
  );
}
