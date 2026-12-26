import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { CareersFlexCarousel } from "../components/CareersFlexCarousel";
import { StarBorderButton } from "../components/StarBorderButton";
import { openRoles } from "../lib/site";

export const metadata: Metadata = {
  title: "Careers — Solvrex",
  description: "Open roles and careers at Solvrex.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Work with Solvrex."
        description="Explore open opportunities to collaborate with a practical, independent team."
      />

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-text">
              Open Positions
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Explore current roles.
            </h2>
          </div>
          <StarBorderButton href="#roles">View Roles →</StarBorderButton>
        </div>

        <CareersFlexCarousel roles={openRoles} />

        <div id="roles" className="mt-12 space-y-4 sm:space-y-5">
          {openRoles.map((role) => (
            <article
              key={role.title}
              data-crosshair-target
              className="flex flex-col gap-5 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-[#007cf7]/50 sm:flex-row sm:items-center sm:justify-between sm:rounded-3xl sm:p-7"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                  <span className="rounded-full border border-border bg-surface-subtle px-2.5 py-0.5 font-medium text-foreground">
                    {role.department}
                  </span>
                  <span>{role.type}</span>
                  <span>•</span>
                  <span>{role.location}</span>
                </div>
                <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground">
                  {role.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {role.description}
                </p>
              </div>

              <StarBorderButton href="/contact">Apply →</StarBorderButton>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
