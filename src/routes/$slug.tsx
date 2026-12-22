import { createFileRoute, notFound } from "@tanstack/react-router";
import { getActiveLink } from "@/server/links";

export const Route = createFileRoute("/$slug")({
  server: {
    handlers: {
      GET: async ({ params, next }) => {
        const link = await getActiveLink(params.slug);

        if (link == null) {
          return next();
        }

        return new Response(null, {
          // Temporary, because browsers would keep a permanent redirect even
          // after the link changes in the CMS.
          status: 307,
          headers: {
            // Headers can't hold non-ASCII characters; `href` encodes them.
            Location: new URL(link.url).href,
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
  // Only unknown slugs get here. The handler's `next()` needs a component.
  loader: () => {
    throw notFound();
  },
  component: () => null,
});
