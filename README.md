# To Khanh Duy — game design portfolio

A static React and TypeScript portfolio built with Vite and plain CSS.

## Local development

Use Node.js 22.12 or later and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To check types, build, and serve the production output:

```sh
npm run typecheck
npm run build
npm run preview
```

## Editing content

Edit the five records in `src/projects.ts` for project titles, routes, descriptions, contribution notes, team credits, image descriptions, and outbound links. The first two records are the featured Unity games. The first record also appears in the homepage hero.

Homepage copy, navigation, and contact links live in `src/main.tsx`. The homepage title and description are in `index.html`. Detail pages derive their browser title and description from the project record.

Store original project media in `public/media/`. Each image uses a full-size WebP and a smaller `-card.webp` copy. Before Bed uses a local MP4 with native controls and an original still as its poster. Media errors expose a text description or the poster. The canvas behavior is in `src/Particles.tsx`; layout and motion styles are in `src/style.css`.

## Vercel Hobby

Connect the GitHub repository `DuyTo2004/Portfolio` and use the following settings.

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Root directory | Repository root (`.`) |
| Install command | `npm ci` |
| Build command | `npm run build` |
| Output directory | `dist` |
| Production branch | `main` |
| Domain | Default Vercel-provided `vercel.app` domain |
| Environment variables | None required |

The rewrite in `vercel.json` serves the app on direct visits to `/projects/:slug`. Use a feature branch for subsequent changes and check its Vercel Preview before merging.
