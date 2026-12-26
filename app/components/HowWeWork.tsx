"use client";

import SpotlightCard from "./SpotlightCard";
import AnimatedContent from "./AnimatedContent";
import { ProcessShapeWaves } from "./ProcessShapeWaves";
import { useTheme } from "./ThemeProvider";

const processSteps = [
  {
    step: "STEP 01",
    title: "Discovery",
    description:
      "We learn your goals, constraints, and where the friction really is.",
    hasNode: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        className="h-5 w-5"
      >
        <circle cx="11" cy="11" r="6.5" />
        <path strokeLinecap="round" d="M16 16l4 4" />
      </svg>
    ),
  },
  {
    step: "STEP 02",
    title: "Plan",
    description:
      "A clear, scoped plan — deliverables, timeline, and a transparent price.",
    hasNode: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        className="h-5 w-5"
      >
        <rect x="5" y="3.5" width="14" height="17" rx="2.5" />
        <path strokeLinecap="round" d="M9 8.5h6M9 12.5h6M9 16.5h4" />
      </svg>
    ),
  },
  {
    step: "STEP 03",
    title: "Deliver",
    description:
      "We do the work alongside you and stay accountable to outcomes.",
    hasNode: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 3L10 14M21 3l-6.5 18L10 14 3 9.5 21 3z"
        />
      </svg>
    ),
  },
];

export function HowWeWork() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <section
      id="how-we-work"
      data-header-dark
      className="relative overflow-hidden border-t border-border bg-background py-16 text-foreground sm:py-20 lg:flex lg:min-h-[100dvh] lg:flex-col lg:justify-center lg:py-16"
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${
          isLight
            ? "bg-[radial-gradient(ellipse_at_88%_88%,rgba(0,124,247,0.08),transparent_48%)]"
            : "bg-[radial-gradient(ellipse_at_12%_12%,rgba(255,255,255,0.06),transparent_42%),radial-gradient(ellipse_at_88%_88%,rgba(0,124,247,0.14),transparent_48%)]"
        }`}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
        <ProcessShapeWaves />
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-text">
              <span className="inline-block h-[1.5px] w-5 bg-accent" />
              How we work
            </p>
            <h2 className="mt-4 text-3xl font-light leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[3.25rem]">
              A simple, accountable process.
            </h2>
          </div>

          <p className="max-w-sm border-l border-border-strong pl-5 text-sm leading-relaxed text-muted lg:mb-1.5">
            No black box, no hand-offs. You know what happens next and who is responsible.
          </p>
        </div>

        <AnimatedContent
          distance={28}
          duration={0.65}
          stagger={0.12}
          threshold={0.15}
          className="mt-12 grid gap-5 md:grid-cols-3 lg:mt-16 lg:gap-6"
        >
          {processSteps.map((item) => (
            <SpotlightCard
              key={item.step}
              theme={theme}
              spotlightColor="#007cf7"
              intensity={isLight ? 0.14 : 0.2}
              borderGlow={0.8}
              spotlightSize={280}
              proximity={100}
              className="!rounded-2xl !p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:!p-7 lg:!p-8"
            >
              <div className="relative z-10 flex h-full flex-col">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-text">
                  {item.step}
                </span>

                <div className="mt-4 flex items-center gap-3 sm:mt-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#3b82f6]/25 bg-[#007cf7]/10 text-accent-text sm:h-12 sm:w-12">
                    {item.icon}
                  </div>
                  <div className="relative flex flex-1 items-center">
                    <div
                      className={`h-px w-full ${
                        isLight
                          ? "bg-gradient-to-r from-[#007cf7]/40 via-zinc-300 to-zinc-200"
                          : "bg-gradient-to-r from-[#3b82f6]/40 via-white/15 to-white/10"
                      }`}
                    />
                    {item.hasNode ? (
                      <span
                        aria-hidden="true"
                        className={`absolute right-0 h-2.5 w-2.5 rounded-full ${
                          isLight
                            ? "bg-[#007cf7] shadow-[0_0_0_4px_rgba(0,124,247,0.2),0_0_12px_rgba(0,124,247,0.5)]"
                            : "bg-white shadow-[0_0_0_4px_rgba(59,130,246,0.32),0_0_18px_rgba(96,165,250,0.95)]"
                        }`}
                      />
                    ) : (
                      <span
                        aria-hidden="true"
                        className="absolute right-0 h-2 w-2 rounded-full bg-[#3b82f6] shadow-[0_0_12px_rgba(59,130,246,0.85)]"
                      />
                    )}
                  </div>
                </div>

                <h3 className="mt-6 text-xl font-semibold tracking-tight text-foreground sm:mt-8 sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            </SpotlightCard>
          ))}
        </AnimatedContent>
      </div>
    </section>
  );
}
