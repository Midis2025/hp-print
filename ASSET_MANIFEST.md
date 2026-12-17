# HP-Print Visual Asset Manifest

> Note: these images were produced for the earlier "Printform" storefront concept and are reused unchanged for the HP-Print support site. File names and the fictional model names below are historical. The `public/images/brand/` logo files were removed; the site uses a text wordmark.

All storefront images are stored locally in `public/images/` as optimized `.webp` files (`1200x900` 4:3 for studio product and category imagery, `1440x1080` for Hero, `1600x1000` for wide lifestyle/studio editorial scenes).

## 1. Completed Nano Banana Studio & Editorial Assets

| Asset Path | Dimensions | Status | Source Description |
| :--- | :--- | :--- | :--- |
| `/images/brand/printform-logo.svg` | 28x28 SVG | Complete | Minimalist geometric printer/sheet line mark |
| `/images/hero/hero-printer.webp` | 1440x1080 | Generated | Matte warm off-white desktop all-in-one hero shot |
| `/images/lifestyle/home-office-workspace.webp` | 1600x1000 | Generated | Sunlit home office oak credenza with desktop printer |
| `/images/lifestyle/about-studio.webp` | 1600x1000 | Generated | Minimalist architectural office studio with horizontal printers |
| `/images/categories/inkjet-printers.webp` | 1200x900 | Generated | Desktop matte-white inkjet printer studio shot |
| `/images/categories/laser-printers.webp` | 1200x900 | Generated | Architectural matte light-grey monochrome laser shot |
| `/images/categories/ink-tank-printers.webp` | 1200x900 | Generated | Refillable ink tank printer with front CMYK sight windows |
| `/images/categories/all-in-one-printers.webp` | 1200x900 | Generated | Matte-white & charcoal multifunction printer with ADF |
| `/images/products/pf-c140-front.webp` | 1200x900 | Generated | Dedicated `Printform C140` front three-quarter view |
| `/images/products/pf-c280-front.webp` | 1200x900 | Generated | Dedicated `Printform C280` front three-quarter view |
| `/images/products/pf-l210-front.webp` | 1200x900 | Generated | Dedicated `Printform L210` front three-quarter view |
| `/images/products/pf-t300-front.webp` | 1200x900 | Generated | Dedicated `Printform T300` front three-quarter view |
| `/images/products/pf-m240-front.webp` | 1200x900 | Generated | Dedicated `Printform M240` front three-quarter view |

## 2. Temporary Studio Assets & Pending Angle Generations

Due to Nano Banana image generation capacity limits (`RESOURCE_EXHAUSTED`, HTTP 429) reached mid-batch, the remaining 7 primary model renders currently share matching Printform studio hardware photographs from the generated studio pool (no unrelated external stock images were used), and `-alt.webp` / `-detail.webp` gallery files currently use zoomed hardware detail crops from each model's studio source.

When replacing temporary assets or resuming AI generation with reference consistency (passing the approved `-front.webp` as the visual geometry reference), use the prompts and target paths below:

### Pending Model Front Views (`1200x900` `.webp`)

- `public/images/products/pf-c320-front.webp`
  - **Prompt:** Wide-format A3+ desktop inkjet printer in matte off-white with dark slate top trim, noticeably wider chassis and rear wide paper guide, front three-quarter view, seamless #F2F4F6 studio backdrop, soft contact shadow, no logos or text.
- `public/images/products/pf-l450-front.webp`
  - **Prompt:** Workgroup monochrome laser printer in matte charcoal-slate and off-white, taller boxy chassis, front multipurpose fold-down slot and subtle monochrome OLED bar, front three-quarter view, seamless #F2F4F6 studio backdrop, no logos or text.
- `public/images/products/pf-l620-front.webp`
  - **Prompt:** Mid-size color laser printer in matte alabaster white and cool grey trim, clean front toner access seam, 250-sheet enclosed tray, front three-quarter view, seamless #F2F4F6 studio backdrop, no logos or text.
- `public/images/products/pf-t510-front.webp`
  - **Prompt:** Multifunction ink tank printer in matte warm-grey with integrated front-right translucent CMYK ink sight windows, enclosed lower paper cassette, flatbed scanner top lid, small tilting control strip, seamless #F2F4F6 studio backdrop, no logos or text.
- `public/images/products/pf-t720-front.webp`
  - **Prompt:** Commercial-grade dual-tray ink tank all-in-one printer in matte off-white and slate, two stacked 250-sheet front paper drawers, visible side-front ink windows, and top automatic document feeder (ADF), seamless #F2F4F6 studio backdrop, no logos or text.
- `public/images/products/pf-m480-front.webp`
  - **Prompt:** Office color multifunction all-in-one printer in matte off-white and slate-blue-grey accent, top 50-sheet ADF, small tilted touchscreen panel, 250-sheet paper drawer, front three-quarter view, seamless #F2F4F6 studio backdrop, no logos or text.
- `public/images/products/pf-m690-front.webp`
  - **Prompt:** Monochrome laser multifunction printer in matte graphite and light grey, solid tall studio chassis with top duplex ADF, numeric/status control bar, enclosed cassette, front three-quarter view, seamless #F2F4F6 studio backdrop, no logos or text.

### Pending Reference-Matched Angle & Detail Views (`1200x900` `.webp`)

For each model `<id>` in `[pf-c140, pf-c280, pf-c320, pf-l210, pf-l450, pf-l620, pf-t300, pf-t510, pf-t720, pf-m240, pf-m480, pf-m690]`:
- `public/images/products/<id>-alt.webp` — **Reference `<id>-front.webp`**: Opposite side / rear paper-path and side-ventilation angle maintaining identical industrial geometry, matte surface finish, and #F2F4F6 lighting.
- `public/images/products/<id>-detail.webp` — **Reference `<id>-front.webp`**: Macro close-up studio photograph focusing on the physical control strip, paper cassette latch, ADF feed guide, or ink sight window with shallow depth of field and zero gibberish text.
