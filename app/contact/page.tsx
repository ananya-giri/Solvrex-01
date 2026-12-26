import type { Metadata } from "next";
import { ContactBackground } from "../components/ContactBackground";
import { ContactHeading } from "../components/ContactHeading";

export const metadata: Metadata = {
  title: "Contact — Solvrex",
  description: "Start a project with Solvrex.",
};

export default function ContactPage() {
  return (
    <section
      data-header-dark
      className="relative overflow-hidden border-b border-border bg-background pb-14 pt-28 text-foreground sm:pb-20 sm:pt-36"
    >
      <ContactBackground />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-text">
          <span className="inline-block h-[1.5px] w-5 bg-accent" />
          Contact
        </p>

        <div className="mt-4">
          <ContactHeading text="Start a conversation." />
        </div>

        <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          Tell us about your timeline, goals, and what you&apos;re building. We
          reply within one business day.
        </p>
      </div>
    </section>
  );
}
