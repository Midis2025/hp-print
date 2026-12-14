import type { FaqItem } from "@/types";

export const faqs: FaqItem[] = [
  {
    id: "faq-choosing-printer",
    category: "Buying Guide",
    question: "How do I choose between a compact inkjet, an ink tank, and a laser printer?",
    answer:
      "Start with your monthly volume and primary output. Compact inkjet printers fit occasional home printing and mixed color documents. Ink tank models use refillable reservoirs for high-volume color printing with lower consumable replacement frequency. Laser printers excel when speed, sharp monochrome text, and long intervals between print jobs matter most.",
  },
  {
    id: "faq-wireless-connectivity",
    category: "Connectivity",
    question: "Do Printform wireless models support dual-band Wi-Fi and mobile printing?",
    answer:
      "In this demonstration catalogue, all wireless-enabled models support dual-band 2.4 GHz and 5 GHz Wi-Fi alongside direct local wireless printing and USB-C or Ethernet where listed in the specification table. Always check individual model specifications before deployment in managed enterprise networks.",
  },
  {
    id: "faq-inkjet-vs-laser",
    category: "Technology",
    question: "What is the practical difference between inkjet and laser printing?",
    answer:
      "Inkjet and ink tank systems apply liquid pigment or dye droplets onto paper, producing smooth tonal gradients for charts and photographs. Laser printers fuse dry toner powder onto paper using heat, resulting in smudge-resistant text, faster page-per-minute output, and toner cartridges that do not dry out during idle weeks.",
  },
  {
    id: "faq-compatibility",
    category: "Connectivity",
    question: "Which operating systems and paper sizes are supported?",
    answer:
      "Listed demonstration models support standard macOS, Windows, Linux IPP, iOS, and Android print queues. Supported media sizes range from A4 and US Letter to envelopes, cardstock, and A3 on wide-format studio models, as specified on each product page.",
  },
  {
    id: "faq-delivery-info",
    category: "Orders & Policy",
    question: "How is shipping handled during this demonstration phase?",
    answer:
      "Demonstration placeholder policy: Standard continental delivery is modeled as 2–5 business days, with protective double-walled packaging for precision optics and paper trays. Actual shipping rates, carriers, and regional cutoffs will be finalized prior to live storefront launch.",
    isDemoPolicyNote: true,
  },
  {
    id: "faq-returns",
    category: "Orders & Policy",
    question: "What is the placeholder return and refund policy?",
    answer:
      "Demonstration placeholder policy: Unopened or eligible hardware is modeled with a 30-day return inspection window from delivery. No real orders, payments, or shipments are processed on this demonstration website. Refer to the draft Return & Refund Policy for full client-review wording.",
    isDemoPolicyNote: true,
  },
];
