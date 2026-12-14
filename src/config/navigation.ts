export interface NavItem {
  label: string;
  href: string;
  hasDropdown?: boolean;
}

export const headerNavItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Categories", href: "/shop", hasDropdown: true },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const footerColumns = {
  categories: [
    { label: "Inkjet Printers", href: "/shop/category/inkjet-printers" },
    { label: "Laser Printers", href: "/shop/category/laser-printers" },
    { label: "Ink Tank Printers", href: "/shop/category/ink-tank-printers" },
    { label: "All-in-One Printers", href: "/shop/category/all-in-one-printers" },
    { label: "Full Catalogue", href: "/shop" },
  ],
  company: [
    { label: "About Printform", href: "/about" },
    { label: "Contact & Enquiry", href: "/contact" },
    { label: "Frequently Asked Questions", href: "/faq" },
    { label: "Shopping Cart", href: "/cart" },
    { label: "Demo Checkout", href: "/checkout" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Return & Refund Policy", href: "/return-policy" },
  ],
} as const;
