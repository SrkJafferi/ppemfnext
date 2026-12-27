import site from "@/data/site.json";

type ActiveMap = Record<string, Record<string, string>>;

// Exact class lists the WordPress menu walker outputs for the current page.
const HEADER_ACTIVE: ActiveMap = {
  "/": {
    "menu-item-108":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-item current_page_item menu-item-108 current",
  },
  "/about/": {
    "menu-item-3957":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-item menu-item-3957 current",
  },
  "/officebearer/": {
    "menu-item-924":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-item menu-item-924 current",
  },
  "/members/": {
    "menu-item-4423":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-item menu-item-4423 current",
  },
  "/gallery/": {
    "menu-item-928":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-ancestor current-menu-parent menu-item-has-children menu-item-928 dropdown current",
    "menu-item-5250":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-item menu-item-5250 current",
  },
  "/pastevents/": {
    "menu-item-928":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-ancestor current-menu-parent menu-item-has-children menu-item-928 dropdown current",
    "menu-item-4422":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-item menu-item-4422 current",
  },
  "/upcomingevents/": {
    "menu-item-928":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-ancestor current-menu-parent menu-item-has-children menu-item-928 dropdown current",
    "menu-item-4421":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-item menu-item-4421 current",
  },
  "/contact/": {
    "menu-item-937":
      "menu-item menu-item-type-post_type menu-item-object-page current-menu-item page_item page-item-169 current_page_item menu-item-937 current",
  },
};

const FOOTER_ACTIVE: ActiveMap = {
  "/": {
    "menu-item-4431":
      "menu-item menu-item-type-custom menu-item-object-custom current-menu-item current_page_item menu-item-4431",
  },
  "/about/": {
    "menu-item-4425": "menu-item menu-item-type-custom menu-item-object-custom current-menu-item menu-item-4425",
  },
  "/pastevents/": {
    "menu-item-4427": "menu-item menu-item-type-custom menu-item-object-custom current-menu-item menu-item-4427",
  },
  "/contact/": {
    "menu-item-850":
      "menu-item menu-item-type-post_type menu-item-object-page current-menu-item page_item page-item-169 current_page_item menu-item-850",
  },
};

function applyHeaderActive(html: string, route: string): string {
  const map = HEADER_ACTIVE[route];
  if (!map) return html;
  return html.replace(/<li id="(menu-item-\d+)" class="[^"]*">/g, (match, id: string) =>
    map[id] ? `<li id="${id}" class="${map[id]}">` : match,
  );
}

function applyFooterActive(html: string, route: string): string {
  const map = FOOTER_ACTIVE[route];
  if (!map) return html;
  return html.replace(
    /<li id="(menu-item-\d+)" class="[^"]*"><a href="([^"]*)"([^>]*)>/g,
    (match, id: string, href: string, rest: string) => {
      if (!map[id]) return match;
      const attrs = rest.includes("aria-current") ? rest : `${rest} aria-current="page"`;
      return `<li id="${id}" class="${map[id]}"><a href="${href}"${attrs}>`;
    },
  );
}

/** Builds the exact `.page-wrapper` inner HTML of the WordPress theme for a given route. */
export function buildPageHtml(route: string, content: string, headerVariant: "one" | "two" = "one"): string {
  const chrome = site.chrome as typeof site.chrome & { headerTwo?: string };
  const baseHeader = headerVariant === "two" && chrome.headerTwo ? chrome.headerTwo : chrome.header;
  const header = applyHeaderActive(baseHeader, route);
  const footer = applyFooterActive(chrome.footer, route);
  return [
    chrome.searchPopup,
    header,
    content,
    '<div class="clearfix"></div>',
    footer,
    chrome.scrollTop,
  ].join("\n");
}
