import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { ServicesFlowingMenu } from "../components/ServicesFlowingMenu";
import { services } from "../lib/site";

export const metadata: Metadata = {
  title: "Services — Solvrex",
  description:
    "Brand strategy, web design & development, product engineering, and growth optimization.",
};

function toSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Everything you need to go from idea to launch."
        description="We partner with founders, product teams, and marketers to ship sharp brands, fast websites, and scalable digital products."
      />

      <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-6 sm:pt-16">
        <ServicesFlowingMenu />
      </section>

      <section className="mx-auto max-w-6xl px-5 py-14 sm:px-6 sm:py-20">
        <div className="grid gap-5 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <article
              key={service.title}
              id={toSlug(service.title)}
              className="scroll-mt-28 rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-[#007cf7]/50 sm:rounded-3xl sm:p-8"
            >
              <span className="font-mono text-xs font-medium text-[#007cf7]">
                0{index + 1}
              </span>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
                {service.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {service.description}
              </p>
              <ul className="mt-6 space-y-2.5 border-t border-border pt-6 text-sm text-foreground">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#007cf7]" />
                    {item}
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
