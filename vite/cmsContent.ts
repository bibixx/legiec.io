import type { Plugin } from "vite";
import {
  getContactMeans,
  getLandingContent,
  getSpeakerInfo,
  type CMSConfig,
} from "../src/lib/cms.ts";

const LOADERS: Record<string, (config: CMSConfig) => Promise<unknown>> = {
  "virtual:cms/contact": getContactMeans,
  "virtual:cms/landing": getLandingContent,
  "virtual:cms/speaker": getSpeakerInfo,
};

/**
 * Bakes page content from DatoCMS into the build. Pages change only on deploy,
 * and the deployed site has no endpoint that visitors could use to spend the
 * DatoCMS API quota.
 */
export function cmsContent(config: CMSConfig): Plugin {
  // Shared by the client and server builds, so both get the same content.
  const cache = new Map<string, Promise<unknown>>();

  return {
    name: "cms-content",
    resolveId(id) {
      return id in LOADERS ? `\0${id}` : undefined;
    },
    async load(resolvedId) {
      const id = resolvedId.slice(1);
      if (resolvedId[0] !== "\0" || !(id in LOADERS)) {
        return;
      }

      if (!config.token) {
        throw new Error("DATOCMS_API_TOKEN is not set");
      }

      if (!cache.has(id)) {
        cache.set(id, LOADERS[id](config));
      }

      return `export default ${JSON.stringify(await cache.get(id))};`;
    },
  };
}
