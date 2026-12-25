import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { resources } from "../lib/site";

export const metadata: Metadata = {
  title: "Resources — Solvrex",
  description: "Guides, articles, and resources from Solvrex.",
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Guides & practical resources."
        description="Helpful reading and practical checklists across technology, business and career growth."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {resources.map((item) => (
            <article
              key={item.title}
              className="flex flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-[#007cf7]/50 sm:rounded-3xl sm:p-7"
            >
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-medium uppercase tracking-wider text-accent-text">
                  {item.category}
                </span>
                <span className="text-muted">{item.meta}</span>
              </div>
              <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                {item.title}
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
              <span className="mt-6 text-sm font-medium text-accent-text">
                [Read link] →
              </span>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
