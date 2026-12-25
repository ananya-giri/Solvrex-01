const SITE = "https://www.solvrex.in";

type NavItem = {
  label: string;
  href: string;
  dropdown?: { heading: string; href: string; items: string[] }[];
  links?: { label: string; href: string }[];
};

// Existing Solvrex navbar items, with FAQ added before Contact.
// Existing pages link to the live site until this revamp is deployed
// on the solvrex.in domain, where they can become relative paths.
const navItems: NavItem[] = [
  {
    label: "Services",
    href: `${SITE}/services`,
    dropdown: [
      {
        heading: "IT Consulting",
        href: `${SITE}/services/technology-consulting`,
        items: [
          "Technology Assessment",
          "Platform Evaluation",
          "Architecture Guidance",
          "Implementation Planning",
          "Automation Opportunities",
        ],
      },
      {
        heading: "Business Enablement",
        href: `${SITE}/services/business-enablement`,
        items: [
          "Website Development",
          "Google Business Profile Setup",
          "Business Process Improvement",
          "Operational Support",
          "Digital Enablement",
        ],
      },
      {
        heading: "Career Services",
        href: `${SITE}/services/career-services`,
        items: [
          "Resume Review",
          "LinkedIn Review",
          "Job Search Strategy",
          "Application Support",
          "Career Guidance",
        ],
      },
    ],
  },
  {
    label: "Pricing",
    href: `${SITE}/pricing`,
    links: [
      { label: "Business Enablement Pricing", href: `${SITE}/pricing` },
      { label: "Technology Consulting Pricing", href: `${SITE}/pricing` },
      { label: "Career Services Pricing", href: `${SITE}/pricing` },
    ],
  },
  {
    label: "Resources",
    href: `${SITE}/resources`,
    links: [
      {
        label: "Business Enablement Resources",
        href: `${SITE}/resources/business-enablement`,
      },
      {
        label: "Technology Consulting Resources",
        href: `${SITE}/resources/technology-consulting`,
      },
      {
        label: "Career Services Resources",
        href: `${SITE}/resources/career-services`,
      },
    ],
  },
  {
    label: "Careers",
    href: `${SITE}/careers`,
    links: [
      { label: "Open Positions", href: `${SITE}/careers/open-positions` },
      { label: "Apply Online", href: `${SITE}/careers/apply` },
      { label: "Careers at Solvrex", href: `${SITE}/careers` },
    ],
  },
  { label: "About", href: `${SITE}/about` },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

function Chevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      className="h-3.5 w-3.5 text-zinc-500 transition-transform duration-200 group-hover:rotate-180"
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 hidden border-b border-white/10 bg-[#090a0f]/85 backdrop-blur-md lg:block">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2.5" aria-label="Solvrex home">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.8}
              className="h-4.5 w-4.5 text-white"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 5l8 5 8-5M4 5v9l8 5 8-5V5M12 10v9"
              />
            </svg>
          </span>
          <span className="text-lg font-semibold tracking-tight text-white">
            Solvrex
          </span>
        </a>

        <nav aria-label="Main navigation" className="flex items-center gap-1">
          {navItems.map((item) => (
            <div key={item.label} className="group relative">
              <a
                href={item.href}
                className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-medium text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                {item.label}
                {(item.dropdown || item.links) && <Chevron />}
              </a>

              {item.dropdown && (
                <div className="invisible absolute left-1/2 top-full w-[42rem] -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="grid grid-cols-3 gap-6 rounded-2xl border border-white/10 bg-[#101218] p-6 shadow-2xl shadow-black/60">
                    {item.dropdown.map((column) => (
                      <div key={column.heading}>
                        <a
                          href={column.href}
                          className="text-sm font-semibold text-white transition-colors hover:text-blue-400"
                        >
                          {column.heading}
                        </a>
                        <ul className="mt-3 space-y-2">
                          {column.items.map((entry) => (
                            <li key={entry}>
                              <a
                                href={column.href}
                                className="text-[13px] leading-snug text-zinc-400 transition-colors hover:text-zinc-100"
                              >
                                {entry}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <p className="col-span-3 border-t border-white/10 pt-4 text-xs text-zinc-500">
                      All services are delivered independently — no vendor
                      affiliations.
                    </p>
                  </div>
                </div>
              )}

              {item.links && (
                <div className="invisible absolute left-0 top-full w-72 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="rounded-2xl border border-white/10 bg-[#101218] p-2 shadow-2xl shadow-black/60">
                    {item.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        className="block rounded-xl px-3.5 py-2.5 text-sm text-zinc-300 transition-colors hover:bg-white/5 hover:text-white"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
