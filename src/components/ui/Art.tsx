"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/cn";
import { easings } from "@/lib/motion";

/** L-shaped corner marks — atelier framing */
export function ArtCorners({
  className,
  inverse = false,
}: {
  className?: string;
  inverse?: boolean;
}) {
  const color = inverse ? "border-ink-inverse/35" : "border-gold/50";
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden>
      <span className={cn("absolute left-3 top-3 h-5 w-5 border-l border-t md:left-4 md:top-4", color)} />
      <span className={cn("absolute right-3 top-3 h-5 w-5 border-r border-t md:right-4 md:top-4", color)} />
      <span className={cn("absolute bottom-3 left-3 h-5 w-5 border-b border-l md:bottom-4 md:left-4", color)} />
      <span className={cn("absolute bottom-3 right-3 h-5 w-5 border-b border-r md:bottom-4 md:right-4", color)} />
    </div>
  );
}

/** Scroll-drawn fabric-wave divider */
export function WaveDivider({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={cn("relative py-2", className)} aria-hidden>
      <svg
        viewBox="0 0 1200 48"
        className="h-8 w-full text-gold/60 md:h-10"
        fill="none"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0 28 C150 8, 250 48, 400 24 C550 0, 650 44, 800 22 C950 4, 1050 36, 1200 20"
          stroke="currentColor"
          strokeWidth="1.25"
          initial={reduce ? false : { pathLength: 0, opacity: 0.3 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.4, ease: easings.luxury }}
        />
        <motion.path
          d="M0 34 C180 18, 280 42, 420 30 C560 16, 680 40, 820 28 C960 18, 1080 38, 1200 26"
          stroke="currentColor"
          strokeWidth="0.75"
          opacity="0.45"
          initial={reduce ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.15, ease: easings.luxury }}
        />
      </svg>
    </div>
  );
}

/** Small diamond + hairline ornament */
export function ArtOrnament({ className }: { className?: string }) {
  return (
    <div
      className={cn("flex items-center justify-center gap-3", className)}
      aria-hidden
    >
      <span className="h-px w-10 bg-gradient-to-r from-transparent to-gold/60" />
      <span className="size-1.5 rotate-45 border border-gold/70" />
      <span className="h-px w-10 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
