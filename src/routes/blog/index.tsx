import { createFileRoute, Link } from "@tanstack/react-router";
import { posts, type Post } from "@/blog/posts";
import { BlogFooter } from "@/components/blog/BlogFooter";
import { BlogHeader } from "@/components/blog/BlogHeader";
import { Cover } from "@/components/blog/Cover";
import { PostMeta } from "@/components/blog/PostMeta";
import prose from "@/components/blog/Prose.module.css";
import { canonicalLink, pageMeta } from "@/lib/meta";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: pageMeta({
      title: "Blog • Bartek Legięć",
      description: "Articles by Bartek Legięć about CSS and web development.",
      type: "website",
    }),
    links: [canonicalLink("/blog")],
  }),
  component: Blog,
});

function Blog() {
  return (
    <div className="flex min-h-dvh flex-col">
      <BlogHeader />
      <main className="container grid flex-1 content-start gap-16 sm:gap-20 pb-20 max-sm:px-5">
        {posts.map((post, i) => (
          <PostPreview key={post.slug} post={post} priority={i === 0} />
        ))}
      </main>
      <BlogFooter />
    </div>
  );
}

const PostPreview = ({ post, priority }: { post: Post; priority: boolean }) => (
  <article className="grid gap-6 lg:grid-cols-[2fr_1fr] lg:gap-12">
    <Link
      to="/blog/$slug"
      params={{ slug: post.slug }}
      // The title links to the same page.
      aria-hidden
      tabIndex={-1}
      className="group block lg:order-last"
    >
      <Cover
        post={post}
        sizes="(min-width: 64rem) 33vw, 100vw"
        priority={priority}
        className="h-56 sm:h-80 lg:h-full lg:min-h-64 rounded-xl [&_img]:transition-transform [&_img]:duration-200 [&_img]:ease-out motion-safe:group-hover:[&_img]:scale-105"
      />
    </Link>

    <div className={cn(prose.prose, "min-w-0")}>
      <h2 className="mt-0! text-3xl! sm:text-5xl!">
        <Link to="/blog/$slug" params={{ slug: post.slug }}>
          {post.title}
        </Link>
      </h2>
      <PostMeta post={post} className="mt-3!" />
      <post.Excerpt />
      <p>
        <Link
          to="/blog/$slug"
          params={{ slug: post.slug }}
          aria-label={`Read more: ${post.title}`}
        >
          Read more
        </Link>
      </p>
    </div>
  </article>
);
