import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/components/SiteChrome";
import { metadataFor, pageByRoute, pagesByKind, slugOf } from "@/lib/site";


export const dynamicParams = false;

export function generateStaticParams() {
  return pagesByKind("page")
    .filter((page) => page.key !== "home")
    .map((page) => ({ slug: slugOf(page) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = pageByRoute(`/${slug}/`);
  return page ? metadataFor(page) : {};
}

export default async function ContentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pageByRoute(`/${slug}/`);
  if (!page) notFound();
  return <SiteChrome route={page.route} content={page.content} js={page.js} />;
}
