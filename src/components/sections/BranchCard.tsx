import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Branch } from "@/content/branches";
import { formatPhone, telHref, whatsappHref } from "@/lib/contact";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export async function BranchCard({
  branch,
  whatsappMessage,
  index = 0,
}: {
  branch: Branch;
  whatsappMessage: string;
  index?: number;
}) {
  const t = await getTranslations("common");
  const tb = await getTranslations("branches");

  return (
    <Reveal delay={index * 0.08} className="border border-line bg-surface/40">
      <div className="grid gap-0 lg:grid-cols-2">
        <div className="p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">
            {branch.name}
          </p>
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

        <div className="min-h-[240px] border-t border-line lg:border-l lg:border-t-0">
          <iframe
            title={branch.name}
            src={branch.mapEmbedUrl}
            className="h-full min-h-[240px] w-full grayscale contrast-125"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </Reveal>
  );
}
