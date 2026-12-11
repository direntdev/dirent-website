# dirent-website

Source code for [www.dirent.dev](https://www.dirent.dev).

Static site built with [Astro](https://astro.build) + Tailwind CSS 4, hosted on Cloudflare Workers (static assets), deployed with the [`cf` CLI](https://developers.cloudflare.com/cf/) (config in `cloudflare.config.ts`).

```sh
pnpm install
pnpm dev       # local dev server
pnpm build     # type-check + build to dist/
pnpm preview   # serve the built site locally
pnpm deploy    # build and deploy to Cloudflare
```

Release notes live in `public/releaseNotes.txt`. They are served raw at `/releaseNotes.txt` and rendered at `/releaseNotes`.
