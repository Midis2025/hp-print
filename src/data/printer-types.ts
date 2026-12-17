import type { PrinterTypeSupport } from "@/types";

export const printerTypes: PrinterTypeSupport[] = [
  {
    id: "type-home",
    title: "Home Printers",
    description:
      "Compact desktop printers configured for household schoolwork, everyday documents, and shared home Wi-Fi.",
    commonFocus: "Wi-Fi pairing, mobile printing & quiet setup",
    image: "/images/products/pf-c140-front.webp",
    imageAlt: "Compact matte-white home desktop printer on neutral surface",
    href: "/services/printer-installation",
  },
  {
    id: "type-office",
    title: "Office Printers",
    description:
      "Higher-throughput workgroup units supporting shared queues, Ethernet networking, and multi-tray paper rules.",
    commonFocus: "Network IP stability, spooler queues & duplexing",
    image: "/images/products/pf-l450-front.webp",
    imageAlt: "Office workgroup monochrome printer with enclosed cassette",
    href: "/services/printer-offline-issues",
  },
  {
    id: "type-wireless",
    title: "Wireless Printers",
    description:
      "Wi-Fi and mobile-ready units requiring reliable 2.4 GHz / 5 GHz routing and cross-device discovery.",
    commonFocus: "SSID matching, router drops & IPP discovery",
    image: "/images/products/pf-m240-front.webp",
    imageAlt: "Minimalist wireless printer in studio lighting",
    href: "/services/wireless-printer-setup",
  },
  {
    id: "type-inkjet",
    title: "Inkjet Printers",
    description:
      "Cartridge and refillable ink systems suited for color documents, graphics, and photo media.",
    commonFocus: "Nozzle checks, head alignment & media profiles",
    image: "/images/categories/inkjet-printers.webp",
    imageAlt: "Desktop color inkjet printer with rear paper feed",
    href: "/services/print-quality-issues",
  },
  {
    id: "type-laser",
    title: "Laser Printers",
    description:
      "Monochrome and color toner systems built for fast text output and long idle intervals without ink drying.",
    commonFocus: "Fuser warm-up, toner streaks & driver queues",
    image: "/images/categories/laser-printers.webp",
    imageAlt: "Architectural monochrome laser printer with lower paper tray",
    href: "/services/printing-problems",
  },
  {
    id: "type-multifunction",
    title: "Multifunction Printers",
    description:
      "All-in-one print, scan, and copy hardware combining flatbed scanners with automatic document feeders.",
    commonFocus: "Scanner drivers, ADF cleaning & Scan-to-PC",
    image: "/images/categories/all-in-one-printers.webp",
    imageAlt: "All-in-one multifunction printer with scanner lid and top ADF",
    href: "/services/scanner-configuration",
  },
];
