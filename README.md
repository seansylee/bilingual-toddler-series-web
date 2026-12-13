# Bilingual Toddler Series — website

Marketing site for the Bilingual Toddler Series, Korean–English first-word books by Eunyoung Choe.
Built with React, TypeScript, Vite and React Router.

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production build to dist/
npm run preview  # serve the production build
npm run lint
```

## Where to edit things

| What | File |
| --- | --- |
| Brand name, tagline, Amazon storefront, contact email, social links | `src/config/site.ts` |
| Books (titles, descriptions, sample words, Amazon links, colours) | `src/data/books.ts` |
| Author bio, inspiration copy, photo | `src/data/author.ts` |
| Colours, type, spacing | CSS variables at the top of `src/styles/global.css` |

### Placeholders to replace before launch

- **Instagram**: set `url` and `handle` in `src/config/site.ts`. While `url` is `null`, the icon appears greyed out and labelled "coming soon" instead of linking anywhere.
- **Author photo**: put the image in `src/assets/`, import it in `src/data/author.ts`, and set it as `photo`.
- **Author bio and inspiration**: the copy in `src/data/author.ts` is a neutral placeholder.
- **Korean titles**: the printed books carry English titles only. If you want Korean titles shown, add an optional `koreanTitle` to each book.

## Assets

All images in `src/assets/` were extracted from the print files:

- `books/*-cover.webp` — front cover cropped from the KDP paperback cover PDFs (trim box, bleed removed)
- `books/*-illustration.webp` — the transparent cover illustration from each book, converted from CMYK to RGB
- `pages/*.webp` — one interior page per book, used in the "peek inside" section
- `logo-mark.webp`, `public/favicon.png` — the 가/A speech bubbles and character from the cover logo

## Deployment

This is a single-page app with client-side routing (`/`, `/about`). Configure your host to serve `index.html` for unknown paths, e.g. a Netlify `_redirects` rule (`/* /index.html 200`) or Vercel rewrites.
