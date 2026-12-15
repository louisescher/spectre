// Writes dist/sitemap.xml listing every page of the site (except the 404 page).
// Runs automatically at the end of `npm run build`. No need to edit.
import { writeFile } from "node:fs/promises";

export default function sitemap() {
  let site = "";
  let base = "/";
  return {
    name: "csa-sitemap",
    hooks: {
      "astro:config:done": ({ config }) => {
        site = config.site ?? "";
        base = config.base ?? "/";
      },
      "astro:build:done": async ({ dir, pages, logger }) => {
        if (!site) {
          logger.warn("No `site` set, so sitemap.xml was skipped.");
          return;
        }
        const root = new URL(base.endsWith("/") ? base : `${base}/`, site);
        const urls = pages
          .map((p) => p.pathname)
          .filter((p) => !/^404\/?$/.test(p))
          .map((p) => new URL(p, root).href)
          .sort();
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls.map((u) => `  <url><loc>${u}</loc></url>`),
          "</urlset>",
          "",
        ].join("\n");
        await writeFile(new URL("sitemap.xml", dir), xml);
        logger.info(`sitemap.xml written with ${urls.length} pages.`);
      },
    },
  };
}
