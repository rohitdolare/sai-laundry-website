import { GoldLine } from "@/components/motion/GoldLine";
import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.1] text-ink">
        {title}
      </h2>
      <GoldLine
        className={cn("mt-5 w-16", align === "center" && "mx-auto")}
      />
      {subtitle ? (
        <p className="mt-5 text-base leading-relaxed text-muted md:text-lg">
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
