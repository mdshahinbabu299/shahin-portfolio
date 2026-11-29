import type { ReactNode } from "react";
import { Reveal } from "@/components/motion";

type SectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

/** Consistent section heading block used by every section. */
export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
}: SectionProps) {
  const headingId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={`section-shell scroll-mt-24 py-20 md:py-28 ${className}`}
    >
      <Reveal className="max-w-2xl">
        <p className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[0.18em] text-brand">
          <span aria-hidden="true" className="h-px w-8 bg-brand/60" />
          {eyebrow}
        </p>
        <h2
          id={headingId}
          className="mt-4 text-[clamp(1.75rem,5.5vw,2.75rem)] font-semibold leading-tight tracking-[-0.025em] text-ink"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-4 text-[15.5px] leading-relaxed text-muted">{description}</p>
        ) : null}
      </Reveal>
      <div className="mt-10 md:mt-14">{children}</div>
    </section>
  );
}
