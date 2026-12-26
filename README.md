# Solvrex Website

Website for [Solvrex](https://www.solvrex.in) — IT consulting, business
enablement and career services — built with Next.js (App Router), React and
Tailwind CSS.

## Structure

- **Pages** — Home, Services, Pricing, Resources, Careers, About, FAQ,
  Blogs, Process and Contact (`app/<page>/page.tsx`). Shared content
  (navigation, capabilities, FAQs, pricing) lives in `app/lib/site.ts`.
- **Header** — React Bits **StaggeredMenu** hamburger with inline desktop
  navigation and a light/dark theme toggle (`app/components/StaggeredMenu.jsx`,
  wired in `app/layout.tsx`). Menu items: Home, Services, Pricing, Resources,
  Careers, About, FAQ, Contact.
- **Homepage** — FluxLines hero, three capability cards (Technology
  Consulting, Business Enablement, Career Services), How We Work, and an FAQ
  preview linking to `/faq`.
- **Contact** — a 3-step enquiry form built on the React Bits **Stepper**
  (`app/components/Stepper.jsx`): Service → Details → Message, with per-step
  validation. On completion it opens the visitor's email app with the enquiry
  pre-filled to official@solvrex.in. To collect enquiries server-side instead,
  wire `handleCompleted` in `app/components/ContactForm.tsx` to your email
  service or API route.
- **Theme** — dark by default with a light mode (`app/components/ThemeProvider.tsx`,
  tokens in `app/globals.css`).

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
