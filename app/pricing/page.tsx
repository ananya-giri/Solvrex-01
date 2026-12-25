 import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { PricingCardMotion } from "../components/PricingCardMotion";
import { PricingSections } from "../components/PricingSections";

export const metadata: Metadata = {
  title: "Career Services Pricing | Solvrex",
  description:
    "Transparent Solvrex career services pricing — Silver, Gold, and Platinum plans for managed applications, resume tailoring, LinkedIn, and interview prep.",
  alternates: {
    canonical: "/pricing",
  },
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Solvrex Career Services",
  description:
    "Managed job applications, resume tailoring, LinkedIn optimization, and interview preparation across Silver, Gold, and Platinum plans.",
  provider: {
    "@type": "Organization",
    name: "Solvrex",
  },
  url: "https://solvrex.in/pricing",
};

interface CycleRate {
  label: string;
  price: string;
}

interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  description: string;
  featured?: boolean;
  cycles: CycleRate[];
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

const pricingPlans: PricingPlan[] = [
  {
    id: "silver",
    name: "Silver",
    description: "Managed applications and a tailored resume to get moving.",
    cycles: [
      { label: "Basic", price: "$249" },
      { label: "Quarterly", price: "$649" },
      { label: "Half-Yearly", price: "$1,099" },
      { label: "Yearly", price: "$1,699" },
    ],
    features: [
      "Managed applications (up to your cycle cap)",
      "Resume tailoring",
      "Follow-ups",
      "Weekly report",
      "Dedicated operator + QA",
    ],
    ctaLabel: "Schedule Consultation →",
    ctaHref: "/contact?plan=silver",
  },
  {
    id: "gold",
    name: "Gold",
    badge: "Most Popular",
    description: "Higher volume, plus profile and interview prep.",
    featured: true,
    cycles: [
      { label: "Basic", price: "$349" },
      { label: "Quarterly", price: "$899" },
      { label: "Half-Yearly", price: "$1,499" },
      { label: "Yearly", price: "$2,399" },
    ],
    features: [
      "Everything in Silver, at higher volume",
      "LinkedIn optimization",
      "Human-assisted resume / JD matching",
    ],
    ctaLabel: "Schedule Consultation →",
    ctaHref: "/contact?plan=gold",
  },
  {
    id: "platinum",
    name: "Platinum",
    description: "Our most hands-on tier, with coaching and priority support.",
    cycles: [
      { label: "Basic", price: "$449" },
      { label: "Quarterly", price: "$1,099" },
      { label: "Half-Yearly", price: "$1,899" },
      { label: "Yearly", price: "$2,999" },
    ],
    features: [
      "Everything in Gold",
      "Interview prep materials",
      "Interview assistance",
      "Priority handling",
    ],
    ctaLabel: "Schedule Consultation →",
    ctaHref: "/contact?plan=platinum",
  },
];

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      <PageHero
        eyebrow="Pricing"
        title="Career Services Pricing"
        description="Transparent Solvrex career services pricing — managed applications, resume tailoring, LinkedIn optimization, and interview prep."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-5 sm:gap-8 md:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCardMotion key={plan.id} featured={plan.featured}>
              <article
                className={`flex h-full flex-col rounded-2xl border p-6 transition-colors duration-300 sm:rounded-3xl sm:p-8 ${
                  plan.featured
                    ? "border-[#007cf7]/65 bg-surface group-hover:border-[#007cf7]"
                    : "border-border bg-surface group-hover:border-[#007cf7]/55"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold tracking-tight text-foreground">
                    {plan.name}
                  </h2>
                  {plan.badge && (
                    <span className="rounded-full bg-[#007cf7]/15 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-accent-text">
                      {plan.badge}
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-muted">
                  {plan.description}
                </p>

                <div className="mt-6 space-y-3 border-t border-border pt-5">
                  {plan.cycles.map((cycle) => (
                    <div
                      key={cycle.label}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-muted">{cycle.label}</span>
                      <span className="font-semibold text-foreground">
                        {cycle.price}
                      </span>
                    </div>
                  ))}
                </div>

                <ul className="mt-6 flex-1 space-y-2.5 border-t border-border pt-6 text-sm text-foreground">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href={plan.ctaHref}
                  className={`mt-8 inline-flex h-11 w-full items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    plan.featured
                      ? "bg-accent text-white hover:bg-accent-hover"
                      : "border border-border-strong bg-surface-subtle text-foreground hover:bg-background"
                  }`}
                >
                  {plan.ctaLabel}
                </Link>
              </article>
            </PricingCardMotion>
          ))}
        </div>
      </section>

      <PricingSections />
    </>
  );
}