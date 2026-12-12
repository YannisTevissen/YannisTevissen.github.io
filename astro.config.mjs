import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";

const excludedSitemapPaths = ["/publications/", "/selected-work/", "/artifacts/", "/students/", "/talks/"];

// https://astro.build/config
export default defineConfig({
  site: "https://yannistevissen.fr",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [
    mdx(),
    sitemap({
      customPages: ["https://yannistevissen.fr/slides/generationai-2026/"],
      filter: (page) => !excludedSitemapPaths.some((path) => page.includes(path)),
    }),
  ],
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
