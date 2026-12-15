// Astro configuration. Officers normally don't need to edit this file:
// site settings live in src/config.ts.
import { defineConfig } from "astro/config";
import { SITE } from "./src/config.ts";
import sitemap from "./integrations/sitemap.mjs";
import todoCheck from "./integrations/todo-check.mjs";

// The GitHub Actions deploy passes the real address in SITE_URL / BASE_PATH,
// so the site works whatever the repository is called or if you add a custom domain.
const site = process.env.SITE_URL || SITE.url;
const base = process.env.BASE_PATH || "/";

export default defineConfig({
  site,
  base,
  output: "static",
  trailingSlash: "ignore",
  build: {
    format: "directory",
  },
  markdown: {
    shikiConfig: {
      // Code block colors for light and dark mode (no JavaScript needed).
      themes: { light: "github-light-high-contrast", dark: "github-dark" },
    },
  },
  integrations: [sitemap(), todoCheck(SITE)],
  // Hide the Astro developer toolbar during `npm run dev`.
  devToolbar: { enabled: false },
});
