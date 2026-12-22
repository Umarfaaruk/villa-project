# Aura Villa

A concept website for a luxury villa rental brand. Visitors search by destination, dates and guests, browse
five fictional estates, and step through a booking request.

**Live demo:** https://villa-demo-lemon.vercel.app

![Aura Villa home page](docs/screenshot.jpg)

## Features

- Search by destination, dates and guests, carried through to the estate page and checkout
- Filters for price, style, amenities and bedrooms, with a world map linked to the results
- Estate pages with their own gallery, features and neighbourhood notes
- Booking card with live pricing, guest limits per villa and date checks
- Three-step checkout with inline validation

This is a front-end demo. There is no backend: checkout sends, stores and charges nothing.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, lucide-react icons. Deployed on Vercel.

## Run it locally

Needs Node.js 22.18 or newer and [pnpm](https://pnpm.io). No environment variables are required.

```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000.

| Command          | What it does                         |
| ---------------- | ------------------------------------ |
| `pnpm dev`       | Start the development server         |
| `pnpm build`     | Build for production                 |
| `pnpm start`     | Serve the production build           |
| `pnpm lint`      | Run ESLint                           |
| `pnpm typecheck` | Check types                          |
| `pnpm test`      | Test booking, search and checkout logic |

## Project structure

```
app/                  Pages: home, discover, estate/[id], checkout, 404
components/           Shared sections and the booking card
components/discover/  Filters, property cards and map
components/checkout/  Checkout steps, summary and confirmation
hooks/                Client hooks
lib/data.ts           Estates, collections and add-ons (edit content here)
lib/booking.ts        Dates, guest limits and pricing
lib/search.ts         Search and filter rules
public/images/        Photography
```

## Add an estate

Add an entry to `estates` in `lib/data.ts` and put its photos in `public/images/`. Its page, search results, map
pin and sitemap entry are created from that entry.
