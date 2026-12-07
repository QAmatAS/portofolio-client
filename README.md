# Portfolio — Frontend

A minimalist company/studio portfolio built with React, TypeScript, Vite, and Tailwind CSS v4:
off-white canvas, oversized sans-serif type, an editorial project list, and numbered services.

The API lives in a separate repository and is deployed to Vercel as an Express app.

## Local development

```bash
npm install
npm run dev
```

- Site: http://localhost:5173
- Contact form: proxies `/api` to `http://localhost:4000`, so run the API repo locally too
  (or set `VITE_API_URL` to a deployed API URL in `.env`).

Copy `.env.example` to `.env` if you need to override the API location.

## Customize

- `src/data/content.ts` — name, headline, tagline, services, projects (including case-study copy), about, socials, email.
- `src/pages/ProjectDetail.tsx` — layout of each project case study.
- `src/components/Hero.tsx` — replace the featured-project image / copy.
- `src/components/About.tsx` — replace the portrait placeholder with your photo.
- `src/index.css` — the palette and fonts live in the `@theme` block.
- `index.html` — title, meta description, favicon.

## Project pages

Each row in **Recent projects** links to `/work/:slug`, rendered by `src/pages/ProjectDetail.tsx`.
Case-study content lives on each project in `src/data/content.ts`:

```ts
{
  slug: 'ledger',
  title: 'Ledger',
  // …summary fields…
  role, timeline, team, stack,
  context, approach: [{ title, body }],
  outcome, metrics: [{ value, label }],
  quote: { text, name, role },
}
```

`vercel.json` rewrites `/work/*` to `index.html` so direct links (and refreshes) work on Vercel.

## Deploy to Vercel

1. Import this repository at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Vite** (auto-detected). Build command `npm run build`, output `dist`.
3. Add an environment variable:
   - `VITE_API_URL` = your API deployment URL, e.g. `https://portofolio-api.vercel.app`
4. Deploy, then add your custom domain under **Settings → Domains**.

`VITE_API_URL` is read at **build time**, so redeploy after changing it.

## Scripts

| Script            | What it does                          |
| ----------------- | ------------------------------------- |
| `npm run dev`     | Vite dev server with hot reload       |
| `npm run build`   | Type-check and build to `dist/`       |
| `npm run preview` | Preview the production build          |
| `npm run lint`    | Lint with oxlint                      |
