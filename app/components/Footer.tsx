"use client";

import Link from "next/link";
import { CrowdCanvas } from "./ui/skiper39";
import { useTheme } from "./ThemeProvider";

const serviceLinks = [
  { label: "Business Enablement", href: "/services" },
  { label: "Technology Consulting", href: "/services" },
  { label: "Career Services", href: "/services" },
];

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Resources", href: "/resources" },
  { label: "Blogs", href: "/blogs" },
  { label: "Careers", href: "/careers" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const { theme } = useTheme();
  const isLight = theme === "light";

  return (
    <footer
      data-header-dark
      className={`relative overflow-hidden border-t border-border transition-colors duration-300 ${
        isLight ? "bg-white text-zinc-950" : "bg-black text-white"
      }`}
    >
      {/* Footer links (clear space, zero overlap with crowd) */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-8 pt-12 sm:px-6 sm:pb-10 sm:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-5">
            <Link
              href="/"
              className={`text-base font-semibold tracking-tight ${
                isLight ? "text-zinc-950" : "text-white"
              }`}
            >
              Solvrex
            </Link>
            <p className="mt-3 max-w-[260px] text-sm leading-relaxed text-muted sm:mt-4">
              Practical technology and business solutions for organizations built to last.
            </p>
          </div>

          {/* Services column */}
          <div className="col-span-1 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Services
            </h3>
            <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-sm transition-colors ${
                      isLight
                        ? "text-zinc-700 hover:text-zinc-950"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company column */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Company
            </h3>
            <ul className="mt-3 space-y-2 sm:mt-4 sm:space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className={`text-sm transition-colors ${
                      isLight
                        ? "text-zinc-700 hover:text-zinc-950"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Get in touch column */}
          <div className="col-span-2 lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
              Get in touch
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <p>
                <a
                  href="mailto:official@solvrex.in"
                  className={`transition-colors ${
                    isLight
                      ? "text-zinc-700 hover:text-zinc-950"
                      : "text-zinc-300 hover:text-white"
                  }`}
                >
                  official@solvrex.in
                </a>
              </p>
              <p>
                <Link
                  href="/contact"
                  className={`inline-flex items-center gap-1 font-medium transition-colors ${
                    isLight
                      ? "text-zinc-950 hover:text-zinc-600"
                      : "text-white hover:text-zinc-300"
                  }`}
                >
                  Send an inquiry <span aria-hidden="true">→</span>
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Dedicated Canvas Crowd band: original dark art in light mode, monochrome inverted in dark mode */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative h-[150px] w-full overflow-hidden sm:h-[185px]"
      >
        <div className="absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent_0%,black_32%,black_100%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,black_32%,black_100%)]">
          <CrowdCanvas
            src="https://cdn.21st.dev/assets/localized/abdb8990a7bef8c2f5af3e45f0a3c969c4b0603fba8be92e81347de4ea4e1ed7.png"
            rows={15}
            cols={7}
            className={`h-full w-full transition-[opacity,filter] duration-300 ${
              isLight
                ? "opacity-40 [filter:grayscale(1)_contrast(1.05)]"
                : "opacity-35 [filter:invert(1)_grayscale(1)_brightness(0.85)_contrast(1.1)]"
            }`}
          />
        </div>
        <div
          className={`absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t to-transparent ${
            isLight ? "from-white" : "from-black"
          }`}
        />
      </div>

      {/* Bottom copyright bar */}
      <div
        className={`relative z-10 border-t border-border ${
          isLight ? "bg-white" : "bg-black"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-2 px-5 py-5 text-xs text-muted sm:flex-row sm:items-center sm:px-6">
          <p>&copy; 2026 Solvrex. All rights reserved.</p>
          <p>solvrex.in</p>
        </div>
      </div>
    </footer>
  );
}
