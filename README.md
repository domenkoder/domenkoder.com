# domenkoder.com

Source code for my personal website.

## Built with

- [Astro](https://astro.build)
- [Tailwind CSS](https://tailwindcss.com)
- [Cloudflare Workers](https://workers.cloudflare.com)

## Project structure

- `src/pages/` — site pages and routes
- `src/components/` — shared interface components
- `src/i18n/ui.ts` — interface text and translations
- `src/worker.ts` — Cloudflare Worker entry point

Astro builds the static site into `dist/`. The Worker serves those assets, with its settings in `wrangler.toml`.
