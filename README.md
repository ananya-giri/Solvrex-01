# Solvrex Website Revamp

Dark-theme homepage revamp for [Solvrex](https://www.solvrex.in), built with
Next.js (App Router), React and Tailwind CSS.

## What's on the homepage

- **Hero** — FluxLines animated background with the Solvrex headline
  "Make good work easier to run."
- **Navbar** — the existing Solvrex items (Services, Pricing, Resources,
  Careers, About, Contact) with their dropdowns, plus a new **FAQ** item.
  On mobile/tablet the hamburger menu is the React Bits **StaggeredMenu**
  (`app/components/StaggeredMenu.jsx`).
- **Three pillars** — IT Consulting, Business Enablement and Career Services
  cards, each linking to its service page on solvrex.in.
- **Approach & process** — senior-led delivery, independent advice, and the
  Discovery → Plan → Deliver process.
- **FAQ** — `app/components/Faq.tsx`, linked from the navbar (`#faq`).
- **Contact** — a 3-step enquiry form built on the React Bits **Stepper**
  (`app/components/Stepper.jsx`): Service → Details → Your details, with
  per-step validation. On completion it opens the visitor's email app with
  the enquiry pre-filled to official@solvrex.in. To collect enquiries
  server-side instead, wire `handleCompleted` in
  `app/components/ContactForm.tsx` to your email service or API route.

Existing pages (Services, Pricing, Resources, Careers, About) currently link
to the live solvrex.in site. When this revamp is deployed on the solvrex.in
domain, change the `SITE` constant in `app/page.tsx` and
`app/components/Navbar.tsx` to `""` so those links become relative paths.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result.

## Checks

```bash
npm run lint
npm run build
```
