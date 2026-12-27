import assets from "@/data/assets.json";
import configs from "@/data/configs.json";
import { buildPageHtml } from "@/lib/chrome";

type SiteChromeProps = {
  route: string;
  content: string;
  js: "elementor" | "theme";
  scripts?: string[];
};

/**
 * Renders the mirrored WordPress page: shared search popup, header, page content,
 * footer and scroll-to-top inside the theme's `.page-wrapper`, followed by the
 * inline theme configuration and the self-hosted theme scripts (same order and
 * timing as the live site: deferred, so they execute before DOMContentLoaded).
 */
export default function SiteChrome({ route, content, js, scripts = [] }: SiteChromeProps) {
  const html = buildPageHtml(route, content, route.startsWith("/service/") ? "two" : "one");
  const config = js === "elementor" ? configs.elementor : configs.theme;

  return (
    <>
      <div className="page-wrapper" dangerouslySetInnerHTML={{ __html: html }} />
      {/* The WhatsApp widget injects its UI into #wa; an empty innerHTML lets React skip hydrating its children. */}
      <div id="wa" dangerouslySetInnerHTML={{ __html: "" }} />
      <script dangerouslySetInnerHTML={{ __html: config }} />
      {js === "elementor" ? (
        <>
          <script src="/wp-includes/js/dist/hooks.min.js" defer />
          <script src="/wp-includes/js/dist/i18n.min.js" defer />
          <script src="/wp-content/plugins/elementor/assets/lib/e-gallery/js/e-gallery.min.js" defer />
          <script src={assets.elementorBundle} defer />
        </>
      ) : (
        <script src={assets.themeBundle} defer />
      )}
      <script src={assets.enhancements} defer />
      <script src={assets.search} defer />
      {scripts.map((src) => (
        <script key={src} src={src} defer />
      ))}
    </>
  );
}
