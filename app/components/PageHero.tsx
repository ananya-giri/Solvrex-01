import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-border bg-background pb-14 pt-28 text-foreground sm:pb-16 sm:pt-32 lg:pb-20 lg:pt-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(0,124,247,0.14),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(59,130,246,0.08),transparent_50%)]"
      />
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
            {eyebrow}
          </p>
          <h1 className="mt-3 text-[2rem] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground sm:mt-4 sm:text-5xl sm:leading-[1.06]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-[0.975rem] leading-relaxed text-muted sm:mt-5 sm:text-lg">
            {description}
          </p>
          {children && <div className="mt-7 sm:mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
