import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { steps } from "../lib/site";

export const metadata: Metadata = {
  title: "Process — Solvrex",
  description: "How Solvrex takes projects from discovery to launch.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="Process"
        title="A simple, transparent way of working."
        description="No bloated decks or surprise timelines — just focused milestones, weekly previews, and clear communication from day one."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-5 sm:gap-8 md:grid-cols-2">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-border bg-surface p-6 sm:rounded-3xl sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-sm font-medium text-[#007cf7]">
                  {step.number}
                </span>
                <span className="rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-muted">
                  {step.duration}
                </span>
              </div>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
                {step.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
              <ul className="mt-6 space-y-2 border-t border-border pt-5 text-sm text-foreground">
                {step.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#007cf7]" />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
