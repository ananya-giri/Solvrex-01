
"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type CellValue = boolean | string;

interface ComparisonRow {
  feature: string;
  summary: string;
  silver: CellValue;
  gold: CellValue;
  platinum: CellValue;
}

const comparisonRows: ComparisonRow[] = [
  {
    feature: "Managed applications",
    summary:
      "End-to-end job submissions handled by operators per cycle, with caps confirmed before you start.",
    silver: "Up to cap",
    gold: "Higher volume",
    platinum: "Higher volume",
  },
  {
    feature: "Resume tailoring",
    summary:
      "Role-specific resume adjustments aligned to target titles and ATS keywords.",
    silver: true,
    gold: true,
    platinum: true,
  },
  {
    feature: "Follow-ups",
    summary:
      "Structured follow-up cadence on active applications where applicable.",
    silver: true,
    gold: true,
    platinum: true,
  },
  {
    feature: "Weekly report",
    summary:
      "Clear weekly summary of submitted roles, statuses, and next steps.",
    silver: true,
    gold: true,
    platinum: true,
  },
  {
    feature: "Dedicated operator + QA",
    summary:
      "Assigned operator execution with quality checks before applications go out.",
    silver: true,
    gold: true,
    platinum: true,
  },
  {
    feature: "LinkedIn optimization",
    summary:
      "Headline, about section, and experience positioning for recruiter search.",
    silver: false,
    gold: true,
    platinum: true,
  },
  {
    feature: "Human-assisted resume / JD matching",
    summary:
      "Manual review matching your background against high-priority job descriptions.",
    silver: false,
    gold: true,
    platinum: true,
  },
  {
    feature: "Interview prep materials",
    summary: "Targeted question banks, role briefs, and preparation guides.",
    silver: false,
    gold: false,
    platinum: true,
  },
  {
    feature: "Interview assistance",
    summary: "Hands-on coaching and structured walkthroughs ahead of rounds.",
    silver: false,
    gold: false,
    platinum: true,
  },
  {
    feature: "Priority handling",
    summary:
      "Faster turnaround on edits, escalations, and urgent role submissions.",
    silver: false,
    gold: false,
    platinum: true,
  },
];

const addOns = [
  { name: "Standalone mock interview session", price: "On request" },
  { name: "Resume / LinkedIn rewrite (one-off)", price: "On request" },
  { name: "AI-assisted resume / JD matching", price: "$49" },
];

const faqs = [
  {
    code: "Q1",
    question: "How is pricing structured?",
    answer:
      "Career Services is priced per application cycle. You pick a tier, we confirm the scope, and you're billed per cycle — no long lock-in.",
  },
  {
    code: "Q2",
    question: "How many applications does a cycle include?",
    answer:
      "Each tier covers a set number of managed applications per cycle. We confirm the exact cap with you before we start so expectations are clear.",
  },
  {
    code: "Q3",
    question: "Can I add services to a plan?",
    answer:
      "Yes. Add-ons like a standalone mock interview, a one-off resume/LinkedIn rewrite, or AI-assisted matching can be added to any tier.",
  },
  {
    code: "Q4",
    question: "Do you work with businesses too?",
    answer:
      "Yes. Business & IT work — websites, digital marketing, and operational support — is scoped per project or as a monthly retainer. Request a quote and we'll tailor it.",
  },
  {
    code: "Q5",
    question: "How do I get started?",
    answer:
      "Book a free consultation. We'll recommend the right tier and confirm scope before any commitment.",
  },
];

const policyClauses = [
  "The 7-day free trial begins on your signup date and includes full access to your selected plan's features. Cancel anytime in this window at no charge.",
  "If not cancelled, billing for your plan (at the discounted price, if a promo code was applied) begins automatically on Day 8.",
  "Quarterly, Half-Yearly, and Yearly plans renew automatically at the end of each cycle at the full price, unless cancelled before the renewal date.",
  "Promo codes apply to your first billing cycle only, have no cash value, and cannot be exchanged for cash.",
  "No refunds are provided after the free trial period has ended or once a subscription is active. Cancel before your next renewal date to stop future billing.",
  "One free trial is permitted per customer (per email, phone number, or payment method).",
];

function CheckIcon() {
  return (
    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#007cf7]/40 bg-[#007cf7]/15 text-[#68b5ff]">
      <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none">
        <path
          d="M3.5 8.5L6.5 11.5L12.5 4.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function renderCell(value: CellValue) {
  if (value === true) return <CheckIcon />;
  if (value === false) return <span className="text-muted">—</span>;
  return (
    <span className="inline-flex rounded-full border border-border bg-surface-subtle px-3 py-1 text-xs font-medium text-foreground">
      {value}
    </span>
  );
}

function HoloRowCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [pointer, setPointer] = useState({ x: 50, y: 50 });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setPointer({ x: px, y: py });
    setTilt({
      x: ((py - 50) / 50) * -2.2,
      y: ((px - 50) / 50) * 2.2,
    });
  }

  function handleMouseLeave() {
    setHovered(false);
    setTilt({ x: 0, y: 0 });
    setPointer({ x: 50, y: 50 });
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) translateY(${
          hovered ? "-2px" : "0px"
        })`,
        transition: hovered
          ? "transform 120ms ease-out"
          : "transform 380ms cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`group relative overflow-hidden rounded-2xl border bg-surface transition-colors duration-300 will-change-transform ${
        hovered
          ? "border-[#007cf7]/65 shadow-[0_0_28px_rgba(0,124,247,0.16)]"
          : "border-border"
      } ${className}`}
    >
      <div
        style={{
          background: `radial-gradient(circle at ${pointer.x}% ${pointer.y}%, rgba(255, 255, 255, 0.14), rgba(0, 124, 247, 0.14) 35%, transparent 68%)`,
          opacity: hovered ? 1 : 0,
          transition: "opacity 240ms ease",
        }}
        className="pointer-events-none absolute inset-0"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

export function PricingSections() {
  const [policyExpanded, setPolicyExpanded] = useState(false);
  const [activeRow, setActiveRow] = useState<ComparisonRow | null>(null);

  // FAQ AnimatedList state
  const [selectedFaqIndex, setSelectedFaqIndex] = useState(-1);
  const [faqMounted, setFaqMounted] = useState(false);
  const faqRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    faqRefs.current.length = faqs.length;
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => setFaqMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!activeRow) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActiveRow(null);
    }
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeRow]);

  function handleFaqKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next =
        selectedFaqIndex < 0 ? 0 : Math.min(faqs.length - 1, selectedFaqIndex + 1);
      setSelectedFaqIndex(next);
      faqRefs.current[next]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      faqRefs.current[next]?.focus({ preventScroll: true });
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev =
        selectedFaqIndex < 0 ? faqs.length - 1 : Math.max(0, selectedFaqIndex - 1);
      setSelectedFaqIndex(prev);
      faqRefs.current[prev]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      faqRefs.current[prev]?.focus({ preventScroll: true });
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-20 px-5 pb-24 sm:px-6">
      {/* Compare plans (clickable pop-up rows) */}
      <section aria-labelledby="compare-plans-heading">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2
            id="compare-plans-heading"
            className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
          >
            Compare plans
          </h2>
          <p className="text-xs text-muted">Click any row to inspect details</p>
        </div>

        <div className="mt-6 overflow-x-auto pb-2 md:overflow-x-visible">
          <div className="min-w-[640px] space-y-2.5 md:min-w-0">
            {/* Header */}
            <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] items-center rounded-2xl border border-border/70 bg-surface/60 px-6 py-4 text-xs uppercase tracking-wider text-muted">
              <div className="font-medium">Feature</div>
              <div className="text-center font-medium">Silver</div>
              <div className="text-center">
                <div className="font-medium text-foreground">Gold</div>
                <div className="mt-0.5 text-[10px] font-semibold tracking-widest text-[#4da3ff]">
                  MOST POPULAR
                </div>
              </div>
              <div className="text-center font-medium">Platinum</div>
            </div>

            {/* Pop-out rows */}
            {comparisonRows.map((row) => (
              <button
                key={row.feature}
                type="button"
                onClick={() => setActiveRow(row)}
                className="group relative grid w-full grid-cols-[1.5fr_1fr_1fr_1fr] items-center rounded-2xl border border-border bg-surface px-6 py-4 text-left text-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#007cf7]/75 hover:bg-surface-subtle hover:shadow-[0_12px_28px_rgba(0,124,247,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007cf7]"
              >
                <div className="flex items-center gap-3 pr-4 font-medium text-foreground">
                  <span>{row.feature}</span>
                  <span className="rounded-md border border-[#007cf7]/30 bg-[#007cf7]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#68b5ff] opacity-0 transition-opacity group-hover:opacity-100">
                    View
                  </span>
                </div>
                <div className="flex justify-center">
                  {renderCell(row.silver)}
                </div>
                <div className="flex justify-center rounded-xl py-0.5 group-hover:bg-[#007cf7]/10">
                  {renderCell(row.gold)}
                </div>
                <div className="flex justify-center">
                  {renderCell(row.platinum)}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Pop-up modal */}
        {activeRow && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={() => setActiveRow(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="row-modal-title"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-[#007cf7]/60 bg-surface p-6 shadow-[0_24px_70px_rgba(0,124,247,0.28)] sm:p-7"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#4da3ff]">
                    Feature breakdown
                  </p>
                  <h3
                    id="row-modal-title"
                    className="mt-1 text-xl font-semibold text-foreground"
                  >
                    {activeRow.feature}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveRow(null)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-surface-subtle text-sm text-muted transition-colors hover:text-foreground"
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {activeRow.summary}
              </p>

              <div className="mt-5 grid grid-cols-3 gap-3">
                <div className="rounded-2xl border border-border bg-background/60 p-3.5 text-center">
                  <div className="text-xs text-muted">Silver</div>
                  <div className="mt-2 flex justify-center">
                    {renderCell(activeRow.silver)}
                  </div>
                </div>
                <div className="rounded-2xl border border-[#007cf7]/50 bg-[#007cf7]/10 p-3.5 text-center">
                  <div className="text-xs font-medium text-foreground">Gold</div>
                  <div className="mt-2 flex justify-center">
                    {renderCell(activeRow.gold)}
                  </div>
                </div>
                <div className="rounded-2xl border border-border bg-background/60 p-3.5 text-center">
                  <div className="text-xs text-muted">Platinum</div>
                  <div className="mt-2 flex justify-center">
                    {renderCell(activeRow.platinum)}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveRow(null)}
                  className="inline-flex h-10 items-center justify-center rounded-full border border-border px-5 text-sm text-muted hover:text-foreground"
                >
                  Close
                </button>
                <Link
                  href="/contact"
                  className="inline-flex h-10 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-white hover:bg-accent-hover"
                >
                  Schedule Consultation →
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Add-ons & Business & IT services */}
      <section className="grid gap-10 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Add-ons
          </h2>
          <dl className="mt-5 divide-y divide-border/80 border-t border-border/80">
            {addOns.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between gap-4 py-4 text-sm"
              >
                <dt className="text-foreground">{item.name}</dt>
                <dd className="shrink-0 font-medium text-muted">
                  {item.price}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Business &amp; IT services
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-muted">
            Websites, digital marketing, and operational support are scoped to
            your needs — project-based or as a monthly retainer. Request a quote
            and we&apos;ll tailor it.
          </p>
          <Link
            href="/contact?scope=business-it"
            className="mt-6 inline-flex h-11 items-center justify-center rounded-full border border-border-strong bg-surface px-6 text-sm font-medium text-foreground transition-colors hover:border-[#007cf7]/60 hover:bg-surface-subtle"
          >
            Request a quote →
          </Link>
        </div>
      </section>

      {/* Frequently asked questions (AnimatedList effect) */}
      <section aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
        >
          Frequently asked questions
        </h2>

        <div
          tabIndex={0}
          onKeyDown={handleFaqKeyDown}
          role="listbox"
          aria-label="Frequently asked questions"
          className="relative mt-6 rounded-3xl border border-border/80 bg-surface/50 p-3 outline-none focus-visible:ring-2 focus-visible:ring-[#007cf7]/60 sm:p-4"
        >
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-10 rounded-t-3xl bg-gradient-to-b from-background/80 to-transparent" />

          <div className="max-h-[540px] space-y-2.5 overflow-y-auto pr-1 [scrollbar-color:rgba(120,140,170,0.35)_transparent] [scrollbar-width:thin]">
            {faqs.map((faq, index) => {
              const isSelected = selectedFaqIndex === index;

              return (
                <button
                  key={faq.code}
                  ref={(el) => {
                    faqRefs.current[index] = el;
                  }}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedFaqIndex(index);
                    faqRefs.current[index]?.focus();
                  }}
                  style={{
                    transitionDelay: faqMounted ? "0ms" : `${index * 0.05}s`,
                  }}
                  className={`group relative flex w-full items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ease-[cubic-bezier(0.22,1.4,0.36,1)] sm:gap-5 sm:p-6 ${
                    faqMounted
                      ? "translate-y-0 scale-100 opacity-100"
                      : "translate-y-3 scale-[0.97] opacity-0"
                  } ${
                    isSelected
                      ? "-translate-y-0.5 scale-[1.01] border-[#007cf7]/75 bg-surface shadow-[0_0_30px_rgba(0,124,247,0.2)]"
                      : "border-border bg-surface/90 hover:border-[#007cf7]/45"
                  }`}
                >
                  <span
                    className={`inline-flex h-7 w-9 shrink-0 items-center justify-center rounded-md border text-xs font-semibold transition-colors ${
                      isSelected
                        ? "border-[#007cf7] bg-[#007cf7]/20 text-white"
                        : "border-[#007cf7]/35 bg-[#007cf7]/15 text-[#68b5ff]"
                    }`}
                  >
                    {faq.code}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-foreground sm:text-base">
                      {faq.question}
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {faq.answer}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-10 rounded-b-3xl bg-gradient-to-t from-background/80 to-transparent" />
        </div>
      </section>

      {/* Billing & Refund Policy */}
      <section aria-labelledby="policy-heading">
        <HoloRowCard className="rounded-3xl">
          <div
            onClick={() => setPolicyExpanded((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-expanded={policyExpanded}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setPolicyExpanded((prev) => !prev);
              }
            }}
            className="cursor-pointer p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#007cf7]/35 bg-[#007cf7]/15 text-sm font-semibold text-[#68b5ff]">
                  !
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-widest text-[#4da3ff]">
                    Before you proceed
                  </p>
                  <h2
                    id="policy-heading"
                    className="text-xl font-semibold tracking-tight text-foreground"
                  >
                    Billing &amp; Refund Policy
                  </h2>
                </div>
              </div>

              <span className="rounded-full border border-[#007cf7]/40 bg-[#007cf7]/15 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#68b5ff]">
                7-Day Free Trial · 6 Clauses
              </span>
            </div>

            {!policyExpanded ? (
              <div className="mt-6 space-y-4">
                <p className="max-w-3xl text-sm leading-relaxed text-muted">
                  Your 7-day free trial includes full access to your selected
                  plan. Review the cancellation window, automatic renewal
                  policies, and refund terms before completing your subscription.
                </p>
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#007cf7]/40 bg-[#007cf7]/10 px-4 py-2 text-xs font-medium text-[#8ec5ff]">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#007cf7] text-white">
                    ↓
                  </span>
                  Click to view full policy &amp; agreement
                </div>
              </div>
            ) : (
              <div className="mt-6 space-y-6 border-t border-border/80 pt-6">
                <div className="rounded-2xl border border-[#007cf7]/45 bg-[#007cf7]/10 p-4 sm:p-5">
                  <p className="text-sm leading-relaxed text-foreground">
                    Your 7-day free trial includes full access to your selected
                    plan. If you don&apos;t cancel before Day 8, billing begins
                    automatically for the plan you chose. No refunds are issued
                    after the trial period ends or once a subscription is active
                    — to avoid the next charge, simply cancel before your renewal
                    date.
                  </p>
                </div>

                <p className="text-center text-[11px] font-semibold uppercase tracking-widest text-muted">
                  Terms you&apos;re agreeing to
                </p>

                <ol className="space-y-4">
                  {policyClauses.map((clause, index) => (
                    <li
                      key={clause}
                      className="flex items-start gap-3.5 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#007cf7]/40 bg-[#007cf7]/15 text-xs font-semibold text-[#68b5ff]">
                        {index + 1}
                      </span>
                      <span>{clause}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </HoloRowCard>
      </section>
    </div>
  );
}
