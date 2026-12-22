import { timingSafeEqual } from "node:crypto";
import { env } from "cloudflare:workers";
import { createFileRoute } from "@tanstack/react-router";
import { refreshLinks } from "@/server/links";

// Called by the DatoCMS webhook whenever a link changes.
export const Route = createFileRoute("/api/revalidate")({
  server: {
    handlers: {
      ANY: () => new Response(null, { status: 405, headers: { Allow: "POST" } }),
      POST: async ({ request }) => {
        if (!isAuthorized(request.headers.get("authorization"))) {
          return Response.json({ error: "Unauthorized" }, { status: 401 });
        }

        try {
          await refreshLinks();
        } catch (error) {
          // A failed status makes DatoCMS retry the webhook.
          console.error(error);
          return Response.json({ error: "Refresh failed" }, { status: 500 });
        }

        return Response.json({ revalidated: true });
      },
    },
  },
});

function isAuthorized(header: string | null) {
  const secret = env.REVALIDATE_SECRET;
  if (!secret || header == null) {
    return false;
  }

  const expected = Buffer.from(`Bearer ${secret}`);
  const actual = Buffer.from(header);

  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
