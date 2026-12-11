// @ts-check
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://www.dirent.dev",
  trailingSlash: "never",
  build: {
    // Emit /about.html instead of /about/index.html so URLs stay /about (same as the old Next.js site).
    format: "file",
  },
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
