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
    </section>
  );
}
