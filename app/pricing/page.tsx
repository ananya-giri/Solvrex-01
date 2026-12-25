import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { pricingPlans } from "../lib/site";

export const metadata: Metadata = {
  title: "Pricing — Solvrex",
  description: "Pricing and engagement options for Solvrex.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Clear, scoped pricing."
        description="Every engagement is scoped transparently around your goals, deliverables and timeline."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-5 sm:gap-8 md:grid-cols-3">
          {pricingPlans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-6 sm:rounded-3xl sm:p-8 ${
                plan.featured
                  ? "border-[#007cf7]/65 bg-surface shadow-[0_0_32px_rgba(0,124,247,0.12)]"
                  : "border-border bg-surface"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  {plan.name}
                </h2>
                {plan.featured && (
                  <span className="rounded-full bg-[#007cf7]/15 px-2.5 py-0.5 text-[11px] font-medium text-accent-text">
                    [Badge]
                  </span>
                )}
              </div>

              <div className="mt-5">
                <p className="text-3xl font-semibold tracking-tight text-foreground">
                  {plan.price}
                </p>
                <p className="mt-1 text-xs text-muted">{plan.period}</p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-muted">
                {plan.description}
              </p>

              <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6 text-sm text-foreground">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link
                href="/contact"
                className={`mt-8 inline-flex h-11 w-full items-center justify-center rounded-full text-sm font-medium transition-colors ${
                  plan.featured
                    ? "bg-accent text-white hover:bg-accent-hover"
                    : "border border-border-strong bg-surface-subtle text-foreground hover:bg-background"
                }`}
              >
                Get Started
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
