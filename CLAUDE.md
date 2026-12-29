# CLAUDE.md

Alvin Dang's personal site, https://alvindang.com. Next.js (App Router),
React, Tailwind CSS v4 and next-themes, hosted on Vercel. `master` is
production.

## Commands

```bash
npm run dev     # local server
npm run lint
npm run build   # also type-checks
```

## Where things are

| To change | Edit |
| --- | --- |
| Intro and interests | `src/app/page.tsx` |
| Portrait | `src/assets/alvin-dang.jpg` (white background, dimmed slightly in dark) |
| Jobs | `src/data/experience.tsx` |
| Projects | `src/data/projects.ts` |
| Essays | `src/data/posts.ts` |
| Email, social and Substack links | `src/data/links.ts` |
| Icons | `src/components/icon.tsx` (16px grid, 1.5px line) |
| Company logos | `src/components/company-mark.tsx` (single color, from each company's own logo) |
| Colors and type | `src/app/globals.css` |

Projects and Writing are hidden everywhere, including the menu, while their
lists are empty. Adding the first entry turns them on.

## Design rules

- One page: intro, work, interests. `/about` redirects home. Each job has a
  logo, company, roles, dates and at most one short paragraph. No bullets.
- One 640px column and one text size (17px on a 28px line), apart from the
  larger opening line. Weight and color carry the hierarchy, not size.
- Neutral grays only, in light and dark. The theme follows the device until
  the visitor switches it.
- Hanken Grotesk, loaded through `next/font`.
- Motion is limited to color changes on links and the pill in the menu.
- Writing is plain, specific and calm. Few or no em dashes.

## Content rules

- This repository is public. Don't commit drafts, unannounced projects or
  anything from an employer.
- Don't invent facts, opinions or stories for Alvin.
