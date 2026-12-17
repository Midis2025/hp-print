import type { FaqItem } from "@/types";

export const faqs: FaqItem[] = [
  {
    id: "faq-offline",
    category: "Troubleshooting",
    question: "Why is my printer showing offline?",
    answer:
      "An offline status usually happens when the operating system loses its link to the printer's USB or Wi-Fi port—for example, if 'Use Printer Offline' was toggled in Windows, the printer entered deep sleep, or your router assigned a new dynamic IP address. Verify power, confirm both devices share the same Wi-Fi network, and clear stalled jobs in the print queue.",
  },
  {
    id: "faq-not-printing",
    category: "Troubleshooting",
    question: "Why is my printer not printing?",
    answer:
      "Common causes include a stalled job blocking the print spooler, selecting 'Save as PDF' or an older duplicate queue instead of the active printer, a paper-size mismatch waiting for confirmation on the printer panel, or depleted ink or toner. Cancel stuck jobs, restart the printer, and test with a simple single-page document.",
  },
  {
    id: "faq-wifi-connect",
    category: "Connectivity",
    question: "How do I connect my printer to Wi-Fi?",
    answer:
      "Most wireless printers can be connected via the printer's built-in Wireless Setup Wizard, WPS button pairing, or the manufacturer's official mobile/desktop setup utility. Confirm whether your model uses a 2.4 GHz or dual-band 2.4/5 GHz network, and avoid guest Wi-Fi networks that isolate connected devices. Exact menu steps vary by model.",
  },
  {
    id: "faq-install-drivers",
    category: "Setup & Drivers",
    question: "How do I install printer drivers?",
    answer:
      "Identify your exact printer model number and operating system version (Windows, macOS, or Linux), then download the verified driver package directly from the printer manufacturer's official support website. Many modern printers also support built-in OS drivers for basic printing, while full manufacturer suites add advanced tray and scanning controls.",
  },
  {
    id: "faq-not-detected",
    category: "Connectivity",
    question: "Why is my computer not detecting my printer?",
    answer:
      "Detection fails when a VPN routes traffic away from your local network, when your computer and printer are on different Wi-Fi bands/guest networks, or when a loose USB cable or passive hub interrupts communication. Temporarily disable any VPN, try a direct computer USB port, or add the printer manually by its local IP address.",
  },
  {
    id: "faq-paper-feed",
    category: "Troubleshooting",
    question: "How can I resolve paper feed problems?",
    answer:
      "Power off and unplug the printer before opening rear access doors, then gently pull jammed sheets in the direction of normal travel. Remove the paper stack, fan the pages to break static cling, adjust side guides snugly without bowing the paper, and inspect pickup rollers for dust. Always check your model manual before accessing internal rollers.",
  },
  {
    id: "faq-scanner",
    category: "Troubleshooting",
    question: "Why is my scanner not working?",
    answer:
      "Multifunction devices often print using a basic driver while lacking the separate WIA, TWAIN, or macOS ICA scanner module. Test scanning with your OS's built-in scan tool (Windows Scan or macOS Image Capture), verify the printer is not on a guest network, and install the manufacturer's official scan software if front-panel shortcuts are missing.",
  },
  {
    id: "faq-info-needed",
    category: "Service & Policy",
    question: "What information should I provide when requesting support?",
    answer:
      "Include your printer manufacturer and model number (if known), your operating system (Windows, macOS, Linux, iOS, or Android), how the printer connects (USB, Wi-Fi, or Ethernet), and a brief description of any error messages or blinking lights. Never share computer passwords, Wi-Fi passwords, or payment details.",
  },
  {
    id: "faq-independent",
    category: "Service & Policy",
    question: "Is HP-Print an official manufacturer support service?",
    answer:
      "No. HP-Print is an independent printer support service and is not affiliated with, endorsed by, or authorized by HP Inc. or other printer manufacturers. For verified firmware, official drivers, or active manufacturer warranty repairs, always visit the printer manufacturer's official website.",
  },
  {
    id: "faq-contact",
    category: "Service & Policy",
    question: "How can I contact HP-Print?",
    answer:
      "You can submit a demonstration support request on the Support Request page or send a general question through the Contact page. During this demonstration phase, no external ticketing backend is connected and placeholder contact information is shown for layout review.",
  },
];
