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
- **Slides** are static HTML in `public/slides/<deck>/index.html`, served at `/slides/<deck>/`. CSS and JS are inline. Images, videos and fonts are files next to it, linked with relative paths. A file can't be larger than 25 MB, so convert big GIFs to MP4. Decks hosted elsewhere, for example in Figma, get a short link instead.

A page or a file in `public` takes precedence over a short link with the same name.

## Card colors

A card's **Background** in DatoCMS fills the area behind its title on hover, and all the time on touch screens. The site shows the color exactly as picked, so pick one that is already dark enough for the white title:

- **Dark artwork**: use the color at the bottom edge of the image, so the title looks like part of it.
- **Bright artwork**: use the same hue, darkened until its brightest RGB channel is about 80 (`#f0db4f` becomes `#524b1b`).
- **White artwork**: use a darkened accent color from the image (WarsawJS red `#f7302f` becomes `#8a1210`), because darkened white is just gray.

Without a color, the card shows a blurred and dimmed copy of its image. Like all page content, colors change on the next deploy.

## Deployment

Pushing to `main` deploys to production through Cloudflare Workers Builds.

Content from DatoCMS is baked in at build time. After editing it, start the "Cloudflare" build trigger in DatoCMS. It only starts by itself for scheduled publications.

`pnpm run deploy` deploys your local copy, including uncommitted changes, so you normally don't need it.

## Old blog

Redirect Rules on the `legiec.io` zone in Cloudflare permanently redirect the posts from blog.legiec.io to `/blog`. They need the proxied `blog` DNS record, which is only a placeholder.

## Old slides

Redirect Rules on the same zone permanently redirect slides.legiec.io to `/slides`, and its index to the homepage. They need the proxied `slides` DNS record, which is only a placeholder.
