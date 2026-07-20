"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";
import { cn } from "@/lib/cn";
import { defaultCallHref } from "@/lib/contact";
import { easings } from "@/lib/motion";

const links = [
  { href: "/", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/pricing", key: "pricing" },
  { href: "/gallery", key: "gallery" },
  { href: "/branches", key: "branches" },
  { href: "/contact", key: "contact" },
] as const;

export function Navbar() {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-line bg-bg/90 backdrop-blur-md"
            : "bg-transparent",
        )}
      >
        <div className="container-x flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="group flex flex-col leading-none">
            <span className="font-display text-xl tracking-wide text-ink md:text-2xl">
              {tc("brand")}
            </span>
            <span className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-gold/80">
              {tc("since")}
            </span>
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative text-sm tracking-wide transition-colors",
                    active ? "text-gold" : "text-muted hover:text-ink",
                  )}
                >
                  {t(link.key)}
                  {active ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 h-px w-full bg-gold"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <LanguageSwitcher className="hidden sm:inline-flex" />
            <a
              href={defaultCallHref()}
              className="hidden min-h-11 items-center gap-2 rounded-[var(--radius)] bg-gold px-4 text-sm font-medium text-bg transition-colors hover:bg-gold-soft md:inline-flex"
            >
              <Phone className="size-4" />
              {t("call")}
            </a>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center text-ink lg:hidden"
              aria-label={open ? t("close") : t("menu")}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-40 bg-bg lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: easings.luxury }}
          >
            <div className="flex h-full flex-col px-6 pb-10 pt-24">
              <nav className="flex flex-1 flex-col gap-1" aria-label="Mobile">
                {links.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.04 * i, ease: easings.luxury }}
                  >
                    <Link
                      href={link.href}
                      className={cn(
                        "block border-b border-line py-4 font-display text-3xl",
                        pathname === link.href ? "text-gold" : "text-ink",
                      )}
                    >
                      {t(link.key)}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className="mt-6 flex items-center justify-between gap-4">
                <LanguageSwitcher />
                <a
                  href={defaultCallHref()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius)] bg-gold px-5 text-sm font-medium text-bg"
                >
                  <Phone className="size-4" />
                  {t("call")}
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
