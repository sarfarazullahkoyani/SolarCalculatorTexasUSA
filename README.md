# Texas Solar Cost Calculator 2026

A Next.js solar cost estimator for **30 Texas cities** with lead capture backed by **Neon (serverless Postgres)** — ready to deploy on Vercel in minutes.

---

## Features

- ☀️ Real-time solar cost estimates for Houston, Dallas, Austin, San Antonio + 26 more cities
- 💡 City-specific utility rates (Oncor, AEP, CPS Energy, Austin Energy, Reliant …)
- 🏗️ Property type + roof material multipliers
- 📊 KPI dashboard: payback period, 25-year savings, CO₂ offset
- 📋 Lead capture form → saves to Postgres
- ⚡ 30% Federal ITC + Texas utility rebates
- 🚀 Vercel-ready, zero config

---

## Tech Stack

| Layer     | Tech                          |
| --------- | ----------------------------- |
| Framework | Next.js 14 (App Router)       |
| Styling   | CSS-in-JS (inline) + Tailwind |
| Database  | Neon (serverless Postgres)    |
| Hosting   | Vercel                        |
| Fonts     | Sora + DM Mono (Google Fonts) |

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables
cp .env.local.example .env.local
# Edit .env.local and add your Neon DATABASE_URL

# 3. Run database migration
node scripts/migrate.js

# 4. Start dev server
npm run dev
# → http://localhost:3000
```

---

## Database Setup (Neon — Free Tier)

1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project → copy the **Connection string**
3. Paste it into `.env.local` as `DATABASE_URL`
4. Run `node scripts/migrate.js` to create the `leads` table

---

## Deploy to Vercel

```bash
# Install Vercel CLI (if not already)
npm i -g vercel

# Deploy
vercel

# Set environment variables on Vercel dashboard:
# DATABASE_URL  → your Neon connection string
# ADMIN_SECRET  → any strong random string (for /api/leads GET)
```

Or connect your GitHub repo on [vercel.com/new](https://vercel.com/new) — Vercel auto-detects Next.js.

---

## View Leads (Admin)

```bash
curl https://your-domain.vercel.app/api/leads \
  -H "x-admin-secret: YOUR_ADMIN_SECRET"
```

Returns JSON array of all submitted leads.

---

## Project Structure

```
texas-solar/
├── src/
│   ├── app/
│   │   ├── api/leads/route.ts   ← POST (save lead) + GET (admin list)
│   │   ├── page.tsx             ← Main calculator UI
│   │   ├── layout.tsx           ← Root layout + metadata
│   │   └── globals.css          ← CSS variables + animations
│   └── lib/
│       ├── solar.ts             ← City data + calculation logic
│       └── db.ts                ← Neon DB connection
├── scripts/
│   └── migrate.js               ← DB table creation
├── .env.local.example
├── vercel.json
└── package.json
```

---

## Customization

### Add/Edit Cities

Edit `src/lib/solar.ts` — each city has:

```ts
{
  name: "City Name",
  util: "UTIL_KEY",     // key into utilNames map
  rate: 0.128,          // $/kWh
  permit: 230,          // $ flat permit estimate
  labor: 1.04,          // labor multiplier (1.0 = base)
  tier: "premium",      // "premium" | "mid" | "value"
  sunHours: 5.2,        // peak sun hours/day
}
```

### Change Base Price per Watt

```ts
// src/lib/solar.ts
export const BASE_PPW = 3.05; // adjust to current market
```

### Add More Incentives

The `compute()` function returns a `seer` field for utility rebates.
Edit the conditional logic near the bottom of `compute()`.

---
