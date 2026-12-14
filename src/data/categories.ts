import type { CategoryInfo } from "@/types";

export const categories: CategoryInfo[] = [
  {
    slug: "inkjet-printers",
    name: "Inkjet Printers",
    shortName: "Inkjet",
    description:
      "Color-accurate desktop printers engineered for crisp text, illustrations, and everyday photography.",
    editorialIntro:
      "Compact thermal and piezoelectric inkjet hardware balanced for home studios, creative briefs, and everyday document clarity.",
    image: "/images/categories/inkjet-printers.webp",
    imageAlt: "Minimalist white and matte slate desktop inkjet printer on a clean light studio surface",
    idealFor: "Home offices, creative layouts, and occasional photo printing",
  },
  {
    slug: "laser-printers",
    name: "Laser Printers",
    shortName: "Laser",
    description:
      "Fast monochrome and color toner systems built for sharp business correspondence and reliable throughput.",
    editorialIntro:
      "High-duty laser engines designed for rapid first-page-out times, crisp monochrome typography, and dependable office workflows.",
    image: "/images/categories/laser-printers.webp",
    imageAlt: "Clean architectural matte grey laser printer with enclosed paper cassette on a neutral plinth",
    idealFor: "Structured offices, legal and administrative teams, and crisp text output",
  },
  {
    slug: "ink-tank-printers",
    name: "Ink Tank Printers",
    shortName: "Ink Tank",
    description:
      "High-capacity refillable ink reservoirs designed for low-cost, sustained color and document volume.",
    editorialIntro:
      "Visible front-facing refillable reservoirs minimize cartridge waste and keep page costs predictable over thousands of prints.",
    image: "/images/categories/ink-tank-printers.webp",
    imageAlt: "Modern refillable ink tank printer with integrated front ink windows in neutral studio lighting",
    idealFor: "High-volume households, educational studios, and budget-conscious teams",
  },
  {
    slug: "all-in-one-printers",
    name: "All-in-One Printers",
    shortName: "All-in-One",
    description:
      "Integrated print, scan, copy, and document-feeder hardware unified in a single restrained footprint.",
    editorialIntro:
      "Multifunction machines combining flatbed scanning, automatic document feeders, and duplex printing without visual clutter.",
    image: "/images/categories/all-in-one-printers.webp",
    imageAlt: "All-in-one multifunction printer with flatbed scanner and top automatic document feeder",
    idealFor: "Hybrid workspaces, shared desks, and multi-step document handling",
  },
];

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return categories.find((category) => category.slug === slug);
}
