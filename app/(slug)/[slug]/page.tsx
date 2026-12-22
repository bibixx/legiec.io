import { getActiveLink } from "@/lib/links";
import { notFound, redirect, RedirectType } from "next/navigation";

interface SlugProps {
  params: Promise<{ slug: string }>;
}
export default async function Slug(props: SlugProps) {
  const slug = decodeURIComponent((await props.params).slug);
  const link = await getActiveLink(slug);

  if (link == null) {
    notFound();
  }

  // Temporary, because browsers would keep a permanent redirect even after the
  // link changes in the CMS.
  redirect(link.url, RedirectType.replace);
}
