"use client";

import { useState, type MouseEvent } from "react";
import Stepper, { Step } from "./Stepper";

const serviceOptions = [
  {
    value: "IT Consulting",
    description: "Websites, software, dashboards and automation.",
  },
  {
    value: "Business Enablement",
    description: "Sales, marketing and operations support.",
  },
  {
    value: "Career Services",
    description: "Resume, profiles and job-search support.",
  },
  {
    value: "Not sure yet",
    description: "Tell us the problem — we will recommend a path.",
  },
];

const timelineOptions = [
  "As soon as possible",
  "In the next 1–3 months",
  "Just exploring for now",
];

const inputClassName =
  "w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-accent";

const labelClassName = "mb-1.5 block text-xs font-medium text-zinc-300";

export function ContactForm({ contactEmail }: { contactEmail?: string }) {
  const [step, setStep] = useState(1);
  const [service, setService] = useState("");
  const [timeline, setTimeline] = useState(timelineOptions[0]);
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);

  function validateStep(current: number) {
    if (current === 1 && !service) {
      return "Please choose what you need help with.";
    }
    if (current === 2 && message.trim().length < 10) {
      return "Please add a few details about what you need (at least 10 characters).";
    }
    if (current === 3) {
      if (!name.trim()) return "Please add your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return "Please add a valid email address.";
      }
    }
    return "";
  }

  function handleNextClick(event: MouseEvent<HTMLButtonElement>) {
    const problem = validateStep(step);
    if (problem) {
      event.preventDefault();
      setError(problem);
      return;
    }
    setError("");
  }

  function handleCompleted() {
    setCompleted(true);
    if (contactEmail) {
      const subject = encodeURIComponent(`Solvrex enquiry — ${service}`);
      const body = encodeURIComponent(
        [
          `Name: ${name}`,
          `Email: ${email}`,
          company.trim() ? `Company: ${company}` : null,
          `Service: ${service}`,
          `Timeline: ${timeline}`,
          "",
          message,
        ]
          .filter(Boolean)
          .join("\n"),
      );
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    }
  }

  function reset() {
    setStep(1);
    setService("");
    setTimeline(timelineOptions[0]);
    setMessage("");
    setName("");
    setEmail("");
    setCompany("");
    setError("");
    setCompleted(false);
  }

  return (
    <div className="min-w-0 w-full">
      <Stepper
        step={completed ? 4 : step}
        onStepChange={(next: number) => {
          setStep(next);
          setError("");
        }}
        onFinalStepCompleted={handleCompleted}
        linear
        theme="dark"
        accentColor="#007cf7"
        width="100%"
        backButtonText="Back"
        nextButtonText="Continue"
        completeButtonText="Send enquiry"
        nextButtonProps={{ onClick: handleNextClick }}
        completedContent={
          <div className="px-2 py-8 text-center">
            <p className="text-lg font-semibold text-white">
              Thanks, {name.trim().split(" ")[0] || "there"} — your enquiry is ready.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
              {contactEmail
                ? `Your email app should open with the details filled in — just press send and it will reach us at ${contactEmail}.`
                : "This form is not connected to an email service yet, so nothing has been sent. Please reach out using the contact details on this page."}
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 rounded-full border border-zinc-700 px-5 py-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
            >
              Send another enquiry
            </button>
          </div>
        }
      >
        <Step title="Service">
          <fieldset>
            <legend className="text-base font-semibold text-white">
              What do you need help with?
            </legend>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {serviceOptions.map((option) => {
                const selected = service === option.value;
                return (
                  <label
                    key={option.value}
                    className={`cursor-pointer rounded-xl border p-4 transition-colors ${
                      selected
                        ? "border-accent bg-blue-500/10"
                        : "border-zinc-700 bg-zinc-900 hover:border-zinc-500"
                    }`}
                  >
                    <input
                      type="radio"
                      name="service"
                      value={option.value}
                      checked={selected}
                      onChange={() => {
                        setService(option.value);
                        setError("");
                      }}
                      className="sr-only"
                    />
                    <span className="block text-sm font-semibold text-white">
                      {option.value}
                    </span>
                    <span className="mt-1 block text-xs leading-relaxed text-zinc-400">
                      {option.description}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        </Step>

        <Step title="Details">
          <p className="text-base font-semibold text-white">Tell us about it</p>
          <div className="mt-4 space-y-4">
            <div>
              <label htmlFor="message" className={labelClassName}>
                Project details
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="What are you building, fixing or trying to achieve?"
                className={`${inputClassName} resize-none`}
              />
            </div>
            <div>
              <label htmlFor="timeline" className={labelClassName}>
                When do you want to start?
              </label>
              <select
                id="timeline"
                name="timeline"
                value={timeline}
                onChange={(event) => setTimeline(event.target.value)}
                className={inputClassName}
              >
                {timelineOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </div>
          </div>
        </Step>

        <Step title="Your details">
          <p className="text-base font-semibold text-white">
            Where should we reply?
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className={labelClassName}>
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Your name"
                className={inputClassName}
              />
            </div>
            <div>
              <label htmlFor="email" className={labelClassName}>
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@company.com"
                className={inputClassName}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="company" className={labelClassName}>
                Company <span className="text-zinc-500">(optional)</span>
              </label>
              <input
                id="company"
                name="company"
                type="text"
                autoComplete="organization"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                placeholder="Company or organisation"
                className={inputClassName}
              />
            </div>
          </div>
          {service && (
            <p className="mt-4 rounded-lg border border-zinc-800 bg-zinc-900/70 px-3.5 py-2.5 text-xs text-zinc-400">
              Enquiry:{" "}
              <span className="font-medium text-zinc-200">{service}</span>
              {" · "}
              {timeline}
            </p>
          )}
        </Step>
      </Stepper>

      {error && (
        <p role="alert" className="mt-3 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
