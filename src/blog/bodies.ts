import type { ComponentType } from "react";
import { Body as CssGrid } from "./css-grid-vol-1/post";
import { Body as Hexo } from "./hexo-is-it-any-good/post";
import { Body as Shadows } from "./how-to-create-dynamic-shadows-in-css/post";

// Separate from `posts.ts`, so that the blog index doesn't load every article.
export const bodies: Record<string, ComponentType> = {
  "how-to-create-dynamic-shadows-in-css": Shadows,
  "css-grid-vol-1": CssGrid,
  "hexo-is-it-any-good": Hexo,
};
