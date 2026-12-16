# ApplyFlow

A calm, editorial job application tracker. Keep every company, role, conversation, and follow-up in one place — from "wishlist" to "offer".

**▶ Live demo: https://hammarx.github.io/applyflow/**

![CI](https://github.com/hammarx/applyflow/actions/workflows/ci.yml/badge.svg) ![status](https://img.shields.io/badge/status-live-green) ![stack](https://img.shields.io/badge/stack-React%20%2B%20Vite-blue)

Built by Osayn.

![ApplyFlow board view](docs/screenshot.png)

> Screenshot placeholder: add a PNG of the board view at `docs/screenshot.png`
> (open the live demo, capture the board, save it there) and it will render above.

## What it does

- **Pipeline board** — drag and drop applications through Wishlist → Applied → Interview → Offer → Rejected.
- **Table view** — a dense overview of everything in the hunt, keyboard-operable rows.
- **Search and filters** — by company, role, location, notes, contact, status, or priority.
- **Follow-up reminders** — overdue, today, tomorrow, and upcoming dates are highlighted on every card.
- **Application details** — salary, validated job link, contact, notes, priority, quick status changes.
- **Dashboard stats** — total, active, interviews, offers, and an offer-rate bar.
- **Local-first storage** — data persists in the browser via `localStorage`; no account needed.
- **Sample data, clearly labelled** — first run seeds demo applications behind a banner with one-click removal.
- **Export** — download all applications as CSV or JSON from the footer.

## Stack

React 19 + Vite. Lucide icons. Custom CSS design system (no UI framework) with DM Sans and Instrument Serif.
Vitest + Testing Library for tests; GitHub Actions runs lint, tests, and build on every push.

## Project structure

```
src/
  components/   UI components (board, cards, form, detail panel, …)
  hooks/        reusable React hooks
  lib/          constants, dates, filtering, storage, export, URL helpers
  data/         seed/demo data
```

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run lint    # oxlint
npm test        # vitest
npm run build   # production build into dist/
```

The output in `dist/` can be deployed to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).

## Roadmap

- Backend API with authentication and server-side persistence (Node + MongoDB)
- CSV import
- Email reminders for follow-ups
- Interview note templates

## Why this project exists

Job hunting is a project of its own. ApplyFlow was built to replace scattered spreadsheets and notes with one quiet workspace that makes the next step obvious.

## License

MIT — see [LICENSE](LICENSE).
