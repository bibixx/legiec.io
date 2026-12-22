import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { LINKS_CACHE_TAG } from "@/lib/links";

// Called by the DatoCMS webhook whenever a link changes.
export async function POST(request: Request) {
  if (!isAuthorized(request.headers.get("authorization"))) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  revalidateTag(LINKS_CACHE_TAG);

  return Response.json({ revalidated: true });
}

function isAuthorized(header: string | null) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || header == null) {
    return false;
  }

  const expected = Buffer.from(`Bearer ${secret}`);
  const actual = Buffer.from(header);

  return expected.length === actual.length && timingSafeEqual(expected, actual);
}
