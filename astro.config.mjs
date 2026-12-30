import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://meromorphy.com",
  trailingSlash: "always",
  // Preserve spaces across inline components split over multiple lines.
  compressHTML: true,
  integrations: [mdx(), sitemap()],
});
