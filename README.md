# Printform — Printer E-Commerce Storefront (Demonstration)

A production-structured, responsive Next.js App Router demonstration storefront for printer and office hardware retail.

> **Demonstration Status:** All company details, product models, specifications, pricing (`USD`), shipping timelines, and legal/policy documents are temporary placeholders pending client content approval. No live payment gateway, order processing, email backend, or analytics scripts are connected.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + custom design tokens (`src/styles/tokens.css`)
- **Typography:** `Manrope` (headings) and `Inter` (body) via `next/font/google`
- **State Management:** Zustand with `localStorage` persistence (`src/store/cartStore.ts`, `src/store/consentStore.ts`)
- **Forms & Validation:** React Hook Form + Zod (`@hookform/resolvers/zod`)
- **Animation:** Motion (`motion/react`) with `prefers-reduced-motion` support
- **Icons:** Lucide React

## Project Structure

```text
src/
  app/
    about/
    cart/
    checkout/
    contact/
    cookie-policy/
    faq/
    privacy-policy/
    product/[slug]/
    return-policy/
    shipping-policy/
    shop/
      category/[slug]/
    terms-and-conditions/
    globals.css
    layout.tsx
    not-found.tsx
    page.tsx
    robots.ts
    sitemap.ts
  components/
    cart/
    consent/
    forms/
    home/
    layout/
    products/
    ui/
  config/
    navigation.ts
    site.ts
  data/
    categories.ts
    faqs.ts
    policies.ts
    products.ts
  hooks/
  lib/
  services/
  store/
  styles/
  types/
public/
  images/
    brand/
    categories/
    hero/
    lifestyle/
    products/
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the local development server:
   ```bash
   npm run dev
   ```
3. Run quality checks and production build:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

## Deploying to Vercel

This repository is ready for zero-configuration deployment on Vercel:
1. Push the project to a Git repository.
2. Import the repository in Vercel (`Framework Preset: Next.js`).
3. Keep `siteConfig.seo.allowIndexing` set to `false` in `src/config/site.ts` until final approved client content is supplied (then set to `true` and update `BASE_URL` in `src/app/sitemap.ts`).

## Replacing Dummy Data with Client Information

All business information, navigation, products, and policies are centralized and decoupled from UI components:
- **Brand, Contact, Currency & Legal Entity:** Edit `src/config/site.ts`.
- **Header & Footer Links:** Edit `src/config/navigation.ts`.
- **Printer Categories:** Edit `src/data/categories.ts` and replace images in `public/images/categories/`.
- **Printer Catalogue (Models, Specs, Pricing, Galleries):** Edit `src/data/products.ts` and replace images in `public/images/products/` (see `ASSET_MANIFEST.md`).
- **FAQs:** Edit `src/data/faqs.ts`.
- **Draft Legal Policies:** Edit `src/data/policies.ts` after client and legal counsel review.

## Remaining Backend Integrations (Before Live Launch)

- **Payment & Order Processing:** Connect a real checkout backend / payment provider (e.g., Stripe) to `/checkout` and implement server-side order creation, tax calculation, and shipping rate calculation.
- **Email / CRM Integration:** Implement an API route / server action behind `src/services/enquiry.ts` (`submitEnquiryDemo`) and the newsletter signup form (`src/components/home/NewsletterSection.tsx`).
- **Inventory & Catalog CMS:** Replace static `src/data/products.ts` reads with a headless CMS or commerce API if live stock synchronization is required.
- **Consent-Gated Analytics:** Wire approved analytics or marketing scripts exclusively behind the `analytics` / `marketing` flags in `useConsentStore` (`src/store/consentStore.ts`).
