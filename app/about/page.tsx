import type { Metadata } from "next";
import { AboutLanyard } from "../components/AboutLanyard";

export const metadata: Metadata = {
  title: "About — Solvrex",
  description:
    "Practical technology and business support focused on useful outcomes.",
};

export default function AboutPage() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] flex-col items-center justify-end overflow-hidden border-b border-border bg-background text-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(0,124,247,0.16),transparent_60%)]"
      />

      {/* Full-bleed centered interactive 3D Founder Lanyard (lazy-loaded for instant nav) */}
      <div className="absolute inset-0 z-10">
        <AboutLanyard />
      </div>

      {/* Subtle bottom hint */}
      <div className="pointer-events-none relative z-20 px-5 pb-8 text-center sm:pb-10">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/80 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          Drag, throw, or click the badge to flip
        </p>
      </div>
    </section>
  );
}
