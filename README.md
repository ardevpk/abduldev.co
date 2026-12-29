# abduldev.co

Portfolio of Abdul Rehman, senior AI engineer. Next.js, static pages, plain CSS.

```bash
npm install
npm run dev
```

## Where things live

| To change | Edit |
|---|---|
| Numbers, email, booking link | `content/site.ts` |
| Services | `content/services.ts` |
| Case studies | `content/work.ts` |
| German, Japanese, Chinese pages | `content/locales.ts` |
| Project archive (`/projects`) | `content/archive.ts` |
| LinkedIn, GitHub, Upwork copy | `content/profiles.md` |

Change a number in `site.ts` and the English pages follow. `locales.ts` and `profiles.md` hold their own copies.

## Hidden pages

`/projects` and `/abduldev-resume.pdf` work by URL. They are not linked, not in the sitemap, and marked `noindex`.

## Before you deploy

```bash
npm run typecheck && npm run build && npm start
npm run check   # in a second terminal
```

`check` covers links, titles, canonicals, redirects and the hidden pages.

## Domains

`www.abduldev.co` is the main site. Add `ai.abduldev.co` to the same Vercel project and it redirects here.
