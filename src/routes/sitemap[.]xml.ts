import { createFileRoute } from "@tanstack/react-router";
import { posts } from "@/blog/posts";
import { SITE_URL } from "@/lib/meta";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const paths = [
          "/",
          "/info",
          "/blog",
          ...posts.map(({ slug }) => `/blog/${slug}`),
        ];
        const urls = paths.map(
          (path) => `<url><loc>${SITE_URL}${path}</loc></url>`,
        );

        return new Response(
          `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>`,
          { headers: { "Content-Type": "application/xml; charset=utf-8" } },
        );
      },
    },
  },
});
