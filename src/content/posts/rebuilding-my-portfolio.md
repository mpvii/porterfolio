---
title: Rebuilding my portfolio for 2026
date: 2026-12-24
summary: The old site was two years out of date and built on Create React App. Here's what changed in the rebuild.
tags: [meta, web]
---

The last time I touched this site was December 2024. Since then I've moved to a new role as Founding Engineer at RelaxAI, shipped a pile of personal projects, and generally left the old portfolio showing a version of my career that had stopped being true.

So this is the 2026 refresh.

## What changed

- **Off Create React App.** The site now runs on [Vite](https://vite.dev/) with the same React and Tailwind setup — faster dev server, faster builds, and no deprecated toolchain.
- **Fresh content.** Founding Engineer at RelaxAI, the Civo role, and the full timeline back to my apprenticeship.
- **Projects.** Every public repo on my GitHub gets a card, and a few private concepts are listed with what they do (code stays private).
- **Skills.** Updated to what I've actually been working with recently — cloud, infrastructure, AI and full-stack.
- **This blog.** Posts are markdown files in the repo, so writing one is just adding a file to `src/content/posts/`.
- **Downloadable CV.** Updated Word CV straight from the site.

## Under the hood

The whole site is still one small React app deployed to GitHub Pages. The animated bits from the old site — the starfield hero, the water-drop intro, the glitch photo, the carousel, the spinning "study / learn / practice / master" cube — all stayed, just with new content and some cleanup.

If you spot anything out of date, the source is on [GitHub](https://github.com/mpvii/porterfolio).
