"use client";

import { useState, type MouseEvent } from "react";
import Stepper, { Step } from "./Stepper";
import { useTheme } from "./ThemeProvider";

const CONTACT_EMAIL = "official@solvrex.in";

const serviceOptions = [
  "Technology Consulting",
  "Business Enablement",
  "Career Services",
  "Not sure yet",
];

export function ContactForm() {
  const { theme } = useTheme();
  const isLight = theme === "light";
  const [stepperKey, setStepperKey] = useState(0);
  const [step, setStep] = useState(1);
  const [service, setService] = useState(serviceOptions[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [completed, setCompleted] = useState(false);

  function handleReset() {
    setService(serviceOptions[0]);
    setName("");
    setEmail("");
    setMessage("");
    setError("");
    setCompleted(false);
    setStep(1);
    setStepperKey((k) => k + 1);
  }

  function validateStep(current: number) {
    if (current === 2) {
      if (!name.trim()) return "Please add your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        return "Please add a valid email address.";
      }
    }
    if (current === 3 && message.trim().length < 10) {
      return "Please add a few details about what you need (at least 10 characters).";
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
    const subject = encodeURIComponent(`Solvrex enquiry — ${service}`);
    const body = encodeURIComponent(
      [`Name: ${name}`, `Email: ${email}`, `Service: ${service}`, "", message].join("\n"),
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  }

  return (
    <div className="min-w-0 w-full">
    <Stepper
      key={stepperKey}
      step={completed ? 4 : step}
      onStepChange={(next: number) => {
        setStep(next);
        setError("");
      }}
      onFinalStepCompleted={handleCompleted}
      nextButtonProps={{ onClick: handleNextClick }}
      theme={theme}
      accentColor="#007cf7"
      width="100%"
      radius={20}
      frame={true}
      linear={true}
      backButtonText="Back"
      nextButtonText="Continue"
      completeButtonText="Send Inquiry"
      completedContent={
        <div className="py-6 text-center">
          <p className="text-lg font-semibold text-foreground">
            Thanks for reaching out{name.trim() ? `, ${name.trim()}` : ""}.
          </p>
          <p className="mt-2 text-sm text-muted">
            Your email app should open with your{" "}
            <span className="text-foreground">{service}</span> enquiry filled in
            — just press send and it will reach us at {CONTACT_EMAIL}.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 rounded-full border border-border-strong bg-surface-subtle px-5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-surface"
          >
            Send another message
          </button>
        </div>
      }
    >
      <Step title="Service">
        <div className="space-y-3 py-2">
          <p className="text-sm font-medium text-foreground">
            What can we help you with?
          </p>
          <div className="grid gap-2.5">
            {serviceOptions.map((option) => {
              const selected = service === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setService(option)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${
                    selected
                      ? "border-[#007cf7] bg-[#007cf7]/12 text-foreground"
                      : isLight
                        ? "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50"
                        : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/25 hover:bg-white/[0.06]"
                  }`}
                >
                  <span>{option}</span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full border ${
                      selected
                        ? "border-[#007cf7] bg-[#007cf7]"
                        : isLight
                          ? "border-zinc-400"
                          : "border-zinc-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </Step>

      <Step title="Details">
        <div className="grid gap-4 py-2 sm:grid-cols-2">
          <div>
            <label
              htmlFor="stepper-name"
              className="mb-1.5 block text-xs font-medium text-muted"
            >
              Name
            </label>
            <input
              id="stepper-name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#007cf7] ${
                isLight
                  ? "border-zinc-300 bg-white text-zinc-950 placeholder-zinc-400"
                  : "border-white/15 bg-black/30 text-white placeholder-zinc-500"
              }`}
            />
          </div>
          <div>
            <label
              htmlFor="stepper-email"
              className="mb-1.5 block text-xs font-medium text-muted"
            >
              Work Email
            </label>
            <input
              id="stepper-email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              className={`w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#007cf7] ${
                isLight
                  ? "border-zinc-300 bg-white text-zinc-950 placeholder-zinc-400"
                  : "border-white/15 bg-black/30 text-white placeholder-zinc-500"
              }`}
            />
          </div>
        </div>
      </Step>

      <Step title="Message">
        <div className="py-2">
          <label
            htmlFor="stepper-message"
            className="mb-1.5 block text-xs font-medium text-muted"
          >
            Project / Inquiry Details
          </label>
          <textarea
            id="stepper-message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="What are you building, fixing or trying to achieve?"
            className={`w-full resize-none rounded-lg border px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-[#007cf7] ${
              isLight
                ? "border-zinc-300 bg-white text-zinc-950 placeholder-zinc-400"
                : "border-white/15 bg-black/30 text-white placeholder-zinc-500"
            }`}
          />
        </div>
      </Step>
    </Stepper>
    {error && (
      <p role="alert" className="mt-3 text-sm text-red-500">
        {error}
      </p>
    )}
    </div>
  );
}
