"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "@/i18n/navigation";
import { isTouchDevice } from "@/lib/motion";
import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  target?: string;
  rel?: string;
  "aria-label"?: string;
};

function isInternal(href?: string) {
  return Boolean(href && href.startsWith("/") && !href.startsWith("//"));
}

export function MagneticButton({
  children,
  className,
  href,
  onClick,
  type = "button",
  target,
  rel,
  "aria-label": ariaLabel,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();

  function onMove(e: React.MouseEvent) {
    if (reduce || isTouchDevice() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * 0.18, y: y * 0.18 });
  }

  function onLeave() {
    setOffset({ x: 0, y: 0 });
  }

  const classNames = cn(
    "inline-flex items-center justify-center gap-2 rounded-[var(--radius)] px-6 py-3.5 text-sm font-medium tracking-wide transition-colors duration-200",
    className,
  );

  const style = {
    transform: `translate(${offset.x}px, ${offset.y}px)`,
    transition: "transform 0.18s ease-out",
  };

  if (href && isInternal(href)) {
    return (
      <Link
        href={href}
        className={classNames}
        style={style}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        onClick={onClick}
        aria-label={ariaLabel}
        ref={ref as React.RefObject<HTMLAnchorElement>}
      >
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <motion.a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={classNames}
        style={style}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        aria-label={ariaLabel}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      className={classNames}
      style={style}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      aria-label={ariaLabel}
    >
      {children}
    </motion.button>
  );
}
