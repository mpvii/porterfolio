# porterfolio

Personal portfolio site for Mark Porter — Founding Engineer at RelaxAI.

Built with **React 18 + Vite 8 + Tailwind CSS 3** and deployed to GitHub Pages at
<https://mpvii.github.io/porterfolio/>.

## Local development

```bash
npm install
npm run dev      # http://localhost:5173/porterfolio/
npm run build    # production build → dist/
npm run preview  # serve the production build locally
```

## Deploying

The site is a **GitHub Pages repository site** served from the `gh-pages` branch.
After merging changes to `master`:

```bash
npm run deploy
```

This builds `dist/` and pushes it to the `gh-pages` branch.

`vite.config.js` copies `dist/index.html` to `dist/404.html` so deep links like
`/blog/<slug>` work on GitHub Pages (which serves `404.html` for unknown paths and
lets React Router take over). Make sure `dist/.nojekyll` is present — keep
`public/.nojekyll` checked in.

## Structure

```
index.html                  Vite entry HTML (root)
public/                      Static files copied as-is: favicon, manifest, robots,
                             .nojekyll, Mark_Porter_CV.docx
src/
  main.jsx                  React entry
  App.jsx                   Router (BrowserRouter, basename from Vite base)
  pages/                    Home, Blog, BlogPost, NotFound
  components/               Hero, WaterDropHero, GlitchPhotoSwitcher, CardCarousel,
                             SpinningBox, WetPaintButton, Skills, Experience,
                             Projects, AgenticAi, Navbar, Footer
  content/posts/            Blog posts as markdown files
  data/                     experience.js, projects.js, skills.js
  lib/                      site.js (contact links, CV URL), posts.js (blog loader)
```

## Adding a blog post

Create a markdown file in `src/content/posts/`, e.g. `my-new-post.md`:

```md
---
title: My new post
date: 2026-12-24
summary: A short one-line summary shown on the blog index.
tags: [web, meta]
---

The post body, written in markdown.
```

The filename (without `.md`) becomes the URL: `/blog/my-new-post`.
Posts are picked up automatically by `src/lib/posts.js`; no index to update.

## Updating content

- **CV:** replace `public/Mark_Porter_CV.docx` (same filename).
- **Projects:** edit `src/data/projects.js` (`kind: "open-source"` gets a GitHub link;
  `kind: "concept"` shows as a private/code-proprietary concept).
- **Experience / education:** edit `src/data/experience.js`.
- **Role, location, links:** `src/lib/site.js` and `index.html` meta tags.
- **Skills:** edit the groups in `src/data/skills.js` (`SKILL_GROUPS` for the
  category cards, `NEXT_SKILLS` for "next on my list"). Icons come from
  `devicons-react/icons/<Name>`.
