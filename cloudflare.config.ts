import { defineConfig } from "cf/config";

// Assets-only Worker: Cloudflare serves the prebuilt Astro output in dist/ directly.
export default defineConfig({
  worker: {
    name: "dirent-website",
    compatibilityDate: "2026-12-01",
    domains: ["dirent.dev", "www.dirent.dev"],
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
