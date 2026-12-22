import handler from "@tanstack/react-start/server-entry";
import { refreshLinks } from "./server/links";
import { isVideo, serveVideo } from "./server/video";

export default {
  fetch: (request) =>
    isVideo(request) ? serveVideo(request) : handler.fetch(request),
  async scheduled() {
    await refreshLinks();
  },
} satisfies ExportedHandler<Env>;
