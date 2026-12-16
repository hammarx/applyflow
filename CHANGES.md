# ApplyFlow fixes — what changed & how to commit

Unzip over your local `applyflow` repo (paths preserved), run `npm install`,
then commit in small steps below. Nothing here was pushed for you.

## What changed

1. **README** — live demo link at the top, CI badge, "Built by Osayn",
   screenshot placeholder (`docs/screenshot.png` — add a board screenshot there),
   project-structure section, test/lint commands, license note.
2. **Split `src/App.jsx`** (876 → ~320 lines) into:
   - `src/components/` — AppCard, AppForm, AppRow, ConfirmDelete, DetailPanel,
     KanbanColumn, Modal, ui (StatCard/StatusPill/PriorityDot)
   - `src/hooks/useToast.js`
   - `src/lib/` — constants, dates, filter, forms, storage, export, urls
   - `src/data/seed.js`
   Behaviour identical apart from the fixes below. Also removed the
   `setTimeout` default-status hack (proper state now).
3. **Tests + CI** — Vitest + Testing Library (11 tests: follow-up date logic,
   filtering/counts, URL safety, storage round-trip, CSV escaping, add-flow,
   demo clearing, unsafe-link rejection) and `.github/workflows/ci.yml`
   running lint + test + build on push/PR.
4. **Wishlist bug fixed** — new Wishlist entries have no applied date
   (field disabled, "Set when you apply"); moving to Applied defaults today.
5. **Demo data** — seed entries flagged `demo: true`, banner shown while any
   remain, "Clear sample data" removes only samples. **Export CSV/JSON**
   buttons in the footer.
6. **Housekeeping** — MIT `LICENSE`, package.json v1.0.0 + description/author/
   homepage/license, unused `@types/react*` removed (plain JSX).
7. **Safety/a11y** — job links normalised/validated (https added, `javascript:`
   rejected with inline error, detail view only renders safe links), contact
   emails become `mailto:` links, table rows keyboard-operable (Enter/Space).

## Verified

- `npm run lint` — 0 errors (1 pre-existing purity warning on the date label)
- `npm test` — 11/11 passed
- `npm run build` — succeeds

## Suggested small commit sequence

```bash
git add README.md LICENSE package.json
git commit -m "docs: link live demo, add author line and MIT license"

git add src/components src/hooks src/lib src/data src/App.jsx src/App.css
git commit -m "refactor: split App.jsx into components, hooks, lib and data"

git add src/lib/forms.js src/components/AppForm.jsx
git commit -m "fix: wishlist entries no longer get an applied date"

git add src/data/seed.js src/lib/filter.js src/lib/export.js src/App.jsx src/App.css
git commit -m "feat: label sample data, add clear-demo and CSV/JSON export"

git add src/lib/urls.js src/components/AppForm.jsx src/components/DetailPanel.jsx src/components/AppRow.jsx
git commit -m "fix: validate job links and make table rows keyboard-operable"

git add package.json package-lock.json vite.config.js src/test src/lib/lib.test.js src/components/App.test.jsx .github/workflows/ci.yml
git commit -m "test: add Vitest suite and CI workflow (lint, test, build)"

git push
```

Note: some files appear in more than one step because the zip is a snapshot —
if a `git add` finds nothing new, skip that commit. After pushing, also:
add the demo URL + topics (react, vite, job-tracker) in the repo About
sidebar, pin the repo, fill in your GitHub profile, and drop a real
screenshot at `docs/screenshot.png`.
