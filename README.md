# Portfolio

Zach Leone's portfolio, live at **https://wobbledy.com/my-portfolio/**.

React + Vite, deployed to GitHub Pages by [.github/workflows/deploy.yml](.github/workflows/deploy.yml) on every push to `main`.

## Run it locally

```bash
npm install
npm run dev       # http://localhost:5173/my-portfolio/
npm run build     # production build in dist/
npm run preview   # serve dist/ at http://localhost:4173/my-portfolio/
```

## Editing content

| What | Where |
|---|---|
| Projects (text, tags, links) | [src/data/projects.js](src/data/projects.js) |
| Experience, skills, education | [src/data/resume.js](src/data/resume.js) |
| Email, GitHub, LinkedIn | [src/data/links.js](src/data/links.js) |
| About text | [src/components/sections/About.jsx](src/components/sections/About.jsx) |
| Colors and layout | [src/index.css](src/index.css) |

## Where the project demos live

- **GitHub Pages projects** link to `/weather-dashboard/` and so on. They're on the same domain as this site.
- **Server projects** run on the project VM at `https://<repo>.wobbledy.com`. While the VM isn't running, they
  have `comingSoon: true`, so the card says "Live demo coming soon" instead of linking to a dead page. Delete
  that line when the demo is up.
- **APIs and command-line apps** have no `liveUrl`, so the card only links to the code.

## Domain

`wobbledy.com` is the custom domain of the `wobbledy.github.io` repo. GitHub Pages serves every other repo's
site under it, so this repo (named `my-portfolio`) appears at `/my-portfolio/`. That's why `base` in
[vite.config.js](vite.config.js) is `/my-portfolio/`. The older `portfolio` repo still serves its own site at `/portfolio/`.
