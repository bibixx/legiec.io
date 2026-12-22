import type { CSSProperties } from "react";

/**
 * Shows a tiny blurred preview behind an image until it loads. `padding-box`
 * keeps it from showing through translucent borders.
 */
export const blurPlaceholder = (dataUrl?: string): CSSProperties | undefined =>
  dataUrl
    ? { background: `url("${dataUrl}") center / cover no-repeat padding-box` }
    : undefined;
