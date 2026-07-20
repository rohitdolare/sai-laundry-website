import { cn } from "@/lib/cn";
import { MagneticButton } from "@/components/motion/MagneticButton";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-gold text-on-gold hover:bg-gold-soft min-h-11 min-w-[44px]",
  secondary:
    "border border-ink/25 bg-transparent text-ink hover:border-gold hover:text-gold min-h-11 min-w-[44px]",
  ghost:
    "bg-transparent text-ink/80 hover:text-gold min-h-11 min-w-[44px] px-3",
};

export function Button({
  children,
  href,
  variant = "primary",
  className,
  onClick,
  target,
  rel,
  "aria-label": ariaLabel,
}: {
  children: React.ReactNode;
  href?: string;
  variant?: Variant;
  className?: string;
  onClick?: () => void;
  target?: string;
  rel?: string;
  "aria-label"?: string;
}) {
  return (
    <MagneticButton
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      className={cn(variants[variant], className)}
    >
      {children}
    </MagneticButton>
  );
}
