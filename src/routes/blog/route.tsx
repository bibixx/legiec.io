import { useLayoutEffect } from "react";
import { createFileRoute, Outlet } from "@tanstack/react-router";
import { enterBlogTheme } from "@/lib/blogTheme";

export const Route = createFileRoute("/blog")({
  // For the footer.
  loader: async () => (await import("virtual:cms/contact")).default,
  component: BlogLayout,
});

function BlogLayout() {
  useLayoutEffect(enterBlogTheme, []);

  return <Outlet />;
}
