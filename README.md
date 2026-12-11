# dirent-website

Source code for [www.dirent.dev](https://www.dirent.dev).

Static site built with [Astro](https://astro.build) + Tailwind CSS 4, hosted on Cloudflare Workers (static assets).

```sh
pnpm install
pnpm dev       # local dev server
pnpm build     # type-check + build to dist/
pnpm preview   # build and serve with wrangler (same runtime as production)
pnpm deploy    # build and deploy to Cloudflare
```

Release notes live in `public/releaseNotes.txt`. They are served raw at `/releaseNotes.txt` and rendered at `/releaseNotes`.
