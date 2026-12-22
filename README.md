# legiec.io

TanStack Start on Cloudflare Workers, with content from DatoCMS.

## Development

Put `DATOCMS_API_TOKEN` and `REVALIDATE_SECRET` in `.env.local`, then:

```bash
pnpm install
pnpm typegen # types for the Cloudflare bindings
pnpm dev
```

Short links read from a local KV store, which starts empty. Fill it with:

```bash
curl -X POST -H "Authorization: Bearer $REVALIDATE_SECRET" <dev server URL>/api/revalidate
```

## How content gets to the site

- **Pages** are prerendered. Their DatoCMS content is fetched at build time (`vite/cmsContent.ts`), so changes need a deploy.
- **Short links** are read from KV and never from DatoCMS (`src/server/links.ts`). A DatoCMS webhook calls `/api/revalidate`, which copies all links to KV. A cron trigger does the same every hour, in case a webhook got lost. Changes can take about a minute to show up everywhere.

- **Blog posts** are components in `src/blog`. To add one, create a directory with `post.tsx`, `excerpt.tsx` and a cover, then list it in `posts.ts`, `bodies.ts` and `pages` in `vite.config.ts`.

A page or a file in `public` takes precedence over a short link with the same name.

## Deployment

```bash
pnpm run deploy
```

## Old blog

Redirect Rules on the `legiec.io` zone in Cloudflare permanently redirect the posts from blog.legiec.io to `/blog`. They need the proxied `blog` DNS record, which is only a placeholder.
