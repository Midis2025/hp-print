export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export const headerNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Troubleshooting", href: "/troubleshooting" },
  { label: "Printer Setup", href: "/printer-setup" },
  { label: "About Us", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns = {
  company: [
    { label: "About HP-Print", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "FAQ", href: "/faq" },
    { label: "Submit Support Request", href: "/support-request" },
  ],
  supportServices: [
    { label: "Printer Setup", href: "/services/printer-installation" },
    { label: "Wireless Connectivity", href: "/services/wireless-printer-setup" },
    { label: "Driver Installation", href: "/services/driver-installation" },
    { label: "Printer Troubleshooting", href: "/services/general-troubleshooting" },
    { label: "Scanner Support", href: "/services/scanner-configuration" },
  ],
  commonIssues: [
    { label: "Printer Offline", href: "/troubleshooting/printer-offline" },
    { label: "Printer Not Printing", href: "/troubleshooting/printer-not-responding" },
    { label: "Paper Feed Problems", href: "/troubleshooting/paper-jams" },
    { label: "Printer Not Detected", href: "/troubleshooting/printer-not-detected" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
    { label: "Service Disclaimer", href: "/service-disclaimer" },
  ],
} as const;
