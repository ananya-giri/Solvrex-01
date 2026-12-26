import { ContactForm } from "./ContactForm";

export function ContactSection({
  className = "py-14 sm:py-16 lg:py-14",
}: {
  className?: string;
}) {
  return (
    <section
      id="contact"
      data-header-dark
      className={`border-t border-border bg-background ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid min-w-0 gap-6 overflow-hidden rounded-2xl border border-border bg-surface p-5 text-foreground sm:gap-8 sm:rounded-3xl sm:p-10 lg:grid-cols-5 lg:items-center lg:gap-10 lg:p-11">
          <div className="min-w-0 lg:col-span-2">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent-text">
              Contact
            </p>
            <h2 className="mt-2.5 text-2xl font-semibold tracking-tight sm:mt-3 sm:text-4xl">
              Let&apos;s talk about your next project.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-4">
              Share a few details about what you need help with and we&apos;ll get back to you.
            </p>
            <div className="mt-5 space-y-1.5 text-sm text-foreground sm:mt-8 sm:space-y-2">
              <p>
                <span className="text-muted">Email:</span>{" "}
                <a
                  href="mailto:official@solvrex.in"
                  className="transition-colors hover:text-accent-text"
                >
                  official@solvrex.in
                </a>
              </p>
              <p>
                <span className="text-muted">Location:</span> [Your location]
              </p>
            </div>
          </div>

          <div className="min-w-0 w-full lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
