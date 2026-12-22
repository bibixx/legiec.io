import { getRouteApi, Link } from "@tanstack/react-router";
import { Contact } from "@/components/landing/contact/Contact";
import { cn } from "@/lib/utils";
import { WHITE_LINK_CLASS_NAME } from "./whiteLink";

const blogRoute = getRouteApi("/blog");

const LINK_CLASS_NAME = cn(
  WHITE_LINK_CLASS_NAME,
  "underline underline-offset-2",
);

export const BlogFooter = () => {
  const contactMeans = blogRoute.useLoaderData();

  return (
    <footer className="relative bg-[hsl(250_85%_58%)] text-white">
      <div className="container max-sm:px-5 py-12 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-bold">
            I chat{" "}
            <span className="text-[0.66em] font-semibold italic text-white/70">
              at
            </span>
          </h2>
          <div className="flex flex-wrap gap-5">
            <Contact
              contactMeans={contactMeans}
              className="w-8 sm:w-10 text-white opacity-80 outline-white"
            />
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-x-12 gap-y-4 border-t border-white/25 pt-6 text-sm">
          <span>© Bartek Legięć</span>
          <nav aria-label="Footer" className="flex gap-6">
            <Link to="/" className={LINK_CLASS_NAME}>
              legiec.io
            </Link>
            <Link to="/blog" className={LINK_CLASS_NAME}>
              Blog
            </Link>
            <Link to="/info" className={LINK_CLASS_NAME}>
              Speaker info
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};
