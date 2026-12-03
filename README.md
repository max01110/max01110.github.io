# maximemichet.com

Personal academic website of Maxime Michet. Built with React, TypeScript, Tailwind CSS and Vite.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and build to dist/
```

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages
(`.github/workflows/deploy.yml`). There is no manual deploy step.

## Where things live

| What | Where |
| --- | --- |
| All text content (bio, education, publications, projects, links) | `src/data/content.ts` |
| Page sections | `src/components/` |
| Hidden mini-games | `src/easter-eggs/` |
| Colours (warm greys, navy `accent`, `paper`, `charcoal`) | `tailwind.config.js` |
| Global styles (links, nav, section titles) | `src/index.css` |
| Images, favicon, CV | `public/` |

The site follows the visitor's light/dark system setting; the header button overrides it
for the current visit.

## Editing content

- **Bio:** edit `bio` in `content.ts`. Separate paragraphs with a blank line; write links as `[text](url)`.
- **Publication or project:** add an entry to `publications` or `projects` in `content.ts`.
  Publication thumbnails go in `public/images/publications/` and are shown at 64 px, so ~200 px tall is plenty.
- **Google Scholar icon:** set `googleScholar` in `personalInfo` and the icon appears in the intro.
- **Profile photo:** `public/images/profile.jpg`, square, ~600 px. Keep full-size originals in
  `originals/` (git-ignored, never deployed).
