# squared-i website

Static-first company site built with [Astro](https://astro.build), React islands for the interactive bits, hosted on Cloudflare Workers.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:4321 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Build and run the Worker locally |
| `npm run deploy` | Build and deploy to Cloudflare |

## Layout

- `src/pages/*.astro` — routes (home, services, work, about, careers, contact)
- `src/layouts/Base.astro` — head/SEO, JSON-LD, site chrome, reveal/tilt script
- `src/components/` — `.astro` for static pieces, `.jsx` React islands for interactive ones
- `src/actions/index.ts` — `contact` action: Turnstile check, then email via Resend
- `src/lib/data.js` — all page content
- `cloudflare.config.ts` — Worker name, bindings and secrets

## Contact form setup

1. Copy `.dev.vars.example` to `.dev.vars` and `.env.example` to `.env` for local work (the defaults use Cloudflare's test Turnstile keys).
2. In production: `npx wrangler secret put RESEND_API_KEY` and `npx wrangler secret put TURNSTILE_SECRET_KEY`, and set `PUBLIC_TURNSTILE_SITE_KEY` as a build variable. Verify the sending domain in Resend.
3. Never commit keys.
