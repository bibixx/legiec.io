import { useEffect } from "react";
import { useRouter } from "@tanstack/react-router";

const MATOMO_URL = "https://analytics.legiec.info";
const MATOMO_SITE_ID = "1";
// Keeps local and workers.dev visits out of the stats.
const TRACKED_HOSTNAME = "legiec.io";

declare global {
  interface Window {
    _paq?: unknown[][];
  }
}

let isInitialized = false;

export const Matomo = () => {
  const router = useRouter();

  useEffect(() => {
    if (window.location.hostname !== TRACKED_HOSTNAME) {
      return;
    }

    const paq = (window._paq ??= []);

    if (!isInitialized) {
      isInitialized = true;

      paq.push(
        ["trackPageView"],
        ["enableLinkTracking"],
        ["setTrackerUrl", `${MATOMO_URL}/matomo.php`],
        ["setSiteId", MATOMO_SITE_ID],
      );

      const $script = document.createElement("script");
      $script.async = true;
      $script.src = `${MATOMO_URL}/matomo.js`;
      document.head.appendChild($script);
    }

    return router.subscribe("onRendered", ({ fromLocation, toLocation }) => {
      if (
        fromLocation == null ||
        fromLocation.pathname === toLocation.pathname
      ) {
        return;
      }

      // Matomo replaces `window._paq` once its script loads.
      window._paq?.push(
        ["setReferrerUrl", fromLocation.pathname],
        ["setCustomUrl", toLocation.pathname],
        ["setDocumentTitle", document.title],
        ["trackPageView"],
      );
    });
  }, [router]);

  return null;
};
