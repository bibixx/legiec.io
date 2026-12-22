import type { Post } from "@/blog/posts";
import { cn } from "@/lib/utils";

interface CoverProps {
  post: Post;
  sizes: string;
  priority?: boolean;
  className?: string;
}
export const Cover = ({
  post,
  sizes,
  priority = false,
  className,
}: CoverProps) => (
  <div
    className={cn("overflow-hidden", className)}
    style={{ backgroundColor: post.cover.color }}
  >
    <img
      loading={priority ? "eager" : "lazy"}
      sizes={sizes}
      srcSet={post.cover.srcSet}
      alt=""
      className={cn(
        "size-full",
        post.cover.fit === "cover" ? "object-cover" : "object-contain",
      )}
    />
  </div>
);
