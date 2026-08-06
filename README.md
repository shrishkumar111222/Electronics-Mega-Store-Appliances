# ⚡ VoltMart — Electronics Mega Store & Home Appliances

A production-ready, conversion-focused website for electronics stores, home appliance
shops, multi-brand retailers, smart home stores and technology superstores.

Built as a sales demo: every section is designed to drive product discovery, offers,
trust and lead generation (WhatsApp orders, inquiry forms, EMI eligibility, catalogue
downloads).

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3 |
| Animation | Framer Motion 11 |
| Fonts | Inter via `next/font` (self-hosted, zero layout shift) |
| SEO | Metadata API, JSON-LD schema, sitemap.xml, robots.txt |

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Sections

Hero · Retail stats counters · Shop by category · Smartphones · Laptops & computers ·
Televisions · Home appliances · Smart home devices · Daily deals with countdown ·
Best sellers carousel · Accessories & audio · EMI & finance (calculator + eligibility
form) · Featured brands marquee · Why shop with us · Product comparison center ·
Store gallery · Customer reviews · Delivery & installation · Tech blog & buying guides ·
FAQ accordion · Contact + inquiry form · Google Map · Before vs after · Final CTA · Footer

## Lead Generation Features

- Floating WhatsApp button (pre-filled messages, contextual per product/deal)
- Sticky "Request FREE Website Demo" button + dismissible pricing badge
- Mobile sticky bar: Call · WhatsApp · Free Demo
- Product inquiry form, EMI eligibility form, daily-deals lead capture
- Download product catalogue CTA and WhatsApp order CTAs throughout

All forms are demo-only (client-side confirmation). Wire them to your email service,
WhatsApp Business API or CRM before launch.

## Design System

| Token | Value |
|---|---|
| Retail Blue | `#2563EB` |
| Offer Orange | `#F97316` |
| White | `#FFFFFF` |
| Light Gray | `#F8FAFC` |
| Dark Navy | `#0F172A` |
| Success Green | `#22C55E` |
| Accent gradient | Blue → Orange |

Tokens live in `tailwind.config.ts`; reusable component classes are in `app/globals.css`.

## Customisation

1. **Business details** — edit `lib/site.ts` (name, phone, WhatsApp number, address,
   hours, map embed, social links).
2. **Catalogue** — edit `lib/data.ts` (categories, products, deals, brands, reviews,
   FAQs, blog posts, comparison tables).
3. **Colours & fonts** — edit `tailwind.config.ts` and `app/layout.tsx`.

No code changes are needed to swap the entire product catalogue — it is fully data-driven.

## Performance & Accessibility

- Fully static prerendered page, no external image requests, no render-blocking CDNs
- Gradient/emoji product art keeps payload small and avoids third-party image hosts
- Semantic landmarks, skip link, visible focus rings, `aria-*` on interactive widgets
- `prefers-reduced-motion` respected across all animations
- JSON-LD: `ElectronicsStore`, `FAQPage`, `WebSite`, `BreadcrumbList`

## Project Structure

```
app/          layout, page, globals.css, sitemap.ts, robots.ts
components/
  layout/     Header (mega menu), Footer, FloatingCtas, Loader
  sections/   one file per page section
  ui/         Reveal, SectionHeading, ProductCard, Stars, Counter, CompareProvider
lib/          site.ts (business config), data.ts (catalogue content)
```

---

Demo website for electronics & home appliance businesses. Websites from ₹4,999.
