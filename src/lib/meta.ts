export const SITE_URL = "https://legiec.io";

const DEFAULT_TITLE = "Bartek Legięć | legiec.io";
const DEFAULT_DESCRIPTION =
  "Senior Product Engineer at Craft Docs, co‑founder of Bodging Bear and zium.app.";
const DEFAULT_IMAGE = {
  path: "/og-image.gif",
  alt: "A black and white head shot image of Bartek Legięć wearing a black and white floral shirt.",
};

const PROFILE_META = [
  { property: "profile:first_name", content: "Bartek" },
  { property: "profile:last_name", content: "Legięć" },
  { property: "profile:username", content: "bibixx" },
  { property: "profile:gender", content: "male" },
];

interface PageMeta {
  title?: string;
  description?: string;
  image?: { path: string; alt: string };
  type?: "profile" | "website" | "article";
}
export function pageMeta({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  image = DEFAULT_IMAGE,
  type = "profile",
}: PageMeta = {}) {
  const imageUrl = SITE_URL + image.path;

  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:image", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: image.alt },
    { property: "og:type", content: type },
    ...(type === "profile" ? PROFILE_META : []),
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:width", content: "1200" },
    { name: "twitter:image:height", content: "630" },
    { name: "twitter:image:alt", content: image.alt },
  ];
}

export const canonicalLink = (path: string) => ({
  rel: "canonical",
  href: SITE_URL + path,
});
