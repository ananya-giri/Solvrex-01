import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { ResourceBounceCard } from "../components/ResourceBounceCard";
import { ResourcesSidebarNav } from "../components/ResourcesSidebarNav";
import { resources } from "../lib/site";

export const metadata: Metadata = {
  title: "Resources — Solvrex",
  description: "Guides, articles, and resources from Solvrex.",
};

interface GuideMeta {
  slug: string;
  category: string;
  readTime: string;
  title: string;
  description: string;
  learnings: string[];
  href: string;
}

const learningsBySlug: Record<string, string[]> = {
  "resume-tailoring": [
    "Why generic resumes fail",
    "How ATS systems work",
    "Matching keywords correctly",
    "Highlighting relevant experience",
  ],
  "linkedin-visibility": [
    "Headline optimization",
    "About section",
    "Experience section",
    "Skills strategy",
  ],
  "networking-referrals": [
    "Building relationships first",
    "Outreach message examples",
    "Follow-up etiquette",
    "Common mistakes",
  ],
  "structured-job-search": [
    "Weekly targets",
    "Application tracking",
    "Referral tracking",
    "Interview preparation",
  ],
  "interview-checklist": [
    "Research",
    "Behavioral questions",
    "Technical preparation",
    "Follow-up communication",
  ],
  "offer-negotiation": [
    "Total compensation breakdown",
    "Market anchoring",
    "Clarifying trade-offs",
    "Written confirmation",
  ],
};

function toSafeSlug(value: string, index: number) {
  const cleaned = value
    .toLowerCase()
    .replace(/\[.*?\]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return cleaned || `guide-${index + 1}`;
}

export default function ResourcesPage() {
  const cards: GuideMeta[] = resources.map((item, index) => {
    const rawSlug =
      "slug" in item && typeof item.slug === "string" ? item.slug : item.title;
    const slug = toSafeSlug(rawSlug, index);

    return {
      slug,
      category: item.category.replace(/\[|\]/g, "").toUpperCase() || "GUIDE",
      readTime: item.meta.replace(/\[|\]/g, "").toUpperCase() || "5 MIN READ",
      title: item.title,
      description: item.description,
      learnings: learningsBySlug[slug] ?? [
        "Core frameworks and checklists",
        "Practical templates to apply immediately",
        "Common pitfalls to avoid",
        "Next steps for execution",
      ],
      href: `/resources/${slug}`,
    };
  });

  return (
    <>
      <PageHero
        eyebrow="Resources"
        title="Guides & practical resources."
        description="Helpful reading and practical checklists across technology, business and career growth."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:items-start lg:gap-10">
          <ResourcesSidebarNav
            items={cards.map((c) => ({ slug: c.slug, title: c.title }))}
          />

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            {cards.map((item) => (
              <ResourceBounceCard key={item.slug}>
                <article
                  id={item.slug}
                  data-crosshair-target
                  className="flex h-full scroll-mt-28 flex-col rounded-3xl border border-border bg-surface p-7 text-foreground shadow-[0_8px_28px_rgba(15,23,42,0.06)] transition-colors hover:border-[#007cf7]/60 sm:p-8"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {item.category} · {item.readTime}
                  </p>

                  <h2 className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                    {item.title}
                  </h2>

                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>

                  <div className="mt-6 flex-1 border-t border-border pt-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-text">
                      WHAT YOU&apos;LL LEARN
                    </p>
                    <ul className="mt-3.5 space-y-2.5 text-sm text-foreground/85">
                      {item.learnings.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <span className="mt-0.5 font-bold text-accent">
                            ✓
                          </span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={item.href}
                    className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-[#007cf7]/50 bg-[#007cf7]/10 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-accent-text transition-colors hover:border-[#007cf7] hover:bg-[#007cf7] hover:text-white"
                  >
                    READ GUIDE <span aria-hidden="true">→</span>
                  </Link>
                </article>
              </ResourceBounceCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}