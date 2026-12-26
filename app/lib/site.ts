 export const menuItems = [
  {
    label: "Home",
    ariaLabel: "Go to home",
    link: "/",
    description: "Overview of our services, process and FAQs",
  },
  {
    label: "Services",
    ariaLabel: "View our services",
    link: "/services",
    description: "Technology Consulting, Business Enablement & Career Services",
  },
  {
    label: "Pricing",
    ariaLabel: "View pricing plans",
    link: "/pricing",
    description: "Flexible options based on your goals and scope",
  },
  {
    label: "Resources",
    ariaLabel: "Browse resources",
    link: "/resources",
    description: "Practical guides and helpful articles",
  },
  {
    label: "Careers",
    ariaLabel: "View open roles",
    link: "/careers",
    description: "Explore opportunities to work with us",
  },
  {
    label: "About",
    ariaLabel: "Learn about Solvrex",
    link: "/about",
    description: "Who we are and how we approach our work",
  },
  {
    label: "FAQ",
    ariaLabel: "Read frequently asked questions",
    link: "/faq",
    description: "Clear answers to common questions",
  },
  {
    label: "Contact",
    ariaLabel: "Start a project",
    link: "/contact",
    description: "Reach out to discuss your needs",
  },
];

export const socialItems = [
  { label: "Twitter", link: "#" },
  { label: "Instagram", link: "#" },
  { label: "LinkedIn", link: "#" },
  { label: "Facebook", link: "#" },
];

export interface NavPreviewItem {
  title: string;
  description: string;
  href: string;
  meta?: string;
}

export interface NavPreviewConfig {
  heading: string;
  subtext: string;
  items: NavPreviewItem[];
  highlightLabel: string;
  highlightTitle: string;
  ctaLabel: string;
  ctaHref: string;
}

export const navPreviews: Record<string, NavPreviewConfig> = {
  "/services": {
    heading: "Services",
    subtext: "Practical support across technology, business and career goals.",
    items: [
      {
        title: "Technology Consulting",
        description:
          "Technology and architecture assessment, vendor-neutral evaluation, cloud strategy and migration advice.",
        href: "/services/technology-consulting",
      },
      {
        title: "Business Enablement",
        description:
          "Website development, online presence setup, process improvement and operational support.",
        href: "/services/business-enablement",
      },
      {
        title: "Career Services",
        description:
          "Resume and LinkedIn reviews, job search strategy, application support and career guidance.",
        href: "/services/career-services",
      },
    ],
    highlightLabel: "Vendor-Neutral",
    highlightTitle: "Clear advice based on your needs — with no vendor affiliations",
    ctaLabel: "Explore all services",
    ctaHref: "/services",
  },
  "/pricing": {
    heading: "Pricing",
    subtext: "Scoped clearly around what you need, with transparent terms.",
    items: [
      {
        title: "Silver",
        meta: "From $249",
        description:
          "Managed applications and a tailored resume to get moving.",
        href: "/pricing",
      },
      {
        title: "Gold",
        meta: "From $349",
        description:
          "Higher volume, plus profile and interview prep.",
        href: "/pricing",
      },
      {
        title: "Platinum",
        meta: "From $449",
        description:
          "Our most hands-on tier, with coaching and priority support.",
        href: "/pricing",
      },
    ],
    highlightLabel: "Custom Scope",
    highlightTitle: "Every engagement is scoped clearly before work begins",
    ctaLabel: "View pricing",
    ctaHref: "/pricing",
  },
 
 "/resources": {
    heading: "Resources",
    subtext: "Guides and practical reading across technology, business and careers.",
    items: [
      {
        title: "Blogs",
        description:
          "Notes, insights and updates across technology, business and career growth.",
        href: "/blogs",
        meta: "NEW",
      },
      {
        title: "Resume tailoring framework",
        description:
          "A practical framework for adapting your resume to specific job descriptions without rewriting it from scratch every time.",
        href: "/resources#resume-tailoring",
        meta: "6 MIN READ",
      },
      {
        title: "Recruiter-ready LinkedIn profile",
        description:
          "Learn how recruiters discover candidates and how to improve profile visibility, credibility, and response rates.",
        href: "/resources#linkedin-visibility",
        meta: "6 MIN READ",
      },
    ],
    highlightLabel: "Latest",
    highlightTitle: "Resume tailoring framework",
    ctaLabel: "Browse all resources",
    ctaHref: "/resources",
  },
  "/careers": {
    heading: "Careers",
    subtext: "Opportunities to collaborate with a practical, independent team.",
    items: [
      {
        title: "[Role 1]",
        meta: "[Location]",
        description: "[Add short role description]",
        href: "/careers",
      },
      {
        title: "[Role 2]",
        meta: "[Location]",
        description: "[Add short role description]",
        href: "/careers",
      },
    ],
    highlightLabel: "Hiring",
    highlightTitle: "Reach out anytime via our contact page to introduce yourself",
    ctaLabel: "View open roles",
    ctaHref: "/careers",
  },
  "/about": {
    heading: "About Solvrex",
    subtext: "Practical technology and business support focused on useful outcomes.",
    items: [
      {
        title: "[Value 1]",
        description: "[Add value description]",
        href: "/about",
      },
      {
        title: "[Value 2]",
        description: "[Add value description]",
        href: "/about",
      },
      {
        title: "[Value 3]",
        description: "[Add value description]",
        href: "/about",
      },
    ],
    highlightLabel: "Note",
    highlightTitle: "No black box, no hand-offs — clear accountability throughout",
    ctaLabel: "Learn about Solvrex",
    ctaHref: "/about",
  },
  "/faq": {
    heading: "FAQ",
    subtext: "Straightforward answers to questions we often help answer.",
    items: [
      {
        title: "Choosing technology",
        description: "How we evaluate platforms without vendor affiliations.",
        href: "/faq",
      },
      {
        title: "Online visibility",
        description: "Website, Google Business Profile and social profile setup.",
        href: "/faq",
      },
      {
        title: "Workflow & migrations",
        description: "Reducing manual steps and planning lower-risk transitions.",
        href: "/faq",
      },
    ],
    highlightLabel: "Need Help?",
    highlightTitle: "Have a different question? Send us an inquiry anytime",
    ctaLabel: "Read all FAQs",
    ctaHref: "/faq",
  },
};

export const capabilities = [
  {
    title: "Technology Consulting",
    description:
      "Choose, set up and improve the technology your business relies on, with clear advice on what you actually need.",
    bullets: [
      "Technology and architecture assessment",
      "Vendor-neutral platform evaluation",
      "Cloud and infrastructure strategy",
      "Technical roadmap and planning",
      "Implementation and migration advice",
    ],
    href: "/services/technology-consulting",
  },
  {
    title: "Business Enablement",
    description:
      "Build your online presence, organise sales and marketing, and simplify daily operations so your business can grow.",
    bullets: [
      "Website development and maintenance",
      "Google Business Profile and social profile setup",
      "Business process improvement",
      "Operational support and workflow optimisation",
      "Digital enablement for local businesses",
    ],
    href: "/services/business-enablement",
  },
  {
    title: "Career Services",
    description:
      "Get practical guidance to present your skills, prepare for opportunities and take your next career step.",
    bullets: [
      "Resume review and optimisation",
      "LinkedIn profile review",
      "Job search strategy",
      "Application support",
      "Career guidance and direction",
    ],
    href: "/services/career-services",
  },
];

export const services = [
  {
    title: "Technology Consulting",
    description:
      "Choose, set up and improve the technology your business relies on, with clear advice on what you actually need.",
    deliverables: [
      "Technology and architecture assessment",
      "Vendor-neutral platform evaluation",
      "Cloud and infrastructure strategy",
      "Technical roadmap and planning",
      "Implementation and migration advice",
    ],
  },
  {
    title: "Business Enablement",
    description:
      "Build your online presence, organise sales and marketing, and simplify daily operations so your business can grow.",
    deliverables: [
      "Website development and maintenance",
      "Google Business Profile and social profile setup",
      "Business process improvement",
      "Operational support and workflow optimisation",
      "Digital enablement for local businesses",
    ],
  },
  {
    title: "Career Services",
    description:
      "Get practical guidance to present your skills, prepare for opportunities and take your next career step.",
    deliverables: [
      "Resume review and optimisation",
      "LinkedIn profile review",
      "Job search strategy",
      "Application support",
      "Career guidance and direction",
    ],
  },
];

export const pricingPlans = [
  {
    name: "[Plan 1]",
    price: "[Price]",
    period: "[Billing / Scope]",
    description: "[Add short description for plan 1.]",
    features: ["[Feature 1]", "[Feature 2]", "[Feature 3]", "[Feature 4]"],
    featured: false,
  },
  {
    name: "[Plan 2]",
    price: "[Price]",
    period: "[Billing / Scope]",
    description: "[Add short description for plan 2.]",
    features: ["[Feature 1]", "[Feature 2]", "[Feature 3]", "[Feature 4]"],
    featured: true,
  },
  {
    name: "[Plan 3]",
    price: "[Price]",
    period: "[Billing / Scope]",
    description: "[Add short description for plan 3.]",
    features: ["[Feature 1]", "[Feature 2]", "[Feature 3]", "[Feature 4]"],
    featured: false,
  },
];

export const resources = [
  {
    slug: "resume-tailoring",
    category: "RESUME",
    title: "Resume tailoring framework",
    description:
      "A practical framework for adapting your resume to specific job descriptions without rewriting it from scratch every time.",
    meta: "6 MIN READ",
  },
  {
    slug: "linkedin-visibility",
    category: "LINKEDIN",
    title: "Recruiter-ready LinkedIn profile",
    description:
      "Learn how recruiters discover candidates and how to improve profile visibility, credibility, and response rates.",
    meta: "6 MIN READ",
  },
  {
    slug: "networking-referrals",
    category: "NETWORKING",
    title: "Networking & referral outreach",
    description:
      "Practical approaches for networking and requesting referrals professionally.",
    meta: "5 MIN READ",
  },
  {
    slug: "structured-job-search",
    category: "JOB SEARCH",
    title: "Running your search like a system",
    description:
      "Treat your job search like a structured project instead of a random activity.",
    meta: "6 MIN READ",
  },
  {
    slug: "interview-checklist",
    category: "INTERVIEWS",
    title: "End-to-end interview checklist",
    description:
      "A structured checklist covering preparation before, during, and after interviews.",
    meta: "7 MIN READ",
  },
  {
    slug: "offer-negotiation",
    category: "OFFERS",
    title: "Evaluating & negotiating offers",
    description:
      "A calm checklist for comparing compensation packages, start timelines, and counter-offers without burning bridges.",
    meta: "5 MIN READ",
  },
];

export const openRoles = [
  {
    title: "[Role Title 1]",
    department: "[Department]",
    type: "[Full-time / Contract]",
    location: "[Location]",
    description: "[Add short description for role 1.]",
  },
  {
    title: "[Role Title 2]",
    department: "[Department]",
    type: "[Full-time / Contract]",
    location: "[Location]",
    description: "[Add short description for role 2.]",
  },
  {
    title: "[Role Title 3]",
    department: "[Department]",
    type: "[Full-time / Contract]",
    location: "[Location]",
    description: "[Add short description for role 3.]",
  },
];

export const faqs = [
  {
    question: "How can we choose the right technology without being tied to a vendor?",
    answer:
      "We compare platforms against your needs, costs and risk of lock-in. We have no vendor affiliations.",
  },
  {
    question: "Our business is hard to find online. Can you help?",
    answer:
      "Yes. We can build or maintain your website and set up your Google Business Profile and social profiles.",
  },
  {
    question: "Daily work involves too many manual steps. Where do we start?",
    answer:
      "We review how enquiries and tasks move through your business, then suggest practical improvements to the workflow.",
  },
  {
    question: "We are planning a system migration. How can we reduce the risk?",
    answer:
      "We help you plan the stages, identify risks early and prepare cutover steps to limit disruption.",
  },
  {
    question: "I am changing careers or struggling with applications. What support do you offer?",
    answer:
      "We review your resume and LinkedIn profile, plan your job search and support your applications.",
  },
];

export const steps = [
  {
    number: "01",
    title: "[Step 1]",
    duration: "[Timeline]",
    description: "[Add description for step 1.]",
    points: ["[Point 1]", "[Point 2]", "[Point 3]"],
  },
  {
    number: "02",
    title: "[Step 2]",
    duration: "[Timeline]",
    description: "[Add description for step 2.]",
    points: ["[Point 1]", "[Point 2]", "[Point 3]"],
  },
  {
    number: "03",
    title: "[Step 3]",
    duration: "[Timeline]",
    description: "[Add description for step 3.]",
    points: ["[Point 1]", "[Point 2]", "[Point 3]"],
  },
  {
    number: "04",
    title: "[Step 4]",
    duration: "[Timeline]",
    description: "[Add description for step 4.]",
    points: ["[Point 1]", "[Point 2]", "[Point 3]"],
  },
];

export const values = [
  {
    title: "[Value 1]",
    description: "[Add description for value 1.]",
  },
  {
    title: "[Value 2]",
    description: "[Add description for value 2.]",
  },
  {
    title: "[Value 3]",
    description: "[Add description for value 3.]",
  },
];

export const blogPosts = [
  {
    slug: "post-1",
    category: "[Category]",
    date: "[Date]",
    readTime: "[X min read]",
    title: "[Blog Post Title 1]",
    excerpt: "[Add a short summary of this post.]",
  },
  {
    slug: "post-2",
    category: "[Category]",
    date: "[Date]",
    readTime: "[X min read]",
    title: "[Blog Post Title 2]",
    excerpt: "[Add a short summary of this post.]",
  },
  {
    slug: "post-3",
    category: "[Category]",
    date: "[Date]",
    readTime: "[X min read]",
    title: "[Blog Post Title 3]",
    excerpt: "[Add a short summary of this post.]",
  },
];