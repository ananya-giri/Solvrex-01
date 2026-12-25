import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";
import { FaqAccordion } from "../components/FaqAccordion";
import { faqs } from "../lib/site";

export const metadata: Metadata = {
  title: "FAQ — Solvrex",
  description: "Frequently asked questions about Solvrex.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently asked questions."
        description="Practical answers about how we work across technology, business and career support."
      />

      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-6 sm:py-20">
        <FaqAccordion items={faqs} />
      </section>
    </>
  );
}
