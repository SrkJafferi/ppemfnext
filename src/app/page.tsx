import { preload } from "react-dom";
import SiteChrome from "@/components/SiteChrome";
import { metadataFor, pageByKey } from "@/lib/site";

const home = pageByKey("home")!;

export const metadata = metadataFor(home);

export default function HomePage() {
  // The hero slide background (CSS background-image) is the mobile LCP element — start fetching it early.
  preload("/wp-content/uploads/2025/04/slider-one-img-91.webp", { as: "image", fetchPriority: "high" });
  return <SiteChrome route={home.route} content={home.content} js={home.js} />;
}
