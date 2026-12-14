import { siteConfig } from "@/config/site";

export function formatPrice(amount: number, currency: string = siteConfig.currency): string {
  return new Intl.NumberFormat(siteConfig.locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
