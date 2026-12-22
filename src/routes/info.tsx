import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeftIcon, DownloadIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Bios } from "@/components/info/Bios";
import { CopyButton } from "@/components/info/CopyButton";
import { blurPlaceholder } from "@/lib/blurPlaceholder";
import type { SpeakerPhoto } from "@/lib/cms";
import { canonicalLink, pageMeta } from "@/lib/meta";

export const Route = createFileRoute("/info")({
  loader: async () => {
    const { default: info } = await import("virtual:cms/speaker");
    if (info == null) {
      throw notFound();
    }

    return info;
  },
  head: ({ loaderData: info }) => ({
    meta: pageMeta({
      title: `${info?.name ?? "Bartek Legięć"} • Speaker Info`,
      description: info?.bios[0]?.short,
    }),
    links: [canonicalLink("/info")],
  }),
  component: SpeakerInfoPage,
});

function SpeakerInfoPage() {
  const info = Route.useLoaderData();

  return (
    <main className="container mx-auto py-8 sm:py-16">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground/50 hover:text-foreground focus-visible:text-foreground transition-colors duration-200 rounded-xs"
      >
        <ArrowLeftIcon aria-hidden className="size-4" />
        legiec.io
      </Link>

      <h1 className="font-display font-bold text-4xl sm:text-6xl mt-10 sm:mt-14 mb-10 sm:mb-14">
        {info.name}{" "}
        <span className="block sm:inline text-[0.5em] text-foreground/50 italic font-semibold">
          speaker info
        </span>
      </h1>

      <div className="grid gap-14 lg:gap-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start">
        <section
          aria-label="Photos"
          className="grid gap-6 max-lg:max-w-md lg:sticky lg:top-16"
        >
          {info.photos.map((photo, i) => (
            <Photo
              key={photo.id}
              photo={photo}
              name={info.name}
              index={i}
              priority={i === 0}
            />
          ))}
        </section>

        <div className="grid gap-16 min-w-0">
          <Bios bios={info.bios} />

          {info.socials.length > 0 && (
            <section>
              <h2 className="font-display font-bold text-2xl sm:text-3xl mb-4">
                Socials
              </h2>
              <ul className="divide-y divide-border border-y border-border">
                {info.socials.map((social) => (
                  <li key={social.id} className="flex items-center gap-4 py-2">
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener"
                      className="group flex flex-1 min-w-0 items-center gap-4 py-2 rounded-xs"
                    >
                      <span
                        aria-hidden
                        className="size-5 shrink-0 text-foreground/50 group-hover:text-foreground transition-colors duration-200 [&_svg]:size-full [&_svg]:fill-current"
                        dangerouslySetInnerHTML={{ __html: social.icon }}
                      />
                      <span className="min-w-0 sm:flex sm:flex-1 sm:items-baseline sm:gap-4">
                        <span className="block font-medium sm:w-48 sm:shrink-0">
                          {social.alt}
                        </span>
                        <span className="block truncate text-sm sm:text-base text-foreground/60 group-hover:text-link-hover transition-colors duration-200">
                          {formatUrl(social.url)}
                        </span>
                      </span>
                    </a>
                    <CopyButton
                      text={social.url}
                      label={`Copy ${social.alt} link`}
                      iconOnly
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

interface PhotoProps {
  photo: SpeakerPhoto;
  name: string;
  index: number;
  priority: boolean;
}
const Photo = ({ photo, name, index, priority }: PhotoProps) => {
  const { src, srcSet, width, height, alt, base64 } = photo.responsiveImage;

  return (
    <figure>
      <img
        // Before `src`, because Safari starts loading as soon as `src` is set.
        loading={priority ? "eager" : "lazy"}
        sizes="(min-width: 1024px) 40vw, 448px"
        srcSet={srcSet}
        src={src}
        width={width}
        height={height}
        alt={alt ?? name}
        style={blurPlaceholder(base64)}
        className="w-full h-auto rounded-xl"
      />
      <figcaption className="mt-4">
        <Button variant="secondary" asChild>
          <a href={getDownloadUrl(photo.url, name, index)}>
            <DownloadIcon aria-hidden className="size-4 mr-2" />
            Download photo
          </a>
        </Button>
      </figcaption>
    </figure>
  );
};

// `dl` makes the DatoCMS CDN send the file as an attachment with this name.
function getDownloadUrl(photoUrl: string, name: string, index: number) {
  const url = new URL(photoUrl);
  const extension = url.pathname.split(".").pop();
  const suffix = index === 0 ? "" : `-${index + 1}`;

  url.searchParams.set("dl", `${name}${suffix}.${extension}`);
  return url.toString();
}

const formatUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
