# Dev Notes

Brain storage by a nerd, for nerds: short notes on the things I keep having to look up, such as Git tricks, GitHub settings and formatter configs.

**Live site:** https://amandagibson.github.io/dev-notes/

The site is built with [Docusaurus](https://docusaurus.io/) and styled like Mac OS 9 windows on a starry night sky.

![The home page: a Mac OS 9 style window on a starry night sky, with a folder for each section of notes](.github/readme/home.png)

## What it looks like

Each note opens in its own window, with the sections listed in a sidebar:

![A note page: the sidebar lists sections and notes, and the note opens in a window titled with its name](.github/readme/note.png)

Each section has an index page with a card for every note in it:

![The GitHub section's index page, with a card for each note](.github/readme/section.png)

On a phone, the sidebar moves into the menu:

<p>
  <img src=".github/readme/home-mobile.png" width="260" alt="The home page on a phone">
  &nbsp;
  <img src=".github/readme/note-mobile.png" width="260" alt="A note on a phone">
</p>

## Run it locally

You need Node.js 20 or later.

```bash
npm install
npm run start
```

`npm run start` opens the site at http://localhost:3000/dev-notes/ and reloads as you edit.

To check a production build, which also fails on broken links:

```bash
npm run build
npm run serve
```

## Add a note

Notes live in `docs/`, one folder per section:

```
docs/
├── Formatting/
├── Git/
└── GitHub/
```

To add a note, create a Markdown file in a section's folder:

```md
---
sidebar_label: "Merge types"
sidebar_position: 2
---

# Merge types

...
```

- `sidebar_label` is the note's name in the sidebar and in its window's title bar.
- `sidebar_position` sets its order within the section.

To add a section, create a folder in `docs/` with a `_category_.json`:

```json
{
  "label": "Git",
  "position": 2,
  "link": {
    "type": "generated-index",
    "description": "Notes on using Git for version control."
  }
}
```

The sidebar, the section's index page and the folder icons on the home page all update automatically.

## Where the look comes from

| File | What it does |
| --- | --- |
| `src/css/custom.css` | The site-wide theme: menu-bar navbar, starry background, window frames and the sidebar |
| `src/pages/index.js` | The home page: one window with a folder per section |
| `src/components/Stars/` | The twinkling stars on the home page |
| `src/components/WindowTitle/` and `src/theme/` | Put each page's name in its window's title bar |
| `static/img/logo.svg`, `static/img/favicon.ico` | The pixel planet logo and tab icon |
| `static/img/social-card.png` | The image shown when the site is shared as a link |
| `.github/readme/` | The screenshots in this README. They're taken by hand, so retake them when the look changes. |

Headings and menus use [Pixelify Sans](https://fonts.google.com/specimen/Pixelify+Sans) (SIL Open Font License), installed from `@fontsource/pixelify-sans`. The site is light-mode only.

## Deployment

Every push to `main` deploys the site. `.github/workflows/deploy.yml` builds it and publishes `build/` to the `gh-pages` branch, which GitHub Pages serves. You can also start a deploy by hand from the repository's **Actions** tab.

## Blog

The blog is switched off for now (`blog: false` in `docusaurus.config.js`), but `blog/` and the blog settings are kept for later. It still holds the sample posts from the Docusaurus template.

To turn it on:

1. In `docusaurus.config.js`, delete `blog: false` and uncomment the `blog: { ... }` settings below it.
2. Uncomment the Blog link in the navbar items in the same file.
3. Replace the sample posts in `blog/` with your own.
