"use client";

import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { easings } from "@/lib/motion";

export function IconFrame({
  icon: Icon,
  className,
  size = "md",
}: {
  icon: LucideIcon;
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const reduce = useReducedMotion();
  const box =
    size === "sm" ? "size-10" : size === "lg" ? "size-16" : "size-12";
  const iconSize =
    size === "sm" ? "size-4" : size === "lg" ? "size-7" : "size-5";

  return (
    <motion.div
      className={cn(
        "inline-flex items-center justify-center border border-gold/30 bg-gold-dim text-gold",
        box,
        className,
      )}
      whileHover={reduce ? undefined : { scale: 1.04, borderColor: "var(--gold-border-hover)" }}
      transition={{ duration: 0.25, ease: easings.luxury }}
    >
      <Icon className={iconSize} strokeWidth={1.5} aria-hidden />
    </motion.div>
  );
}
