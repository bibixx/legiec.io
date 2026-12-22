import type { Post } from "@/blog/posts";
import { cn } from "@/lib/utils";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  // The same on the server and in every browser.
  timeZone: "UTC",
});

interface PostMetaProps {
  post: Post;
  className?: string;
}
export const PostMeta = ({ post, className }: PostMetaProps) => (
  <p className={cn("-mb-2 text-base text-foreground/60", className)}>
    Posted on{" "}
    <time dateTime={post.date} className="italic">
      {dateFormat.format(new Date(post.date))}
    </time>
    <span aria-hidden className="px-2">
      •
    </span>
    <span className="inline-block">
      Reading time: <em>{post.readingMinutes} minutes</em>
    </span>
  </p>
);
