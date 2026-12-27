import type { Metadata, Viewport } from "next";
import assets from "@/data/assets.json";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ppemf.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PAKISTAN PRINT AND ELECTRONICS MEDIA",
    template: "%s",
  },
  description:
    "Pakistan Print and Electronics Media Foundation (PPEMF) — a forum of leading Pakistani media houses, editors and directors working for the promotion of media and its image.",
  applicationName: "PPEMF",
  icons: {
    icon: [{ url: "/wp-content/uploads/2026/01/logo001.webp", type: "image/webp" }],
    shortcut: ["/wp-content/uploads/2026/01/logo001.webp"],
    apple: ["/wp-content/uploads/2026/01/logo001.webp"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-US">
      <head>
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/assets/fonts/google/s/dmsans/v17/rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K4.woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          as="font"
          type="font/woff2"
          href="/assets/fonts/google/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4Cw.woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href={assets.css} />
      </head>
      <body>{children}</body>
    </html>
  );
}
