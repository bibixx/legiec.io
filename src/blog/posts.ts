import type { ComponentType } from "react";
import cssGridCover from "./css-grid-vol-1/cover.png?w=640;1080;1920;2496&format=webp&quality=80&as=srcset";
import cssGridOgImage from "./css-grid-vol-1/cover.png?w=1200&h=630&fit=cover&format=jpg&url";
import { Excerpt as CssGridExcerpt } from "./css-grid-vol-1/excerpt";
import hexoCover from "./hexo-is-it-any-good/cover.png?w=640;1080;1920;2560&format=webp&quality=80&as=srcset";
import hexoOgImage from "./hexo-is-it-any-good/cover.png?w=1200&h=630&fit=cover&format=jpg&url";
import { Excerpt as HexoExcerpt } from "./hexo-is-it-any-good/excerpt";
import shadowsCover from "./how-to-create-dynamic-shadows-in-css/cover.png?w=640;1080;1920;2560&format=webp&quality=80&as=srcset";
import shadowsOgImage from "./how-to-create-dynamic-shadows-in-css/cover.png?w=1200&h=630&fit=cover&format=jpg&url";
import { Excerpt as ShadowsExcerpt } from "./how-to-create-dynamic-shadows-in-css/excerpt";

export interface Post {
  slug: string;
  title: string;
  description: string;
  /** ISO 8601, in UTC. */
  date: string;
  readingMinutes: number;
  cover: {
    srcSet: string;
    ogImage: string;
    /** Fills the space around the image. */
    color: string;
    fit: "contain" | "cover";
  };
  Excerpt: ComponentType;
}

/**
 * Newest first. The article itself goes to `bodies.ts`, and its path to `pages`
 * in vite.config.ts.
 */
export const posts: Post[] = [
  {
    slug: "how-to-create-dynamic-shadows-in-css",
    title: "How to create dynamic shadows in CSS",
    description:
      "How to create a gradient shadow in CSS – one that plays nicely with a gradient background, an image or even a gif.",
    date: "2018-07-04T16:31:07.000Z",
    readingMinutes: 6,
    cover: {
      srcSet: shadowsCover,
      ogImage: shadowsOgImage,
      color: "#151515",
      fit: "cover",
    },
    Excerpt: ShadowsExcerpt,
  },
  {
    slug: "css-grid-vol-1",
    title: "CSS Grid vol. 1",
    description:
      "What CSS Grid is and how to use it: columns and rows, the fr unit, positioning elements and named areas.",
    date: "2018-06-10T13:13:11.000Z",
    readingMinutes: 10,
    cover: {
      srcSet: cssGridCover,
      ogImage: cssGridOgImage,
      color: "#A1C6E7",
      fit: "contain",
    },
    Excerpt: CssGridExcerpt,
  },
  {
    slug: "hexo-is-it-any-good",
    title: "Hexo – is it any good?",
    description:
      "Setting up a blog with Hexo: themes, plugins, configuration and writing posts.",
    date: "2018-06-06T20:00:00.000Z",
    readingMinutes: 5,
    cover: {
      srcSet: hexoCover,
      ogImage: hexoOgImage,
      color: "#172027",
      fit: "contain",
    },
    Excerpt: HexoExcerpt,
  },
];

export const findPost = (slug: string) =>
  posts.find((post) => post.slug === slug);
