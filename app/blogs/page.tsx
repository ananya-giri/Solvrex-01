import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components/PageHero";
import { blogPosts } from "../lib/site";

export const metadata: Metadata = {
  title: "Blogs — Solvrex",
  description:
    "Notes, insights and practical articles across technology, business and careers.",
};

export default function BlogsPage() {
  return (
    <>
      <PageHero
        eyebrow="Blogs"
        title="Notes, insights & updates."
        description="Articles and practical perspectives across technology, business and career growth."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-[#007cf7]/60 hover:shadow-[0_0_28px_rgba(0,124,247,0.12)]"
            >
              {/* Placeholder cover slot — ready for blog cover images */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-subtle" />

              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-text">
                  <span>{post.category}</span>
                  <span aria-hidden="true" className="text-muted">
                    ·
                  </span>
                  <span className="text-muted">{post.date}</span>
                </div>

                <h2 className="mt-3 text-lg font-semibold tracking-tight text-foreground">
                  {post.title}
                </h2>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                  {post.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-4 text-xs">
                  <span className="font-mono text-muted">{post.readTime}</span>
                  <span className="inline-flex items-center gap-1 font-medium text-accent-text">
                    Coming soon
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-6 sm:p-8">
          <div>
            <p className="text-sm font-semibold text-foreground">
              Looking for practical checklists right now?
            </p>
            <p className="mt-1 text-sm text-muted">
              Browse our existing guides and frameworks in Resources.
            </p>
          </div>
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            Browse Resources <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
