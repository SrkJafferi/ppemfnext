import type { Metadata } from "next";
import SiteChrome from "@/components/SiteChrome";
import site from "@/data/site.json";

export const metadata: Metadata = {
  title: { absolute: site.notFound.docTitle },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return <SiteChrome route="/404/" content={site.notFound.content} js="theme" />;
}
