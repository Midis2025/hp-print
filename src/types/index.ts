export type SupportCategorySlug =
  | "setup-and-installation"
  | "wireless-connectivity"
  | "printing-errors"
  | "driver-and-software"
  | "scanning-issues"
  | "print-quality"
  | "paper-feed-issues";

export interface SupportImage {
  src: string;
  alt: string;
  label: string;
}

export interface SupportFaq {
  question: string;
  answer: string;
}

export interface SupportService {
  id: string;
  slug: string;
  title: string;
  category: SupportCategorySlug;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  supportScope: string;
  operatingSystems: string[];
  imageGallery: SupportImage[];
  commonSymptoms: string[];
  possibleCauses: string[];
  troubleshootingSteps: string[];
  whenToRequestSupport: string;
  officialDriverNote: string;
  relatedServices: string[];
  faqs: SupportFaq[];
  seoTitle: string;
  seoDescription: string;
}

export interface TroubleshootingGuide {
  id: string;
  slug: string;
  title: string;
  category: SupportCategorySlug;
  categoryLabel: string;
  problemDescription: string;
  commonSymptoms: string[];
  possibleCauses: string[];
  safeInitialChecks: string[];
  stepByStepGuidance: string[];
  modelLimitations: string;
  relatedServiceSlug: string;
  relatedServiceTitle: string;
}

export interface PrinterTypeSupport {
  id: string;
  title: string;
  description: string;
  commonFocus: string;
  image: string;
  imageAlt: string;
  href: string;
}

export interface SetupSection {
  id: string;
  stepNumber: string;
  title: string;
  summary: string;
  checklist: string[];
  modelNote?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Troubleshooting" | "Setup & Drivers" | "Connectivity" | "Service & Policy";
}

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs: string[];
}

export interface PolicyDocument {
  slug: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  draftNotice: string;
  sections: PolicySection[];
}

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
  /** Third-party live chat (Text, text.com). Chosen separately from the cookie categories above. */
  liveChat: boolean;
  updatedAt: string;
}
