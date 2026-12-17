# rianbutala.xyz

A small Express server. Pages are EJS templates, and projects and blog posts
are markdown files. Still no CSS files.

```bash
npm install
npm start        # http://localhost:3000 (or PORT=8080 npm start)
```

## Where things live

- `server.js`: every address the site answers to, top to bottom
- `load-content.js`: reads the markdown files in `content/`
- `views/`: the pages (`home.ejs`, `projects.ejs`, `blog.ejs`, ...) and the bits
  they share in `views/partials/` (the `<head>`, the nav bar, a project box)
- `content/projects/*.md`: one file per project, shown at `/projects/<file name>`
- `content/blog/*.md`: one file per post, shown at `/blog/<file name>`
- `public/`: images, `resume.pdf`, `robots.txt`, `sitemap.xml`, sent as-is

Edits to `content/` and `views/` show up on refresh. Edits to the `.js` files
need a restart.

## Adding a blog post

Make `content/blog/<slug>.md`:

```md
---
title: The post's title
date: 2026-12-17
summary: One sentence for the list on /blog.
---

The post, in markdown.
```

It shows up on `/blog` (newest first) by itself. Add it to `public/sitemap.xml` too.

## Adding a project

Make `content/projects/<slug>.md`:

```md
---
title: The project's name
tagline: The italic line under the title.
source: https://github.com/...
demo: https://...            (optional, shown as "live demo")
devpost: https://...         (optional)
writeup: /blog/...           (optional, shown as "write-up")

order: 10                    (where it goes in the list, 1 comes first)
featured: yes                (yes = on /projects, no = on /other-projects)
award: Best Hack @ Somewhere (optional, shown next to the name in the list)
summary: The paragraph in its box on the projects list.
image: /img/...              (optional, the picture in its box)
imageWidth: 450
imageAlt: What the picture shows
---

The project page, in markdown.
```

Add it to `public/sitemap.xml` too.

## Markdown notes

- Links starting with `/` open in the same tab. Every other link opens in a new tab.
- Plain HTML works inside the markdown. Images are written as HTML so they can
  have a width:
  `<img style="max-width: 100%" src="/img/x.png" width="450" alt="...">`
  (images in `public/img/` are saved at 2x the width they're shown at).

## Old addresses

Everything from the old site still works: `/about` and `/contact` go to the home
page, and `/something.html` or `/something/` go to `/something`.

## Deploying

`marked` is held at version 15 on purpose: versions 16 and up can only be
loaded with `import`, and `require('marked')` crashes the server on older Node
versions (which is what Vercel's first deploy hit).

Pushing `main` deploys to Vercel. `vercel.json` tells Vercel this is an Express
app, Vercel serves `public/` from its CDN, and everything else goes to `server.js`.

`IMG_2612.jpeg` (the original headshot, with GPS data in it) is gitignored and
outside `public/`, so it is never served or deployed.
