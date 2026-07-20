import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { branches } from "@/content/branches";
import { formatPhone, telHref } from "@/lib/contact";

export async function Footer() {
  const t = await getTranslations("footer");
  const tc = await getTranslations("common");
  const tn = await getTranslations("nav");

  return (
    <footer className="border-t border-line bg-bg-elevated pb-28 md:pb-0">
      <div className="container-x section-pad !py-14 md:!py-16">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-display text-3xl text-ink">{tc("brand")}</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
              {t("tagline")}
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-gold/80">
              {t("established")}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              {tn("home")}
            </p>
            <ul className="mt-4 space-y-2 text-sm">
              {(
                [
                  ["/", "home"],
                  ["/services", "services"],
                  ["/pricing", "pricing"],
                  ["/branches", "branches"],
                  ["/contact", "contact"],
                  ["/about", "about"],
                  ["/gallery", "gallery"],
                ] as const
              ).map(([href, key]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-ink/80 transition-colors hover:text-gold"
                  >
                    {tn(key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              {tn("branches")}
            </p>
            <ul className="mt-4 space-y-4 text-sm">
              {branches.map((b) => (
                <li key={b.id}>
                  <p className="text-ink">
                    {b.name.split("—")[1]?.trim() ?? b.name}
                  </p>
                  <a
                    href={telHref(b.phone)}
                    className="mt-1 inline-block text-muted transition-colors hover:text-gold"
                  >
                    {formatPhone(b.phone)}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {tc("brand")}. {t("rights")}
          </p>
          <p>{tc("walkInNote")}</p>
        </div>
      </div>
    </footer>
  );
}
