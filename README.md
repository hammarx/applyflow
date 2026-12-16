# ApplyFlow

A calm, editorial job application tracker. Keep every company, role, conversation, and follow-up in one place — from "wishlist" to "offer".

![status](https://img.shields.io/badge/status-live-green) ![stack](https://img.shields.io/badge/stack-React%20%2B%20Vite-blue)

## What it does

- **Pipeline board** — drag and drop applications through Wishlist → Applied → Interview → Offer → Rejected.
- **Table view** — a dense, sortable-by-eye overview of everything in the hunt.
- **Search and filters** — by company, role, location, notes, contact, status, or priority.
- **Follow-up reminders** — overdue, today, tomorrow, and upcoming dates are highlighted on every card.
- **Application details** — salary, job link, contact, notes, priority, quick status changes.
- **Dashboard stats** — total, active, interviews, offers, and an offer-rate bar.
- **Local-first storage** — data persists in the browser via `localStorage`; no account needed.

## Stack

React 19 + Vite. Lucide icons. Custom CSS design system (no UI framework) with DM Sans and Instrument Serif.

## Run locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

The output is in `dist/` and can be deployed to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Roadmap

- Backend API with authentication and server-side persistence (Node + MongoDB)
- CSV export and import
- Email reminders for follow-ups
- Interview note templates

## Why this project exists

Job hunting is a project of its own. ApplyFlow was built to replace scattered spreadsheets and notes with one quiet workspace that makes the next step obvious.
