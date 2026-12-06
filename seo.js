// Mengisi judul, meta description, dan Open Graph di index.html dari content/site.json saat build.
import { readFileSync } from "node:fs";

const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const abs = (p = "") => (!p || /^(https?:|\/)/.test(p) ? p : `/${p}`);

export function applySeo(html, site) {
  const values = {
    PAGE_TITLE: site.pageTitle,
    META_DESCRIPTION: site.metaDescription,
    OG_TITLE: site.ogTitle || site.pageTitle,
    OG_DESCRIPTION: site.ogDescription || site.metaDescription,
    OG_IMAGE: abs(site.ogImage),
  };
  return html.replace(/%(PAGE_TITLE|META_DESCRIPTION|OG_TITLE|OG_DESCRIPTION|OG_IMAGE)%/g, (_, k) => esc(values[k]));
}

export function seoPlugin() {
  return {
    name: "portfolio-seo",
    transformIndexHtml(html) {
      const site = JSON.parse(readFileSync(new URL("./content/site.json", import.meta.url), "utf8"));
      return applySeo(html, site);
    },
  };
}
