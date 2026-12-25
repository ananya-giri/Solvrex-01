const faqs = [
  {
    question: "What does Solvrex do?",
    answer:
      "Solvrex brings together three kinds of support: IT consulting (websites, software, dashboards and automation), business enablement (sales, marketing and operations support), and career services for students and professionals. The idea is simple — technology, digital foundations and hands-on business support from one senior, independent team.",
  },
  {
    question: "How do we get started?",
    answer:
      "Book a free consultation or send an enquiry through the contact form below. We start with discovery — your goals, constraints and where the friction really is — then share a clear, scoped plan with deliverables, timeline and a transparent price before any work begins.",
  },
  {
    question: "Do you work project-based or on retainer?",
    answer:
      "Both. We take on one-off builds and projects, and we also provide ongoing support as a monthly retainer. The engagement is scoped to what your business actually needs — tell us your goals and we will tailor a quote.",
  },
  {
    question: "Who will actually work on our project?",
    answer:
      "Experienced people do the work — not hand-offs to juniors. You work with a senior-led team, and our advice is independent: no vendor commissions or hidden incentives, just what fits your situation.",
  },
  {
    question: "How is pricing decided?",
    answer:
      "Pricing follows scope. After discovery, you get a clear plan — what will be delivered, by when, and at what price — so there are no surprises later. We focus on practical, measurable outcomes, not slideware.",
  },
  {
    question: "What do career services include?",
    answer:
      "Career services help students and professionals move towards the right opportunity: a resume tailored to the role you want, LinkedIn and job-portal profiles set up so recruiters can find you, and support searching and applying for roles matched to your preferred role, location and salary — for internships, part-time and full-time roles.",
  },
  {
    question: "I am not sure which service I need. Can you help?",
    answer:
      "Yes — choose “Not sure yet” in the contact form and describe the problem in your own words. We will review your situation in the consultation and recommend practical next steps.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 border-t border-white/10 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-400">
              FAQ
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Questions, answered.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400">
              Something else on your mind?{" "}
              <a
                href="#contact"
                className="font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition-colors hover:text-white"
              >
                Ask us in the contact form
              </a>{" "}
              and we will take it from there.
            </p>
          </div>

          <div className="lg:col-span-2">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group border-b border-white/10 first:border-t"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-medium text-zinc-100 transition-colors hover:text-white [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-white/15 text-lg leading-none text-zinc-300 transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-sm leading-relaxed text-zinc-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
