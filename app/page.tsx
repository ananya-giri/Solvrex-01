import Link from "next/link";
import { HeroFluxBg } from "./components/HeroFluxBg";
import { HowWeWork } from "./components/HowWeWork";
import { FaqAccordion } from "./components/FaqAccordion";
import { StarBorderButton } from "./components/StarBorderButton";
import { capabilities, faqs } from "./lib/site";

const capabilityIcons = [
  <svg key="it" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />
  </svg>,
  <svg key="business" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10" aria-hidden="true">
    <path strokeLinecap="round" strokeLinejoin="round" d="M4 18l5-5 4 4 7-8M14 9h6v6" />
  </svg>,
  <svg key="career" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10" aria-hidden="true">
    <circle cx="12" cy="8" r="3.5" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 20c1.2-3.2 3.8-5 7-5s5.8 1.8 7 5" />
  </svg>,
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section
        id="hero"
        className="relative flex min-h-[100dvh] flex-col justify-end overflow-hidden bg-background text-foreground sm:justify-center"
      >
        <HeroFluxBg />

        {/* Top spacer on desktop to vertically center hero copy */}
        <div aria-hidden="true" className="hidden h-24 sm:block" />

        {/* Hero Content */}
        <div className="pointer-events-none relative z-10 mx-auto w-full max-w-6xl px-5 pb-12 pt-24 sm:px-6 sm:pb-0 sm:pt-0">
          <div className="max-w-xl sm:max-w-2xl">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface-subtle px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-muted backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Business enablement · India
            </p>
            <h1 className="text-[2.2rem] font-semibold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-[4rem] sm:leading-[1.04]">
              Let’s build the future together
            </h1>
            <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted sm:mt-6 sm:max-w-xl sm:text-lg">
              Technology, digital foundations, and hands-on business support — brought together by a senior, independent team focused on useful outcomes
            </p>

            <div className="pointer-events-auto mt-7 grid grid-cols-2 gap-2.5 sm:mt-9 sm:flex sm:flex-row sm:items-center sm:gap-3.5">
              <StarBorderButton href="/contact" fullWidth className="sm:w-auto">
                Book Consultation
                <span aria-hidden="true" className="text-base leading-none">
                  ›
                </span>
              </StarBorderButton>
              <Link
                href="/about"
                className="inline-flex h-11 w-full items-center justify-center whitespace-nowrap rounded-xl border border-border-strong bg-surface-subtle px-3 text-[0.8rem] font-medium text-foreground backdrop-blur-md transition-colors hover:bg-surface sm:h-12 sm:w-auto sm:rounded-full sm:px-7 sm:text-sm"
              >
                Know more about us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities / Support Grid (no images yet) */}
      <section
        id="capabilities"
        data-header-dark
        className="relative overflow-hidden border-t border-border bg-background py-16 text-foreground sm:py-20 lg:flex lg:min-h-[100dvh] lg:flex-col lg:justify-center lg:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(0,124,247,0.12),transparent_58%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                One team, three ways to move forward
              </p>
              <h2 className="mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-foreground sm:text-4xl lg:text-[2.75rem]">
                Support for your technology, your business and your career
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted lg:pb-1">
              Make better technology decisions, run your business more smoothly or take your next career step with practical support.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-11 lg:grid-cols-3">
            {capabilities.map((item, index) => (
              <Link
                key={item.title}
                href={item.href}
                className="group flex h-full flex-col overflow-hidden rounded-sm border border-border bg-surface transition-all duration-300 hover:-translate-y-0.5 hover:border-[#007cf7]/65 hover:shadow-[0_0_32px_rgba(0,124,247,0.14)]"
              >
                {/* Visual header — graphic treatment until card photos are ready */}
                <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-border bg-[radial-gradient(ellipse_at_30%_20%,rgba(0,124,247,0.22),transparent_60%)] lg:aspect-[16/9]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(127,127,127,0.35)_1px,transparent_1px)] [background-size:18px_18px]"
                  />
                  <span className="absolute left-5 top-4 font-mono text-xs text-accent-text">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="relative text-muted transition-all duration-300 group-hover:scale-110 group-hover:text-accent-text">
                    {capabilityIcons[index]}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 lg:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold tracking-tight text-foreground">
                      {item.title}
                    </h3>
                    <span
                      aria-hidden="true"
                      className="text-base leading-none text-accent-text transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                  <ul className="mt-3.5 space-y-2 text-sm leading-relaxed text-muted">
                    {item.bullets.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <HowWeWork />

      {/* Short FAQ Preview */}
      <section
        id="faq"
        data-header-dark
        className="relative overflow-hidden border-t border-border bg-background py-14 text-foreground sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="lg:col-span-4">
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent-text">
                <span className="inline-block h-[1.5px] w-5 bg-accent" />
                FAQ
              </p>
              <h2 className="mt-3 text-3xl font-normal leading-[1.12] tracking-[-0.03em] text-foreground sm:text-4xl">
                Questions we often help answer
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Practical answers about how we work across technology, business and career support.
              </p>
              <Link
                href="/faq"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent-text transition-opacity hover:opacity-80"
              >
                View all FAQs <span aria-hidden="true">→</span>
              </Link>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={faqs} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
