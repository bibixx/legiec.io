import { cloudflare } from "@cloudflare/vite-plugin";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";
import { imagetools } from "vite-imagetools";
import { cmsContent } from "./vite/cmsContent.ts";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "DATOCMS_");

  return {
    resolve: { tsconfigPaths: true },
    plugins: [
      cmsContent({
        token: env.DATOCMS_API_TOKEN,
        includeDrafts: env.DATOCMS_USE_PREVIEW === "true",
      }),
      imagetools(),
      tailwindcss(),
      cloudflare({ viteEnvironment: { name: "ssr" } }),
      tanstackStart({
        pages: [
          { path: "/" },
          { path: "/info" },
          { path: "/dupa" },
          { path: "/blog" },
          { path: "/blog/how-to-create-dynamic-shadows-in-css" },
          { path: "/blog/css-grid-vol-1" },
          { path: "/blog/hexo-is-it-any-good" },
        ],
        prerender: {
          enabled: true,
          // Emit /info.html, so that /info is served without a redirect.
          autoSubfolderIndex: false,
          autoStaticPathsDiscovery: false,
          // Pages link to short links, which must not be prerendered.
          crawlLinks: false,
          failOnError: true,
        },
      }),
      react(),
    ],
  };
});
