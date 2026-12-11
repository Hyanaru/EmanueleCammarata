import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://hyanaru.github.io",
  base: "/EmanueleCammarata",
  trailingSlash: "always",
  integrations: [sitemap()],
  build: {
    format: "directory",
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
  },
});
