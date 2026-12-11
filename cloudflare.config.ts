import { defineConfig } from "cf/config";

// Assets-only Worker: Cloudflare serves the prebuilt Astro output in dist/ directly.
export default defineConfig({
  worker: {
    name: "dirent-website",
    compatibilityDate: "2026-12-01",
    assets: {
      htmlHandling: "drop-trailing-slash",
      notFoundHandling: "404-page",
    },
  },
});
