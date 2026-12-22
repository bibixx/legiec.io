import { env } from "cloudflare:workers";

// Keep in sync with `runWorkerFirst` in cloudflare.config.ts.
const VIDEO_PATHS = ["/spain.mp4", "/spain.webm"];

export const isVideo = (request: Request) =>
  VIDEO_PATHS.includes(new URL(request.url).pathname);

/**
 * Safari only plays videos from servers that support byte ranges, which
 * Cloudflare's static assets don't.
 * https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/#range-requests
 */
export async function serveVideo(request: Request) {
  const response = await env.ASSETS.fetch(request);
  if (response.status !== 200) {
    return response;
  }

  const headers = new Headers(response.headers);
  headers.set("Accept-Ranges", "bytes");

  const rangeHeader = request.headers.get("range");
  if (request.method !== "GET" || rangeHeader == null) {
    return new Response(response.body, { headers });
  }

  const file = await response.arrayBuffer();
  const range = parseRange(rangeHeader, file.byteLength);

  // Servers may ignore ranges they don't support, such as multiple ones.
  if (range == null) {
    return new Response(file, { headers });
  }

  if (range.start > range.end) {
    headers.set("Content-Range", `bytes */${file.byteLength}`);
    return new Response(null, { status: 416, headers });
  }

  headers.set(
    "Content-Range",
    `bytes ${range.start}-${range.end}/${file.byteLength}`,
  );
  return new Response(file.slice(range.start, range.end + 1), {
    status: 206,
    headers,
  });
}

/** Returns inclusive bounds; `start > end` means nothing can be served. */
function parseRange(header: string, size: number) {
  const match = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (match == null || (match[1] === "" && match[2] === "")) {
    return null;
  }

  // "-500" means the last 500 bytes.
  if (match[1] === "") {
    return { start: Math.max(0, size - Number(match[2])), end: size - 1 };
  }

  return {
    start: Number(match[1]),
    end: match[2] === "" ? size - 1 : Math.min(Number(match[2]), size - 1),
  };
}
