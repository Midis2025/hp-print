# HP-Print — Independent Printer Technical Support (Demonstration)

A responsive Next.js App Router site for an independent printer technical support service: support services, troubleshooting guides, printer setup guidance and a support request form.

> **Demonstration status:** Company details, contact details and legal documents are placeholders pending client approval. No support backend, email service, CRM or analytics is connected. Forms validate in the browser and discard what was entered.

> **Brand approval required:** The name "HP-Print" is flagged for trademark review and explicit client approval before public launch. The site presents HP-Print as independent and not affiliated with, endorsed by, or authorized by HP Inc. or other printer manufacturers. Do not add manufacturer logos, "official" or "authorized" wording, or warranty claims.

## Tech Stack

- **Framework:** Next.js (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 + design tokens (`src/styles/tokens.css`)
- **Typography:** `Manrope` (headings) and `Inter` (body) via `next/font/google`
- **State:** Zustand, used only for cookie consent (`src/store/consentStore.ts`)
- **Forms & Validation:** React Hook Form + Zod
- **Animation:** Motion (`motion/react`) with `prefers-reduced-motion` support
- **Icons:** Lucide React

## Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Homepage |
| `/services` | Searchable, filterable support services |
| `/services/[slug]` | Service detail: symptoms, causes, steps, FAQs |
| `/troubleshooting` | Searchable troubleshooting guides |
| `/troubleshooting/[slug]` | Individual guide |
| `/printer-setup` | Nine-stage setup guidance |
| `/support-request` | Support request form (`?issue=<service-slug>` preselects the category) |
| `/about`, `/faq`, `/contact` | Company pages (`/contact?topic=<service-slug>` preselects a topic) |
| `/privacy-policy`, `/cookie-policy`, `/terms-and-conditions`, `/service-disclaimer` | Draft legal pages |

Retired e-commerce routes redirect (temporary, 307) in `next.config.ts`: `/shop`, `/shop/category/*` and `/product/*` to `/services`; `/cart` and `/checkout` to `/support-request`; `/shipping-policy` and `/return-policy` to `/service-disclaimer`. Switch them to permanent once the route structure is approved.

## Project Structure

```text
src/
  app/                 routes listed above, plus layout, not-found, robots, sitemap, icon
  components/
    consent/ forms/ home/ layout/ motion/ services/ troubleshooting/ ui/
  config/
    site.ts            brand, disclosure, contact placeholders, SEO, site URL
    navigation.ts      header and footer links
  data/
    services.ts        support services and issue categories
    troubleshooting.ts troubleshooting guides
    setup-guides.ts    printer setup stages
    printer-types.ts   support by printer type
    faqs.ts            site FAQs
    policies.ts        draft legal documents
  services/
    supportRequest.ts  support request submission (demonstration stub)
    enquiry.ts         contact enquiry submission (demonstration stub)
  store/ hooks/ lib/ styles/ types/
public/images/         hero, lifestyle, categories, products (printer photography)
```

## Getting Started

```bash
npm install
npm run dev
npm run typecheck
npm run lint
npm run build
```

## Replacing Placeholder Content

- **Brand, disclosure, contact details, legal entity, site URL:** `src/config/site.ts`
- **Header and footer links:** `src/config/navigation.ts`
- **Services, guides, setup stages, FAQs:** files in `src/data/`
- **Legal documents:** `src/data/policies.ts`, after client and legal review

## Before Launch

- **Support requests and enquiries:** replace the bodies of `submitSupportRequestDemo` (`src/services/supportRequest.ts`) and `submitEnquiryDemo` (`src/services/enquiry.ts`) with a server action or API route that writes to the chosen CRM, email or ticketing system, then update the on-page "not delivered" wording.
- **Live chat widget:** Text (text.com, formerly LiveChat) only (`src/components/support/LiveChatWidget.tsx`), loaded after Live Chat consent. Set `NEXT_PUBLIC_LIVECHAT_ORGANIZATION_ID`; the site renders no chat UI of its own.
- **Analytics:** load any scripts only behind the `analytics` / `marketing` flags in `useConsentStore`.
- **Indexing:** `siteConfig.seo.allowIndexing` is `false` (robots disallow + noindex). Set it to `true` and update `siteConfig.siteUrl` only after approval.
- **Paid support:** if introduced, add cancellation and refund policies after client approval.
