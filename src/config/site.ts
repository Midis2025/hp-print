export const siteConfig = {
  brandName: "Printform",
  tagline: "Precision printing hardware for home studios and modern offices.",
  demoNotice:
    "Demonstration Storefront — Fictional models, dummy pricing, and placeholder policies pending client content approval.",
  announcementText:
    "Demonstration storefront preview · Free standard shipping placeholder on all orders · Fictional catalog data",
  currency: "USD" as const,
  currencySymbol: "$",
  locale: "en-US",
  contact: {
    email: "hello@printform-demo.example",
    supportEmail: "support@printform-demo.example",
    phone: "+1 (555) 014-8920",
    hours: "Monday – Friday, 09:00 – 17:30 EST (Placeholder)",
    address: "420 Mercer Industrial Way, Suite 300, Austin, TX 78701 (Placeholder)",
  },
  company: {
    legalName: "Printform Hardware Retail Ltd. (Fictional Demo Entity)",
    jurisdiction: "State of Texas, United States (Placeholder)",
    shippingSummary:
      "Placeholder delivery window: 2–5 business days within the continental service area.",
    returnWindowDays: 30,
    policyLastUpdated: "December 2026 (Draft)",
  },
  socialLinks: [
    { label: "LinkedIn (Placeholder)", href: "#social-placeholder" },
    { label: "Instagram (Placeholder)", href: "#social-placeholder" },
    { label: "YouTube (Placeholder)", href: "#social-placeholder" },
  ],
  seo: {
    titleTemplate: "%s | Printform",
    defaultTitle: "Printform — Minimalist Printer & Office Hardware Storefront (Demo)",
    defaultDescription:
      "Demonstration storefront for Printform precision inkjet, laser, ink tank, and all-in-one printers.",
    allowIndexing: false,
  },
} as const;
