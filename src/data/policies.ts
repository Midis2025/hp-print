import { siteConfig } from "@/config/site";
import type { PolicyDocument } from "@/types";

const draftBanner =
  "DRAFT DEMONSTRATION DOCUMENT: This policy contains placeholder wording for an independent printer technical support service. It requires formal client and legal counsel approval prior to public launch and makes no legal compliance representation.";

export const policies: Record<string, PolicyDocument> = {
  "privacy-policy": {
    slug: "privacy-policy",
    title: "Privacy Policy",
    subtitle:
      "Draft policy explaining how support request details, contact enquiries, and browser consent preferences are handled.",
    lastUpdated: siteConfig.company.policyLastUpdated,
    draftNotice: draftBanner,
    sections: [
      {
        id: "overview",
        heading: "1. Independent Platform & Demonstration Scope",
        paragraphs: [
          `${siteConfig.brandName} (${siteConfig.company.legalName}) operates as an independent printer technical support platform (${siteConfig.independentDisclosure}).`,
          "During the current demonstration phase, no backend ticketing system, CRM, email server, or payment processor is connected.",
        ],
      },
      {
        id: "enquiry-information",
        heading: "2. Support Enquiry & Contact Information",
        paragraphs: [
          "The Support Request and Contact forms ask for basic contact details (full name, email address, optional phone number), printer model context (manufacturer, optional model, operating system, connection type), and a description of the printing issue.",
          "Forms explicitly do NOT ask for computer passwords, Wi-Fi passwords, remote access credentials, OTPs, or financial card numbers. During this demo phase, submitted inputs are validated locally in your browser and discarded without server transmission.",
        ],
      },
      {
        id: "purpose-retention-sharing",
        heading: "3. Purpose, Retention & Data Sharing (Placeholder)",
        paragraphs: [
          "Upon production launch with client-approved backend systems, support enquiry information should be used solely to review technical support requests and respond via the visitor's preferred contact method.",
          "Exact data retention periods, third-party ticketing processors, and regional data-sharing disclosures must be completed and verified by legal counsel prior to launch under the governing jurisdiction: " +
            siteConfig.company.jurisdiction +
            ".",
        ],
      },
      {
        id: "privacy-rights",
        heading: "4. User Privacy Rights & Consent Controls",
        paragraphs: [
          "Only strictly necessary local storage is active by default to preserve your cookie consent preferences. Optional analytics, preference, and marketing categories remain disabled unless explicitly enabled through the cookie banner or footer preferences link.",
        ],
      },
      {
        id: "contact",
        heading: "5. Privacy Contact Placeholder",
        paragraphs: [
          `Placeholder privacy inquiries may be addressed to ${siteConfig.contact.email}.`,
        ],
      },
    ],
  },
  "cookie-policy": {
    slug: "cookie-policy",
    title: "Cookie Policy",
    subtitle:
      "Draft documentation explaining strictly necessary browser storage and optional cookie categories.",
    lastUpdated: siteConfig.company.policyLastUpdated,
    draftNotice: draftBanner,
    sections: [
      {
        id: "what-are-cookies",
        heading: "1. Browser Storage & Cookies",
        paragraphs: [
          `${siteConfig.brandName} separates browser storage into Strictly Necessary, Preferences, Analytics, and Marketing categories. No optional tracking scripts are loaded during this demonstration phase.`,
        ],
      },
      {
        id: "categories",
        heading: "2. Cookie Categories",
        paragraphs: [
          "Strictly Necessary: Always active solely to remember your cookie consent selection.",
          "Preferences (Disabled by default): Reserved for future UI preferences such as preferred operating system filter defaults.",
          "Analytics (Disabled by default): Reserved for future aggregated traffic and guide helpfulness metrics if connected after client approval.",
          "Marketing (Disabled by default): Reserved for future campaign attribution only if explicitly enabled and consented to.",
        ],
      },
      {
        id: "managing-consent",
        heading: "3. Updating or Withdrawing Consent",
        paragraphs: [
          "You may accept, reject non-essential storage, or adjust individual categories at any time using the 'Manage Cookie Preferences' button in the site footer.",
        ],
      },
    ],
  },
  "terms-and-conditions": {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    subtitle:
      "Draft terms governing use of HP-Print troubleshooting guides, support requests, and independent service scope.",
    lastUpdated: siteConfig.company.policyLastUpdated,
    draftNotice: draftBanner,
    sections: [
      {
        id: "independent-status",
        heading: "1. Independent Provider Status",
        paragraphs: [
          siteConfig.independentDisclosure,
          "Any references to printer manufacturers, operating systems, or connection standards are purely descriptive for compatibility and troubleshooting guidance.",
        ],
      },
      {
        id: "scope-of-support",
        heading: "2. Scope of General Troubleshooting Information",
        paragraphs: [
          "Setup guides, troubleshooting steps, and service descriptions on this website provide general educational and technical guidance. Exact menu names, button sequences, and hardware capabilities depend on your specific printer model, firmware, and operating system.",
          "Users remain responsible for backing up important files, verifying physical safety (such as unplugging power before clearing internal paper jams), and obtaining executable drivers exclusively from official manufacturer websites.",
        ],
      },
      {
        id: "warranty-limitations",
        heading: "3. Service & Manufacturer Warranty Limitations",
        paragraphs: [
          `${siteConfig.brandName} does not provide official manufacturer warranty repairs, hardware replacement coverage, or guaranteed fault resolution. Hardware defects or active manufacturer warranty claims should be directed to the original manufacturer or authorized service center.`,
        ],
      },
      {
        id: "demo-status",
        heading: "4. Demonstration Status & Jurisdiction Placeholder",
        paragraphs: [
          `This website is a demonstration platform pending final client review (${siteConfig.company.jurisdiction}). No live paid services or binding support contracts are formed during this phase.`,
        ],
      },
    ],
  },
  "service-disclaimer": {
    slug: "service-disclaimer",
    title: "Service Disclaimer",
    subtitle:
      "Important disclosures regarding independent printer support, manufacturer trademarks, drivers, and demonstration status.",
    lastUpdated: siteConfig.company.policyLastUpdated,
    draftNotice: draftBanner,
    sections: [
      {
        id: "non-affiliation",
        heading: "1. Non-Affiliation Disclosure",
        paragraphs: [
          siteConfig.independentDisclosure,
          "Brand, model, or operating system names mentioned by users or in setup guides belong to their respective owners and are referenced strictly for identification and compatibility context.",
        ],
      },
      {
        id: "software-and-drivers",
        heading: "2. Driver Downloads & Software Safety",
        paragraphs: [
          `${siteConfig.brandName} does not host, mirror, or distribute executable printer drivers, firmware installers, or third-party repair utilities. Where driver installation is needed, guides direct users to official manufacturer support portals.`,
        ],
      },
      {
        id: "no-guarantees",
        heading: "3. No Automated Diagnostics or Resolution Guarantees",
        paragraphs: [
          "This website does not scan your computer, detect hardware faults on your device, or guarantee that software troubleshooting can fix physical hardware wear or component failure.",
          "Support requests submitted during this demonstration phase validate locally and are not routed to a live support queue.",
        ],
      },
    ],
  },
};
