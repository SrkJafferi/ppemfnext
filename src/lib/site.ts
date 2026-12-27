import type { Metadata } from "next";
import pagesData from "@/data/pages.json";

export type PageKind = "page" | "event" | "service" | "archive";

export type SitePage = {
  key: string;
  kind: PageKind;
  route: string;
  slug?: string | null;
  docTitle: string;
  canonical?: string | null;
  bodyClass: string;
  content: string;
  css: string;
  js: "elementor" | "theme";
};

export const PAGES = pagesData as SitePage[];

export function pageByKey(key: string): SitePage | undefined {
  return PAGES.find((p) => p.key === key);
}

export function pagesByKind(kind: PageKind): SitePage[] {
  return PAGES.filter((p) => p.kind === kind);
}

export function pageByRoute(route: string): SitePage | undefined {
  return PAGES.find((p) => p.route === route);
}

/** Last path segment of a route: "/about/" -> "about". */
export function slugOf(page: SitePage): string {
  const parts = page.route.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? "";
}

export function plainText(html: string): string {
  return html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&#0?38;|&amp;/g, "&")
    .replace(/&#8211;/g, "–")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;|&#8221;/g, '"')
    .replace(/&hellip;/g, "…")
    .replace(/\s+/g, " ")
    .trim();
}

const DESCRIPTIONS: Record<string, string> = {
  "/": "Official website of the Pakistan Print and Electronics Media Foundation (PPEMF) — news, events, office bearers and executive committee of Pakistan's leading print and electronic media organisation.",
  "/about/": "Learn about the Pakistan Print and Electronic Media Foundation (PPEMF), its mission, objectives and the media professionals behind it.",
  "/officebearer/": "Office bearers of the Pakistan Print and Electronics Media Foundation (PPEMF).",
  "/members/": "Executive Committee members and patrons of the Pakistan Print and Electronics Media Foundation (PPEMF).",
  "/pastevents/": "Previous events and activities organised by the Pakistan Print and Electronics Media Foundation (PPEMF).",
  "/upcomingevents/": "Upcoming events and activities of the Pakistan Print and Electronics Media Foundation (PPEMF).",
  "/gallery/": "Photo gallery of events and activities of the Pakistan Print and Electronics Media Foundation (PPEMF).",
  "/contact/": "Contact the Pakistan Print and Electronics Media Foundation (PPEMF) — address, phone, email and contact form.",
};

export function descriptionFor(page: SitePage): string {
  if (DESCRIPTIONS[page.route]) return DESCRIPTIONS[page.route];
  const shortTitle = page.docTitle.replace(/\s+–\s+PAKISTAN PRINT AND ELECTRONICS MEDIA$/, "");
  if (page.kind === "event") {
    return `${shortTitle} — event details, date, time, venue and schedule. Organised by the Pakistan Print and Electronics Media Foundation (PPEMF).`;
  }
  if (page.kind === "service") {
    return `${shortTitle} — services offered by the Pakistan Print and Electronics Media Foundation (PPEMF).`;
  }
  if (page.kind === "archive") {
    return `${shortTitle} events from the Pakistan Print and Electronics Media Foundation (PPEMF).`;
  }
  const text = plainText(page.content);
  const desc = text.slice(0, 158).replace(/\s+\S*$/, "");
  return desc.length > 40 ? desc + "…" : "Pakistan Print and Electronics Media Foundation (PPEMF) — connecting media professionals across Pakistan.";
}

export function metadataFor(page: SitePage): Metadata {
  const description = descriptionFor(page);
  return {
    title: { absolute: page.docTitle },
    description,
    alternates: { canonical: page.route },
    openGraph: {
      title: page.docTitle,
      description,
      url: page.route,
      siteName: "PAKISTAN PRINT AND ELECTRONICS MEDIA",
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: page.docTitle,
      description,
    },
  };
}
