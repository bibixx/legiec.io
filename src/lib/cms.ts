const API_URL = "https://graphql.datocms.com";

export interface CMSConfig {
  token: string;
  includeDrafts: boolean;
}

const responsiveImageFragment = `
  fragment responsiveImageFragment on ResponsiveImage {
    alt
    src
    height
    width
    base64
  }
`;

interface FetchAPIOptions {
  variables?: Record<string, unknown>;
  signal?: AbortSignal;
}
export async function fetchAPI(
  config: CMSConfig,
  query: string,
  { variables, signal }: FetchAPIOptions = {},
) {
  // The nonce skips DatoCMS's own CDN, which can lag behind a publish.
  const url = new URL(API_URL);
  url.searchParams.set("nonce", Date.now().toString());

  const headers = new Headers();
  headers.append("Content-Type", "application/json");
  headers.append("Authorization", `Bearer ${config.token}`);

  if (config.includeDrafts) {
    headers.append("X-Include-Drafts", "true");
  }

  const res = await fetch(url, {
    method: "POST",
    headers,
    body: JSON.stringify({ query, variables }),
    signal,
  });

  if (!res.ok) {
    throw new Error(`DatoCMS responded with ${res.status}`);
  }

  const json: any = await res.json();
  if (json.errors) {
    console.error(json.errors);
    throw new Error("Failed to fetch API");
  }

  return json.data;
}

const SECTIONS_QUERY = `
{
  hero {
    heading
    subheading
  }
  allSections {
    id
    verb
    adjective
    cards {
      id
      image {
        responsiveImage(imgixParams: {fm: jpg, h: 512 }) {
          ...responsiveImageFragment
        }
      }
      title
      titleBlock {
        __typename
        ... on ProjectTitleRecord {
          subtitle
        }
        ... on TalkTitleRecord {
          date
          location
        }
        ... on TeachTitleRecord {
          location
        }
      }
      url
      background {
        hex
      }
      actions {
				asset {
          url
          format
        }
        icon
        id
        tooltip
        url
      }
    }
  }
  contact {
    means {
      id
      alt
      icon
      url
    }
  }
}

${responsiveImageFragment}
`;

export interface ResponsiveImage {
  src: string;
  height: number;
  width: number;
  base64?: string;
  alt?: string;
}

export interface CardAction {
  id: string;
  icon: "Github" | "Youtube" | "File" | "Craft" | "Book";
  url?: string;
  asset?: {
    url: string;
    format: string;
  };
  tooltip?: string;
}

export type TitleBlock =
  | { __typename: "ProjectTitleRecord"; subtitle?: string }
  | {
      __typename: "TalkTitleRecord";
      date?: string;
      location?: string;
    }
  | {
      __typename: "TeachTitleRecord";
      location?: string;
    }
  | {
      __typename: "ArticleTitleRecord";
    };

export interface Card {
  id: string;
  title: string;
  titleBlock: TitleBlock;
  url: string;
  image: {
    responsiveImage: ResponsiveImage;
  };
  actions?: CardAction[];
  background?: {
    hex: string;
  };
}

export interface Section {
  id: string;
  verb: string;
  adjective: string;
  cards: Card[];
}

export interface ContactMeans {
  id: string;
  alt: string;
  icon: string;
  url: string;
}

export interface Hero {
  heading: string;
  subheading: string;
}

export interface LandingContent {
  sections: Section[];
  contactMeans: ContactMeans[];
  hero: Hero;
}

export async function getLandingContent(
  config: CMSConfig,
): Promise<LandingContent> {
  const data = await fetchAPI(config, SECTIONS_QUERY);

  const contactMeans = (data?.contact?.means ?? []) as ContactMeans[];
  const sections = (data?.allSections ?? []) as Section[];
  const hero = data?.hero as Hero;

  return {
    hero,
    sections,
    contactMeans,
  };
}

const CONTACT_QUERY = `
{
  contact {
    means {
      id
      alt
      icon
      url
    }
  }
}
`;

export async function getContactMeans(
  config: CMSConfig,
): Promise<ContactMeans[]> {
  const data = await fetchAPI(config, CONTACT_QUERY);

  return (data?.contact?.means ?? []) as ContactMeans[];
}

const SPEAKER_INFO_QUERY = `
{
  speakerInfo {
    name
    bios {
      id
      language
      short
      full
    }
    photos {
      id
      url
      responsiveImage(imgixParams: {fm: jpg, w: 1200 }) {
        ...responsiveImageFragment
        srcSet
      }
    }
    socials {
      id
      alt
      icon
      url
    }
  }
}

${responsiveImageFragment}
`;

export interface SpeakerBio {
  id: string;
  language: "en" | "pl";
  short: string;
  full: string;
}

export interface SpeakerPhoto {
  id: string;
  url: string;
  responsiveImage: ResponsiveImage & { srcSet: string };
}

export interface SpeakerInfo {
  name: string;
  bios: SpeakerBio[];
  photos: SpeakerPhoto[];
  socials: ContactMeans[];
}

export async function getSpeakerInfo(
  config: CMSConfig,
): Promise<SpeakerInfo | null> {
  const data = await fetchAPI(config, SPEAKER_INFO_QUERY);

  return (data?.speakerInfo ?? null) as SpeakerInfo | null;
}
