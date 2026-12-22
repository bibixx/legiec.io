import { Link } from "@tanstack/react-router";
import { MoonIcon, SunIcon } from "lucide-react";
import { toggleBlogTheme } from "@/lib/blogTheme";
import { cn } from "@/lib/utils";
import { WHITE_LINK_CLASS_NAME } from "./whiteLink";

interface BlogHeaderProps {
  /** Puts the header over a post's cover image instead of on a bar. */
  isOverlay?: boolean;
}
export const BlogHeader = ({ isOverlay = false }: BlogHeaderProps) => {
  // Articles have their own <h1>.
  const Title = isOverlay ? "p" : "h1";

  return (
    <header
      className={cn(
        "z-10 w-full text-white",
        isOverlay
          ? "absolute top-0 left-0 [text-shadow:0_0_0.5em_rgb(0_0_0/0.4)] [&_svg]:drop-shadow-[0_0_4px_rgb(0_0_0/0.4)]"
          : "relative mb-12 sm:mb-16 bg-[hsl(250_85%_58%)] shadow-[0_0.25rem_0.75rem_rgb(0_0_0/0.2)]",
      )}
    >
      <div className="container flex items-center justify-between gap-4 py-4 sm:py-6 max-sm:px-4">
        <Title className="font-display text-xl sm:text-3xl font-bold">
          <Link to="/" className={cn(WHITE_LINK_CLASS_NAME, "duration-160")}>
            Bartek Legięć
          </Link>{" "}
          <Link
            to="/blog"
            className={cn(
              WHITE_LINK_CLASS_NAME,
              "ml-0 duration-160 text-[0.66em] font-semibold italic text-white/70",
            )}
          >
            blog
          </Link>
        </Title>

        <button
          type="button"
          onClick={toggleBlogTheme}
          aria-label="Switch between light and dark theme"
          className="-mr-2 p-2 rounded-md outline-white cursor-pointer hover:bg-white/15 transition-colors duration-200"
        >
          <SunIcon aria-hidden className="size-5 dark:hidden" />
          <MoonIcon
            aria-hidden
            className="size-5 hidden rotate-[30deg] dark:block"
          />
        </button>
      </div>
    </header>
  );
};
