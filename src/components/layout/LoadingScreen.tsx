"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { easings, durations } from "@/lib/motion";

const SESSION_KEY = "sai-loader-seen";

export function LoadingScreen() {
  const t = useTranslations("common");
  const reduce = useReducedMotion();
  const [show, setShow] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (reduce) return;
    const seen = sessionStorage.getItem(SESSION_KEY);
    if (seen) return;
    setShow(true);
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const total = (isMobile ? durations.loaderMobile : durations.loader) * 1000;
    const timer = window.setTimeout(() => {
      setShow(false);
      sessionStorage.setItem(SESSION_KEY, "1");
    }, total);
    return () => window.clearTimeout(timer);
  }, [reduce]);

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: easings.luxury } }}
          aria-hidden
        >
          <div className="texture-noise absolute inset-0 opacity-40" />
          <div className="relative flex flex-col items-center px-6 text-center">
            <motion.div
              className="mb-6 h-px w-16 origin-center bg-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.7, ease: easings.luxury }}
            />
            <motion.p
              className="font-display text-4xl tracking-wide text-ink md:text-5xl"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.7, ease: easings.luxury }}
            >
              {t("brand")}
            </motion.p>
            <motion.p
              className="mt-3 text-xs uppercase tracking-[0.28em] text-gold"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.6 }}
            >
              {t("since")}
            </motion.p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
