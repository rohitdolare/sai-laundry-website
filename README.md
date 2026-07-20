# Sai Laundry Website

Premium multi-page website for Sai Laundry — a family-owned laundry & dry cleaning business in Shiroli Pulachi, Kolhapur (since 2001).

## Stack

- Next.js (App Router) + React + TypeScript
- Tailwind CSS v4
- `motion` + Lenis for premium animations
- `next-intl` for English / Marathi
- Click-to-call & WhatsApp only (no forms)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you’ll be redirected to `/en`.

## Scripts

- `npm run dev` — development server
- `npm run build` — production build
- `npm run start` — serve production build

## Structure

- `src/app/[locale]/` — pages (home, about, services, pricing, gallery, branches, contact)
- `src/components/` — layout, motion, home sections, UI
- `src/content/` — pricing, branches, services, FAQ, testimonials
- `messages/` — `en.json` / `mr.json` translations

## Notes

- Gallery and testimonials use placeholders — swap real photos/reviews later
- Contact is walk-in only; no pickup/delivery
- Sticky Call | WhatsApp bar on mobile; floating WhatsApp on desktop
