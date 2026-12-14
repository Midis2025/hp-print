import { siteConfig } from "@/config/site";
import type { PolicyDocument } from "@/types";

const draftBanner =
  "DRAFT DEMONSTRATION DOCUMENT: This policy contains placeholder wording prepared for frontend layout review. It requires formal client and legal counsel approval prior to live commercial launch and makes no legal compliance representation.";

export const policies: Record<string, PolicyDocument> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    subtitle:
      "Placeholder policy outlining how personal contact and storefront data would be governed once live operations begin.",
    lastUpdated: siteConfig.company.policyLastUpdated,
    draftNotice: draftBanner,
    sections: [
      {
        id: "overview",
        heading: "1. Demonstration Scope & Entity Information",
        paragraphs: [
          `This website operates as a frontend demonstration storefront for ${siteConfig.brandName} (${siteConfig.company.legalName}), governed under placeholder jurisdiction: ${siteConfig.company.jurisdiction}.`,
          "During the demonstration phase, no real payment processing, backend customer accounts, or persistent server-side personal data storage are active.",
        ],
      },
      {
        id: "information-collected",
        heading: "2. Information You Provide in Forms",
        paragraphs: [
          "Fields presented in the Contact Enquiry form and Demonstration Checkout interface validate formatting locally in your browser. Submitted details are not transmitted to an external CRM, email server, or payment processor during this demo phase.",
          "Upon production deployment, this section should be updated with exact data collection categories, lawful processing bases, and retention schedules approved by legal counsel.",
        ],
      },
      {
        id: "local-storage",
        heading: "3. Local Browser Storage",
        paragraphs: [
          "To preserve your demonstration shopping cart and your cookie consent choices across page refreshes, Printform stores minimal state locally inside your browser (localStorage). You may clear this data at any time through browser settings or the Manage Cookie Preferences dialog.",
        ],
      },
      {
        id: "contact",
        heading: "4. Privacy Contact Placeholder",
        paragraphs: [
          `Placeholder privacy inquiries may be directed to ${siteConfig.contact.email} or by mail to ${siteConfig.contact.address}.`,
        ],
      },
    ],
  },
  "cookie-policy": {
    slug: "cookie-policy",
    title: "Cookie Policy",
    subtitle:
      "Draft documentation detailing strictly necessary browser storage and optional preference categories.",
    lastUpdated: siteConfig.company.policyLastUpdated,
    draftNotice: draftBanner,
    sections: [
      {
        id: "what-are-cookies",
        heading: "1. What Cookies & Storage We Use",
        paragraphs: [
          "Modern storefronts rely on small browser storage entries and cookies to remember shopping cart items and interface preferences. Printform separates storage into Strictly Necessary, Preferences, Analytics, and Marketing categories.",
        ],
      },
      {
        id: "categories",
        heading: "2. Cookie Categories",
        paragraphs: [
          "Strictly Necessary: Always active to retain shopping cart items and record your consent state. No personal tracking identifiers are stored.",
          "Preferences (Disabled by default): Reserved for future UI personalization such as currency or regional store selection.",
          "Analytics (Disabled by default): Reserved for future aggregated traffic measurement once approved and connected.",
          "Marketing (Disabled by default): Reserved for future promotional attribution if explicitly enabled by the client and consented to by the visitor.",
        ],
      },
      {
        id: "managing-consent",
        heading: "3. Managing or Withdrawing Consent",
        paragraphs: [
          "No optional analytics or marketing scripts are loaded during this demonstration phase. You can adjust or withdraw consent at any time using the 'Manage Cookie Preferences' button in the site footer.",
        ],
      },
    ],
  },
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    subtitle:
      "Draft commercial terms governing storefront usage, demonstration pricing, and hardware specifications.",
    lastUpdated: siteConfig.company.policyLastUpdated,
    draftNotice: draftBanner,
    sections: [
      {
        id: "demo-status",
        heading: "1. Demonstration Storefront Notice",
        paragraphs: [
          `All product models, prices (listed in ${siteConfig.currency} as temporary placeholders), and availability indicators shown on ${siteConfig.brandName} are fictional demonstration assets. Completing the demonstration checkout does not form a binding contract, charge any payment method, or dispatch physical goods.`,
        ],
      },
      {
        id: "specifications",
        heading: "2. Product Specifications & Imagery",
        paragraphs: [
          "Hardware specifications, print speeds, dimensions, and photographs presented during this phase are temporary placeholders intended to validate layout and user journeys prior to final manufacturer or client catalog ingestion.",
        ],
      },
      {
        id: "governing-law",
        heading: "3. Governing Jurisdiction (Placeholder)",
        paragraphs: [
          `Pending final client legal review, these draft terms reference ${siteConfig.company.jurisdiction} as a configurable jurisdiction placeholder.`,
        ],
      },
    ],
  },
  "shipping-policy": {
    slug: "shipping-policy",
    title: "Shipping Policy",
    subtitle:
      "Placeholder fulfillment timelines, protective hardware packaging standards, and delivery regions.",
    lastUpdated: siteConfig.company.policyLastUpdated,
    draftNotice: draftBanner,
    sections: [
      {
        id: "delivery-timelines",
        heading: "1. Estimated Transit Windows (Placeholder)",
        paragraphs: [
          `${siteConfig.company.shippingSummary} Exact dispatch cutoffs, express carrier options, and regional shipping tiers remain configurable until carrier contracts are connected.`,
        ],
      },
      {
        id: "packaging",
        heading: "2. Hardware Packaging & Inspection",
        paragraphs: [
          "Printers contain calibrated optical scanners, print heads, and paper feed assemblies. Production fulfillment should utilize double-walled protective cartons and tamper-evident seals. Customers are advised in final policy wording to inspect outer packaging upon receipt.",
        ],
      },
      {
        id: "demo-exclusion",
        heading: "3. Demonstration Exclusion",
        paragraphs: [
          "No physical shipments are generated from orders submitted through the demonstration checkout page.",
        ],
      },
    ],
  },
  "return-policy": {
    slug: "return-policy",
    title: "Return & Refund Policy",
    subtitle:
      "Draft hardware return window, inspection criteria, and refund procedure for client review.",
    lastUpdated: siteConfig.company.policyLastUpdated,
    draftNotice: draftBanner,
    sections: [
      {
        id: "return-window",
        heading: "1. Return Eligibility Window (Placeholder)",
        paragraphs: [
          `Under this placeholder policy, eligible hardware orders carry a ${siteConfig.company.returnWindowDays}-day return window from the date of delivery, provided the client approves these terms prior to launch.`,
        ],
      },
      {
        id: "condition",
        heading: "2. Hardware Condition & Consumables",
        paragraphs: [
          "Returned printers should include original packaging inserts, power cables, and starter consumables. Specific restocking or opened-ink-seal terms must be confirmed by the client's commercial operations team before production launch.",
        ],
      },
      {
        id: "support-contact",
        heading: "3. Initiating a Return (Placeholder)",
        paragraphs: [
          `In production, return authorization requests would be routed through ${siteConfig.contact.supportEmail} or the Contact & Enquiry page.`,
        ],
      },
    ],
  },
};
