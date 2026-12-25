import type { Metadata } from "next";
import { PageHero } from "../components/PageHero";

export const metadata: Metadata = {
  title: "Contact — Solvrex",
  description: "Start a project with Solvrex.",
};

export default function ContactPage() {
  return (
    <PageHero
      eyebrow="Contact"
      title="Start a conversation."
      description="Tell us about your timeline, goals, and what you're building. We reply within one business day."
    />
  );
}
