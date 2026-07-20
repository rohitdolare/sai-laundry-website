import { Reveal } from "@/components/motion/Reveal";
import { GoldLine } from "@/components/motion/GoldLine";
import { ArtCorners, ArtOrnament } from "@/components/ui/Art";
import { cn } from "@/lib/cn";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative overflow-hidden border-b border-line pt-24 md:pt-28",
        className,
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-[#9fb8b1] via-bg to-bg" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,var(--glow-ink-soft),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,var(--glow-gold),transparent_45%)]" />
      <div className="texture-noise absolute inset-0 opacity-35" />
      <ArtCorners />
      <div className="container-x relative section-pad !py-14 md:!py-20">
        <Reveal>
          {eyebrow ? (
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="max-w-3xl font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] text-ink">
            {title}
          </h1>
          <ArtOrnament className="mt-6 justify-start" />
          <GoldLine className="mt-4 w-16" />
          {subtitle ? (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
              {subtitle}
            </p>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
