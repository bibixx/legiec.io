import { env } from "cloudflare:workers";
import { fetchAPI } from "@/lib/cms";

const LINKS_KEY = "links";
const PAGE_SIZE = 500;
// DatoCMS gives up on a webhook after 8 seconds.
const FETCH_TIMEOUT_MS = 6000;

const LINKS_QUERY = `
query Links($first: IntType!, $skip: IntType!) {
  allLinks(first: $first, skip: $skip, orderBy: id_ASC) {
    slug
    url
    active
  }
}
`;

interface Link {
  slug: string;
  url: string;
  active: boolean;
}

/**
 * Reads only the copy in KV. Visitors never trigger a DatoCMS request, so
 * unknown slugs can't use up its monthly API quota and links keep working when
 * it's down.
 */
export async function getActiveLink(slug: string) {
  const links = await env.LINKS.get<Link[]>(LINKS_KEY, "json");

  if (links == null) {
    throw new Error("Links have not been loaded into KV yet");
  }

  return links.find((link) => link.active && link.slug === slug);
}

/**
 * Copies all links from DatoCMS to KV. The webhook runs it on every change; the
 * cron trigger covers webhooks that got lost or finished out of order.
 */
export async function refreshLinks() {
  const links = await fetchAllLinks();

  // Throw rather than store an empty list, which would break every link.
  if (links.length === 0) {
    throw new Error("DatoCMS returned no links");
  }

  await env.LINKS.put(LINKS_KEY, JSON.stringify(links));
}

async function fetchAllLinks() {
  const config = {
    token: env.DATOCMS_API_TOKEN,
    includeDrafts: false,
  };
  const signal = AbortSignal.timeout(FETCH_TIMEOUT_MS);
  const links: Link[] = [];

  for (let skip = 0; ; skip += PAGE_SIZE) {
    const data = await fetchAPI(config, LINKS_QUERY, {
      variables: { first: PAGE_SIZE, skip },
      signal,
    });

    if (!Array.isArray(data?.allLinks)) {
      throw new Error("Failed to fetch links");
    }

    links.push(...data.allLinks.filter(isValidLink));

    if (data.allLinks.length < PAGE_SIZE) {
      return links;
    }
  }
}

// One broken record must not block updates to all the others.
function isValidLink(link: Link) {
  const isValid = Boolean(link.slug) && URL.canParse(link.url);
  if (!isValid) {
    console.error("Skipping invalid link", link);
  }

  return isValid;
}
