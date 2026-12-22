import { bindings, defineConfig, triggers } from "cf/config";
import * as entrypoint from "./src/server.ts" with { type: "cf-worker" };

export default defineConfig({
  accountId: "2c31eb6429b7b80f9dadc240dd343dcb",
  worker: {
    name: "legiec-io",
    entrypoint,
    compatibilityDate: "2026-12-17",
    compatibilityFlags: ["nodejs_compat"],
    domains: ["legiec.io"],
    workersDev: true,
    observability: { enabled: true },
    // Videos need byte ranges, see src/server/video.ts.
    assets: { runWorkerFirst: ["/spain.mp4", "/spain.webm"] },
    env: {
      ASSETS: bindings.assets(),
      LINKS: bindings.kv({ id: "41bb53919bbb46108f5b38947167170a" }),
      DATOCMS_API_TOKEN: bindings.secret(),
      REVALIDATE_SECRET: bindings.secret(),
    },
    // Refreshes the links in case a DatoCMS webhook got lost.
    triggers: [triggers.scheduled({ schedule: "0 * * * *" })],
  },
});
