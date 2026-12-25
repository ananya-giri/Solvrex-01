import StaggeredMenu from "./components/StaggeredMenu";
import { ContactForm } from "./components/ContactForm";
import FluxLines from "./components/FluxLines";

const menuItems = [
  { label: "Home", ariaLabel: "Go to home", link: "#" },
  { label: "Services", ariaLabel: "View our services", link: "#services" },
  { label: "Work", ariaLabel: "View selected work", link: "#work" },
  { label: "Process", ariaLabel: "See our process", link: "#process" },
  { label: "About", ariaLabel: "Learn about Solvrex", link: "#about" },
  { label: "Contact", ariaLabel: "Start a project", link: "#contact" },
];

const socialItems = [
  { label: "Twitter", link: "https://twitter.com" },
  { label: "GitHub", link: "https://github.com" },
  { label: "LinkedIn", link: "https://linkedin.com" },
];

const stats = [
  { value: "50+", label: "Projects launched" },
  { value: "98%", label: "Client retention" },
  { value: "4–8 wk", label: "Typical turnaround" },
  { value: "< 24h", label: "Response time" },
];

const services = [
  {
    title: "Brand Strategy",
    description:
      "Clear positioning, visual identity, and messaging systems that make your business immediately recognizable.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l2.6 5.26L20.4 9.1l-4.2 4.1.99 5.8L12 16.25 6.81 19l.99-5.8-4.2-4.1 5.8-.84L12 3z"
        />
      </svg>
    ),
  },
  {
    title: "Web Design & Dev",
    description:
      "Fast, responsive marketing sites and landing pages engineered for clarity, accessibility, and conversion.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        className="h-5 w-5"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path strokeLinecap="round" d="M3 9h18M8 14h4M8 17h8" />
      </svg>
    ),
  },
  {
    title: "Product Engineering",
    description:
      "Full-stack web applications, dashboards, and design systems built to scale cleanly with your team.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 9l-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12"
        />
      </svg>
    ),
  },
  {
    title: "Growth & Optimization",
    description:
      "Technical SEO, analytics setup, and continuous iteration focused on turning traffic into qualified leads.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        className="h-5 w-5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 18l5-5 4 4 7-8M14 9h6v6"
        />
      </svg>
    ),
  },
];

const projects = [
  {
    title: "Northstar Logistics",
    category: "Web Platform & Rebrand",
    summary:
      "Redesigned the marketing site and quote request flow for a regional freight operator.",
    metric: "+42% inbound leads",
    accent: "from-blue-600/15 via-indigo-500/10 to-zinc-100",
  },
  {
    title: "Verve Health",
    category: "Product Design",
    summary:
      "Created a patient onboarding portal and component library designed for speed and clarity.",
    metric: "2.3× faster onboarding",
    accent: "from-emerald-600/15 via-teal-500/10 to-zinc-100",
  },
  {
    title: "Kestrel Cloud",
    category: "Landing Page & SEO",
    summary:
      "Built a high-converting launch site and documentation hub ahead of their Series A announcement.",
    metric: "99 Lighthouse score",
    accent: "from-zinc-800/15 via-zinc-500/10 to-zinc-100",
  },
];

const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "We align on goals, audience, scope, and success metrics so everyone starts on the same page.",
  },
  {
    number: "02",
    title: "Design",
    description:
      "We map out wireframes, visual direction, and interactive prototypes for quick feedback.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We develop clean, performant, accessible code with regular previews along the way.",
  },
  {
    number: "04",
    title: "Launch",
    description:
      "We handle QA, deployment, handoff documentation, and post-launch support.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <StaggeredMenu
        position="right"
        items={menuItems}
        socialItems={socialItems}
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
              <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-medium text-zinc-200 backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                Accepting new projects for Q1
              </p>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-6xl">
                We design and build digital experiences that move businesses forward.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
                Solvrex is a digital agency partnering with startups and growing teams to craft clear brands, high-converting websites, and dependable web products.
              </p>
              <div className="pointer-events-auto mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  className="rounded-full bg-white px-6 py-3 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-200"
                >
                  Start a Project
                </a>
                <a
                  href="#work"
                  className="rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-white/10"
                >
                  View Selected Work
                </a>
              </div>
            </div>

            <div className="mt-16 grid grid-cols-2 gap-6 border-t border-white/15 pt-10 sm:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="border-t border-border bg-surface py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Services
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Everything you need to go from idea to launch.
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {services.map((service) => (
                <article
                  key={service.title}
                  className="rounded-2xl border border-border bg-white p-6 transition-colors hover:border-zinc-300"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-surface text-foreground">
                    {service.icon}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Work */}
        <section id="work" className="border-t border-border py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                  Selected Work
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  Recent projects &amp; outcomes.
                </h2>
              </div>
              <a
                href="#contact"
                className="text-sm font-medium text-foreground underline underline-offset-4 transition-colors hover:text-accent"
              >
                Request full portfolio
              </a>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {projects.map((project) => (
                <article key={project.title} className="group flex flex-col">
                  <div
                    className={`flex aspect-[4/3] items-end rounded-2xl border border-border bg-gradient-to-br ${project.accent} p-6`}
                  >
                    <span className="rounded-full border border-white/80 bg-white/85 px-3 py-1 text-xs font-medium text-foreground backdrop-blur-sm">
                      {project.metric}
                    </span>
                  </div>
                  <p className="mt-4 text-xs font-medium uppercase tracking-wider text-muted">
                    {project.category}
                  </p>
                  <h3 className="mt-1 text-xl font-semibold text-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-t border-border bg-surface py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                Process
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                A simple, transparent way of working.
              </h2>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.number} className="border-t border-zinc-300 pt-5">
                  <span className="font-mono text-xs font-medium text-accent">
                    {step.number}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About & Testimonial */}
        <section id="about" className="border-t border-border py-20 sm:py-24">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                About Solvrex
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Senior talent, zero unnecessary layers.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-muted">
                You work directly with the designers and engineers building your project. That means faster decisions, cleaner execution, and a final product that matches the vision.
              </p>
            </div>

            <blockquote className="rounded-2xl border border-border bg-surface p-8">
              <p className="text-lg leading-relaxed text-foreground">
                &ldquo;Solvrex turned a rough brief into a sharp, fast website in five weeks. Communication was clear from day one and conversions jumped right after launch.&rdquo;
              </p>
              <footer className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-foreground text-xs font-semibold text-white">
                  JD
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">Jordan Davis</p>
                  <p className="text-xs text-muted">Founder, Northstar Logistics</p>
                </div>
              </footer>
            </blockquote>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-6xl px-6 pb-20 sm:pb-24">
          <div className="grid gap-12 rounded-3xl bg-foreground p-8 text-white sm:p-12 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                Let&apos;s talk about your next project.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                Share a few details about what you&apos;re building and we&apos;ll reply within one business day.
              </p>
              <div className="mt-8 space-y-2 text-sm text-zinc-300">
                <p>
                  <span className="text-zinc-500">Email:</span>{" "}
                  <a
                    href="mailto:hello@solvrex.agency"
                    className="underline decoration-zinc-600 underline-offset-4 hover:text-white"
                  >
                    hello@solvrex.agency
                  </a>
                </p>
                <p>
                  <span className="text-zinc-500">Location:</span> Remote worldwide
                </p>
              </div>
            </div>

            <div className="lg:col-span-3">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted sm:flex-row">
          <p>&copy; 2026 Solvrex. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#services" className="transition-colors hover:text-foreground">
              Services
            </a>
            <a href="#work" className="transition-colors hover:text-foreground">
              Work
            </a>
            <a href="#process" className="transition-colors hover:text-foreground">
              Process
            </a>
            <a href="#contact" className="transition-colors hover:text-foreground">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
