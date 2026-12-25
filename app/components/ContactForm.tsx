"use client";

import { useState, type FormEvent } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-zinc-900/70 p-8 text-center">
        <p className="text-lg font-semibold text-white">Thanks for reaching out.</p>
        <p className="mt-2 text-sm text-zinc-400">
          This is a placeholder confirmation. Wire this form to your email service or API when ready.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-full border border-zinc-700 px-5 py-2 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-800"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            placeholder="Alex Rivera"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-accent"
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-medium text-zinc-300"
          >
            Work Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="alex@company.com"
            className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-accent"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="service"
          className="mb-1.5 block text-xs font-medium text-zinc-300"
        >
          What do you need help with?
        </label>
        <select
          id="service"
          name="service"
          defaultValue="Web Design & Development"
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm text-white outline-none transition-colors focus:border-accent"
        >
          <option>Web Design &amp; Development</option>
          <option>Brand Identity &amp; Strategy</option>
          <option>Product Design &amp; Engineering</option>
          <option>Growth &amp; Optimization</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-medium text-zinc-300"
        >
          Project Details
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          placeholder="Tell us about your timeline, goals, and what you're building."
          className="w-full resize-none rounded-lg border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-accent"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-zinc-200 sm:w-auto"
      >
        Send Inquiry
      </button>
    </form>
  );
}
