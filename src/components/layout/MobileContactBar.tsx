"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  MessageCircle,
  Phone,
  ChevronUp,
  MapPin,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { branches, type Branch } from "@/content/branches";
import { telHref, whatsappHref } from "@/lib/contact";
import { cn } from "@/lib/cn";
import { easings } from "@/lib/motion";

const STORAGE_KEY = "sai-preferred-branch";

export function MobileContactBar({
  whatsappMessage,
}: {
  whatsappMessage: string;
}) {
  const t = useTranslations("nav");
  const tb = useTranslations("mobileBar");
  const [open, setOpen] = useState(false);
  const [branchId, setBranchId] = useState(branches[0].id);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && branches.some((b) => b.id === saved)) {
      setBranchId(saved);
    }
  }, []);

  const branch = useMemo(
    () => branches.find((b) => b.id === branchId) ?? branches[0],
    [branchId],
  );

  function selectBranch(b: Branch) {
    setBranchId(b.id);
    localStorage.setItem(STORAGE_KEY, b.id);
    setOpen(false);
  }

  const shortName = branch.name.split("—")[1]?.trim() ?? branch.name;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 md:hidden pb-[var(--safe-bottom)]">
      <AnimatePresence>
        {open ? (
          <motion.div
            className="border-t border-line bg-bg/98 backdrop-blur-md"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: easings.luxury }}
          >
            <div className="px-4 py-3">
              <p className="mb-2 text-xs uppercase tracking-[0.16em] text-muted">
                {tb("chooseBranch")}
              </p>
              <div className="space-y-2">
                {branches.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => selectBranch(b)}
                    className={cn(
                      "flex min-h-12 w-full items-center gap-3 rounded-[var(--radius)] border px-3 text-left text-sm transition-colors",
                      b.id === branchId
                        ? "border-gold bg-gold-dim text-ink"
                        : "border-line text-muted",
                    )}
                  >
                    <MapPin className="size-4 shrink-0 text-gold" />
                    <span>{b.name.split("—")[1]?.trim() ?? b.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="border-t border-line bg-bg/95 backdrop-blur-md">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-center gap-2 border-b border-line py-2 text-xs text-muted"
          aria-expanded={open}
        >
          <span>
            {tb("calling")}: <span className="text-ink">{shortName}</span>
          </span>
          <ChevronUp
            className={cn(
              "size-3.5 transition-transform",
              open && "rotate-180",
            )}
          />
        </button>
        <div className="grid grid-cols-2">
          <a
            href={telHref(branch.phone)}
            className="flex min-h-14 items-center justify-center gap-2 border-r border-line text-sm font-medium text-ink"
          >
            <Phone className="size-4 text-gold" />
            {t("call")}
          </a>
          <a
            href={whatsappHref(branch.whatsapp, whatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-14 items-center justify-center gap-2 text-sm font-medium text-ink"
          >
            <MessageCircle className="size-4 text-gold" />
            {t("whatsapp")}
          </a>
        </div>
      </div>
    </div>
  );
}
