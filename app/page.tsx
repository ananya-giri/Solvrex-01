import StaggeredMenu from "./components/StaggeredMenu";
import { Navbar } from "./components/Navbar";
import { ContactForm } from "./components/ContactForm";
import { Faq } from "./components/Faq";
import FluxLines from "./components/FluxLines";

const SITE = "https://www.solvrex.in";
const CONTACT_EMAIL = "official@solvrex.in";

// Same items as the existing navbar, with FAQ added before Contact.
// This is the hamburger menu (mobile / tablet).
const menuItems = [
  { label: "Services", ariaLabel: "View our services", link: `${SITE}/services` },
  { label: "Pricing", ariaLabel: "View pricing", link: `${SITE}/pricing` },
  { label: "Resources", ariaLabel: "Browse resources", link: `${SITE}/resources` },
  { label: "Careers", ariaLabel: "Careers at Solvrex", link: `${SITE}/careers` },
  { label: "About", ariaLabel: "Learn about Solvrex", link: `${SITE}/about` },
  { label: "FAQ", ariaLabel: "Frequently asked questions", link: "#faq" },
  { label: "Contact", ariaLabel: "Contact Solvrex", link: "#contact" },
];

const menuContactItems = [
  { label: CONTACT_EMAIL, link: `mailto:${CONTACT_EMAIL}` },
  { label: "solvrex.in", link: SITE },
];

const pillars = [
  {
    number: "01",
    title: "IT Consulting",
    description:
      "Independent technology guidance — build a stable foundation for the way you work, without vendor bias.",
    items: [
      "Technology Assessment",
      "Platform Evaluation",
      "Architecture Guidance",
      "Implementation Planning",
      "Automation Opportunities",
    ],
    href: `${SITE}/services/technology-consulting`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Business Enablement",
    description:
      "Website development and operational support that makes outreach, opportunities and day-to-day work easier to manage.",
    items: [
      "Website Development",
      "Google Business Profile Setup",
      "Business Process Improvement",
      "Operational Support",
      "Digital Enablement",
    ],
    href: `${SITE}/services/business-enablement`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 18l5-5 4 4 7-8M14 9h6v6" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Career Services",
    description:
      "Support for career transitions — helping students and professionals take their next confident step.",
    items: [
      "Resume Review",
      "LinkedIn Review",
      "Job Search Strategy",
      "Application Support",
      "Career Guidance",
    ],
    href: `${SITE}/services/career-services`,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-10 w-10">
        <circle cx="12" cy="8" r="3.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 20c1.2-3.2 3.8-5 7-5s5.8 1.8 7 5" />
      </svg>
    ),
  },
];

const approach = [
  {
    number: "01",
    title: "Senior-led delivery",
    description: "Experienced people do the work — not hand-offs to juniors.",
  },
  {
    number: "02",
    title: "Independent advice",
    description: "No vendor commissions or hidden incentives — just what fits.",
  },
  {
    number: "03",
    title: "Practical & measurable",
    description: "Focused on outcomes you can see, not slideware.",
  },
  {
    number: "04",
    title: "Transparent",
    description: "Clear scope, clear pricing, and clear communication throughout.",
  },
];

const process = [
  {
    number: "Step 01",
    title: "Discovery",
    description:
      "We learn your goals, constraints, and where the friction really is.",
  },
  {
    number: "Step 02",
    title: "Plan",
    description:
      "A clear, scoped plan — deliverables, timeline, and a transparent price.",
  },
  {
    number: "Step 03",
    title: "Deliver",
    description:
      "We do the work alongside you and stay accountable to outcomes.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Desktop: existing navbar + FAQ. Mobile/tablet: StaggeredMenu hamburger. */}
      <Navbar />
      <StaggeredMenu
        className="lg:hidden"
        position="right"
        items={menuItems}
        socialItems={menuContactItems}
        displaySocials={true}
        displayItemNumbering={true}
        menuButtonColor="#fff"
        openMenuButtonColor="#111113"
        changeMenuColorOnOpen={true}
        colors={["#007cf7", "#ffffff"]}
        logoUrl="/solvrex-logo.svg"
        accentColor="#007cf7"
        isFixed={true}
      />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#090a0f] text-white">
          <div className="absolute inset-0">
            <FluxLines
              colors={["#ffffff", "#3b82f6", "#ffffff"]}
              glow={2}
              rimWidth={0.2}
              lineWidth={1}
              flowDirection="down"
              mouseInteraction
              clickSwirl
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090a0f]/55 via-[#090a0f]/35 to-[#090a0f]/85"
          />

          <div className="pointer-events-none relative z-10 mx-auto max-w-6xl px-6 pb-20 pt-32 sm:pb-28 sm:pt-40">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium uppercase tracking-[0.14em] text-zinc-200 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Business enablement · India
              </p>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
                Make good work <em className="not-italic text-blue-400">easier to run.</em>
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
                Technology, digital foundations, and hands-on business support —
                brought together by a senior, independent team focused on useful
                outcomes.
              </p>
              <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  Book a consultation
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                >
                  Explore our services
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Three pillars */}
        <section id="services" className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
              One team, three ways to move forward
            </p>
            <div className="mt-3 grid gap-6 lg:grid-cols-2 lg:items-end">
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Support for the work behind a stronger business.
              </h2>
              <p className="text-base leading-relaxed text-zinc-400 lg:justify-self-end lg:text-right">
                Explore the practical capabilities we bring together — from your
                technology foundations to the people building what comes next.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#101218] transition-colors hover:border-blue-500/50"
                >
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-blue-600/25 via-[#101218] to-[#090a0f]">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-40 [background-image:radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:18px_18px]"
                    />
                    <span className="absolute left-5 top-4 font-mono text-xs text-blue-400">
                      {pillar.number}
                    </span>
                    <span className="relative text-zinc-300 transition-all duration-300 group-hover:scale-110 group-hover:text-blue-400">
                      {pillar.icon}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="flex items-center justify-between text-xl font-semibold text-white">
                      {pillar.title}
                      <a
                        href={pillar.href}
                        aria-label={`Explore ${pillar.title}`}
                        className="text-blue-400 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M9 7h8v8" />
                        </svg>
                      </a>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {pillar.description}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                      {pillar.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <span aria-hidden="true" className="mt-[7px] h-1 w-1 flex-none rounded-full bg-blue-400" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={pillar.href}
                      className="mt-6 inline-flex text-sm font-medium text-zinc-100 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-blue-400"
                    >
                      Explore {pillar.title}
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Approach + process */}
        <section className="border-t border-white/10 bg-[#0c0e14] py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
              Why businesses work with Solvrex
            </p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Good work starts with the right kind of support.
            </h2>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {approach.map((item) => (
                <div key={item.number} className="border-t border-white/15 pt-5">
                  <span className="font-mono text-xs font-medium text-blue-400">
                    {item.number}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-16 grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                  How we work
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white">
                  A simple, accountable process.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  No black box, no hand-offs. You know what happens next and who
                  is responsible. Engagements are project-based or a monthly
                  retainer, scoped to what your business actually needs.
                </p>
              </div>
              <div className="grid gap-8 sm:grid-cols-3 lg:col-span-2">
                {process.map((step) => (
                  <div key={step.number}>
                    <span className="font-mono text-xs font-medium uppercase tracking-wider text-blue-400">
                      {step.number}
                    </span>
                    <h4 className="mt-2 text-lg font-semibold text-white">{step.title}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <Faq />

        {/* Contact — Stepper */}
        <section id="contact" className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 rounded-3xl border border-white/10 bg-[#101218] p-6 sm:p-12 lg:grid-cols-5">
              <div className="min-w-0 lg:col-span-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                  Contact
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  Let&apos;s build what your business needs.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  Book a free consultation. Tell us about your business or career
                  need in three quick steps, and we will reply with practical
                  next steps.
                </p>
                <dl className="mt-8 space-y-4 text-sm">
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Email us
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Typical response
                    </dt>
                    <dd className="mt-1 text-zinc-300">Within 1–2 business days</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Service area
                    </dt>
                    <dd className="mt-1 text-zinc-300">Remote-first across India</dd>
                  </div>
                </dl>
              </div>

              <div className="min-w-0 lg:col-span-3">
                <ContactForm contactEmail={CONTACT_EMAIL} />
                <p className="mt-4 text-xs leading-relaxed text-zinc-500">
                  Your details are used only to respond to your enquiry. They are
                  not sold or shared.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-[#07080c]">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-lg font-semibold tracking-tight text-white">Solvrex</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-400">
              Practical technology and business solutions for organisations built
              to last.
            </p>
          </div>
          <nav aria-label="Services">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Services
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a className="text-zinc-300 transition-colors hover:text-white" href={`${SITE}/services/business-enablement`}>Business Enablement</a></li>
              <li><a className="text-zinc-300 transition-colors hover:text-white" href={`${SITE}/services/technology-consulting`}>Technology Consulting</a></li>
              <li><a className="text-zinc-300 transition-colors hover:text-white" href={`${SITE}/services/career-services`}>Career Services</a></li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Company
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><a className="text-zinc-300 transition-colors hover:text-white" href={`${SITE}/about`}>About</a></li>
              <li><a className="text-zinc-300 transition-colors hover:text-white" href={`${SITE}/services`}>Services</a></li>
              <li><a className="text-zinc-300 transition-colors hover:text-white" href={`${SITE}/careers`}>Careers</a></li>
              <li><a className="text-zinc-300 transition-colors hover:text-white" href="#faq">FAQ</a></li>
              <li><a className="text-zinc-300 transition-colors hover:text-white" href="#contact">Contact</a></li>
              <li><a className="text-zinc-300 transition-colors hover:text-white" href={`${SITE}/blog`}>Blog</a></li>
            </ul>
          </nav>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Get in touch
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a className="text-zinc-300 transition-colors hover:text-white" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a className="text-zinc-300 transition-colors hover:text-white" href="#contact">
                  Send an inquiry →
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-zinc-500 sm:flex-row">
            <p>© 2026 Solvrex. All rights reserved.</p>
            <p>solvrex.in</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
