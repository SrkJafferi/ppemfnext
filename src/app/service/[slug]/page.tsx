import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteChrome from "@/components/SiteChrome";
import { metadataFor, pageByKey, pagesByKind } from "@/lib/site";


export const dynamicParams = false;

export function generateStaticParams() {
  return pagesByKind("service").map((page) => ({ slug: page.slug as string }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = pageByKey(`service-${slug}`);
  return page ? metadataFor(page) : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pageByKey(`service-${slug}`);
  if (!page) notFound();
  return <SiteChrome route={page.route} content={page.content} js={page.js} />;
}
