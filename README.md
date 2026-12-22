# Riley Blackwell's portfolio

A React site with a home page and a page for each project, built with Vite and TypeScript.

```bash
npm install
npm run dev      # local development
npm test         # component and navigation tests
npm run build    # type check and build to dist/
```

- `src/pages/` has the home, skills, resume and contact pages and one file per project.
- `src/content.ts` has the links, figures, skills, the Projects menu and the captions on the breadboard photo.
- `src/components/` has the hero animation, the menu and other shared parts.
- `public/` has the screenshots, photos and video.

To add a project, create its page, add a route in `src/App.tsx` and add it to `projects` in `src/content.ts`.

Railway builds the site with `npm run build` and serves `dist/` as static files, with every address falling back to `index.html`.
