export type CategorySlug =
  | "inkjet-printers"
  | "laser-printers"
  | "ink-tank-printers"
  | "all-in-one-printers";

export type PrintTechnology =
  | "Thermal Inkjet"
  | "Piezoelectric Inkjet"
  | "Monochrome Laser"
  | "Color Laser"
  | "Refillable Ink Tank";

export type ColourCapability = "Color" | "Monochrome";

export type AvailabilityStatus = "In Stock" | "Low Stock" | "Demo Preorder";

export interface ProductImage {
  src: string;
  alt: string;
  angle: "front-three-quarter" | "alternative-angle" | "detail";
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  modelNumber: string;
  category: CategorySlug;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  originalPrice?: number;
  currency: "USD";
  imageGallery: ProductImage[];
  printTechnology: PrintTechnology;
  printSpeed: string;
  printSpeedPpm: number;
  maxResolution: string;
  connectivity: string[];
  wireless: boolean;
  multifunction: boolean;
  colourCapability: ColourCapability;
  duplexSupport: boolean;
  paperSizes: string[];
  paperCapacity: string;
  dimensions: string;
  weight: string;
  packageContents: string[];
  printingFeatures: string[];
  availability: AvailabilityStatus;
  featured: boolean;
  newArrival: boolean;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  editorialIntro: string;
  image: string;
  imageAlt: string;
  idealFor: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Buying Guide" | "Connectivity" | "Technology" | "Orders & Policy";
  isDemoPolicyNote?: boolean;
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

export interface CartItem {
  productId: string;
  slug: string;
  name: string;
  modelNumber: string;
  categoryLabel: string;
  price: number;
  currency: string;
  image: string;
  quantity: number;
}

export interface CookiePreferences {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  preferences: boolean;
  updatedAt: string;
}
