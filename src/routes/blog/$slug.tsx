import { useRef } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { bodies } from "@/blog/bodies";
import { findPost, posts, type Post } from "@/blog/posts";
import styles from "@/components/blog/Article.module.css";
import { BlogFooter } from "@/components/blog/BlogFooter";
import { BlogHeader } from "@/components/blog/BlogHeader";
import { Cover } from "@/components/blog/Cover";
import { PostMeta } from "@/components/blog/PostMeta";
import prose from "@/components/blog/Prose.module.css";
import { useScrollProgress } from "@/components/blog/useScrollProgress";
import { canonicalLink, pageMeta } from "@/lib/meta";
import { cn } from "@/lib/utils";

const MORE_ARTICLES_COUNT = 3;

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    if (findPost(params.slug) == null) {
      throw notFound();
    }
  },
  head: ({ params }) => {
    const post = findPost(params.slug);
    if (post == null) {
      return {};
    }

    return {
      meta: [
        ...pageMeta({
          title: `${post.title} • Bartek Legięć`,
          description: post.description,
          image: { path: post.cover.ogImage, alt: "" },
          type: "article",
        }),
        { property: "article:published_time", content: post.date },
      ],
      links: [canonicalLink(`/blog/${post.slug}`)],
    };
  },
  component: PostPage,
});

function PostPage() {
  const { slug } = Route.useParams();
  const post = findPost(slug);

  // The key restarts the scroll animation when going to another article.
  return post && <Article key={slug} post={post} />;
}

const Article = ({ post }: { post: Post }) => {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref);

  const Body = bodies[post.slug];
  const morePosts = posts
    .filter(({ slug }) => slug !== post.slug)
    .slice(0, MORE_ARTICLES_COUNT);

  return (
    // `isolate` keeps the cover above the page background, and `flow-root` keeps
    // the article's top margin inside.
    <div className="relative isolate flow-root">
      <BlogHeader isOverlay />
      <Cover
        post={post}
        sizes="100vw"
        priority
        className="absolute inset-x-0 top-0 -z-10 h-svh"
      />

      <main>
        <article ref={ref} className={styles.article}>
          <h1 className={styles.title}>
            <span className={styles.titleStrips}>
              <span className={styles.titleText}>{post.title}</span>
            </span>
          </h1>
          <div className={cn(styles.body, prose.prose, "mt-3")}>
            <PostMeta post={post} />
            <Body />
          </div>
        </article>
      </main>

      <nav
        aria-labelledby="more-articles"
        className="relative bg-background pt-12 pb-20"
      >
        <div className="container max-w-5xl! max-sm:px-5">
          <h2
            id="more-articles"
            className="font-display text-3xl font-bold mb-4"
          >
            More articles
          </h2>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {morePosts.map((other) => (
              <li key={other.slug}>
                <PostCard post={other} />
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <BlogFooter />
    </div>
  );
};

const PostCard = ({ post }: { post: Post }) => (
  <Link
    to="/blog/$slug"
    params={{ slug: post.slug }}
    className="flex h-full flex-col overflow-hidden rounded-xl bg-card text-card-foreground shadow-[0_0_0.75rem_rgb(0_0_0/0.2)] transition-[translate,box-shadow] duration-200 ease-in-out hover:shadow-[0_0.33rem_2rem_rgb(0_0_0/0.25)] motion-safe:hover:-translate-y-1.5"
  >
    <Cover
      post={post}
      sizes="(min-width: 40rem) 33vw, 100vw"
      className="aspect-video"
    />
    <div className="flex flex-1 flex-col justify-between gap-2 p-4">
      <p className="font-display text-xl font-bold leading-tight">
        {post.title}
      </p>
      <p className="text-sm text-card-foreground/60">
        Reading time: <em>{post.readingMinutes} minutes</em>
      </p>
    </div>
  </Link>
);
