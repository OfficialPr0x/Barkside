# Barkside Pets — Website

A modern marketing website for **Barkside Pets**, an independent natural &
holistic pet supply store in Fernie, British Columbia.

Built with **Next.js 16** (App Router), **React 19**, **TypeScript** and
**Tailwind CSS v4**. The visual identity leans into the brand's Rocky Mountain
roots with custom SVG mountain scenery, a refined forest/amber/sky palette and
the `Fraunces` × `Plus Jakarta Sans` type pairing.

## Features

- **Fully responsive**, accessible, and fast — every page is statically
  prerendered.
- **Home** — hero, value props, brand story, shop categories and store hours.
- **About** — mission and team profiles (Maren Esch, Tristin Zimmer).
- **Eat** — a food hub plus data-driven category pages for Dog Food, Dog
  Treats, Cat Food, Cat Treats and Small Animals, with featured products and
  full brand listings.
- **Adventure Gear** — specialist brand partners with outbound links.
- **Find Us** — embedded map, address, contact details and full hours.
- **Contact** — validated contact form with a mailto fallback.
- **SEO** — per-page metadata, Open Graph image, `sitemap.xml`, `robots.txt`
  and `PetStore` JSON-LD structured data.

## Getting started

```bash
npm install
npm run dev      # start the dev server (Turbopack)
```

Then open the printed local URL (defaults to http://localhost:3000).

## Scripts

| Command         | Description                          |
| --------------- | ------------------------------------ |
| `npm run dev`   | Start the development server         |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build           |
| `npm run lint`  | Run ESLint                           |

## Editing content

Almost all site content lives in two well-commented files so non-technical
edits are easy:

- `src/lib/site.ts` — business name, address, phone, email, hours and the
  navigation menu.
- `src/lib/catalog.ts` — food categories, brand lists, featured products,
  adventure-gear partners and team members.

Update these and the relevant pages, navigation, sitemap and structured data
all stay in sync automatically.

## Project structure

```
src/
├─ app/                  # routes (App Router)
│  ├─ page.tsx           # Home
│  ├─ about/             # About
│  ├─ eat/               # Food hub + [category] dynamic pages
│  ├─ adventure-gear/    # Gear partners
│  ├─ find-us/           # Map & location
│  ├─ contact/           # Contact form
│  ├─ sitemap.ts / robots.ts / opengraph-image.tsx
│  └─ layout.tsx         # Shared shell, fonts, metadata, JSON-LD
├─ components/           # Header, footer, logo, scenery, UI bits
└─ lib/                  # site config + product catalog
```

## Deployment

This is a standard Next.js app and deploys cleanly to Vercel (recommended) or
any Node host. The contact form currently uses a `mailto:` fallback — to send
messages server-side, wire the form up to an email service (e.g. Resend) via a
Server Action or Route Handler.
