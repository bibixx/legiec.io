import type { CSSProperties } from "react";

/** Shows a tiny blurred preview behind an image until it loads. */
export const blurPlaceholder = (dataUrl?: string): CSSProperties | undefined =>
  dataUrl
    ? { background: `url("${dataUrl}") center / cover no-repeat` }
    : undefined;
