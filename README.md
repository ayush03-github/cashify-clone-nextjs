# GizmoTrade (Cashify-like MVP)

A minimal Next.js + Tailwind CSS starter that lets users:
- **Buy Phones**: browse listings, filter by brand, and sort by price (low→high, high→low).
- **Sell Phones**: conditioning checklist, IMEI verification (Luhn), instant quote, mock pickup scheduling.

## Tech
- Next.js 14 (App Router)
- Tailwind CSS
- TypeScript

## Getting Started
```bash
npm install
npm run dev
# open http://localhost:3000
```

## Project Structure
- `app/` — App Router routes (`/`, `/buy`, `/sell`)
- `components/` — UI components
- `lib/data/phones.ts` — mock phone catalog + base prices

You can swap the mock data with a database later (MongoDB/Postgres) and wire payments/logistics as needed.
