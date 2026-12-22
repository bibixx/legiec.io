import { unstable_cache } from "next/cache";
import { fetchAPI } from "./cms";

export const LINKS_CACHE_TAG = "links";

const PAGE_SIZE = 500;
const ONE_HOUR = 60 * 60;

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

// All links share one cache entry, so requests for unknown slugs never reach
// DatoCMS and can't use up its monthly API quota. The webhook clears the entry
// on every change; the hourly revalidation covers webhooks that got lost.
const getAllLinks = unstable_cache(
  async () => {
    const links: Link[] = [];

    while (true) {
      const data = await fetchAPI(LINKS_QUERY, {
        variables: { first: PAGE_SIZE, skip: links.length },
        cache: "no-store",
      });

      // Throw rather than cache an empty list, which would break every link.
      if (!Array.isArray(data?.allLinks)) {
        throw new Error("Failed to fetch links");
      }

      links.push(...data.allLinks);

      if (data.allLinks.length < PAGE_SIZE) {
        return links;
      }
    }
  },
  ["links"],
  { tags: [LINKS_CACHE_TAG], revalidate: ONE_HOUR }
);

export async function getActiveLink(slug: string) {
  const links = await getAllLinks();
  return links.find((link) => link.active && link.slug === slug);
}
