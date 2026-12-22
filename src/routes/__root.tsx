import type { ReactNode } from "react";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { Matomo } from "@/components/Matomo";
import { Noise } from "@/components/Noise/Noise";
import { NotFound } from "@/components/NotFound";
import { TooltipProvider } from "@/components/ui/tooltip";
import { BLOG_THEME_SCRIPT } from "@/lib/blogTheme";
import { pageMeta } from "@/lib/meta";
import clashDisplayUrl from "@/styles/fonts/ClashDisplay-Variable.woff2?url";
import interUrl from "@/styles/fonts/InterVariable.woff2?url";
import interItalicUrl from "@/styles/fonts/InterVariable-Italic.woff2?url";
import globalsUrl from "@/styles/globals.css?url";

const NO_NOISE_SCRIPT = /* js */ `
if (/firefox|fxios/i.test(navigator.userAgent)) {
  document.documentElement.setAttribute("data-no-noise","true");
}
`;

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      ...pageMeta(),
    ],
    links: [
      ...[clashDisplayUrl, interUrl, interItalicUrl].map((href) => ({
        rel: "preload",
        href,
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
      })),
      { rel: "stylesheet", href: globalsUrl },
      { rel: "icon", href: "/favicon.png", sizes: "64x64", type: "image/png" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: Document,
  component: Outlet,
  notFoundComponent: NotFound,
});

function Document({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_NOISE_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: BLOG_THEME_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        <TooltipProvider>{children}</TooltipProvider>
        <Noise />
        <Matomo />
        <Scripts />
      </body>
    </html>
  );
}
