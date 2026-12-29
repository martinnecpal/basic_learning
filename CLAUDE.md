# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Static Jekyll site with study material (algebra, vectors, tensors, matrices) for students preparing for modeling and simulation of forming processes.

## Commands

```bash
bundle install
bundle exec jekyll serve   # http://localhost:4000/basic_learning/ (not the bare root, because of baseurl)
bundle exec jekyll build   # one-off build into _site/ (gitignored)
```

There are no tests or linters. Verify a change by building and checking the affected page. Jekyll does not report broken internal links or anchors.

## Deployment

- According to the README, GitHub Pages publishes directly from a branch. `.github/workflows/pages.yml` also builds on push to `main`, for use if Pages is switched to the "GitHub Actions" source.
- The workflow uses `actions/jekyll-build-pages`, which builds with its own bundled Jekyll and plugins, not the versions in `Gemfile.lock`. Avoid depending on Jekyll 4-only features or extra plugins.

## Architecture

**Chapters drive everything.** Files in `_chapters/` form a collection; the sidebar, home page cards and prev/next pager are all generated from their front matter (`title`, `slug`, `order`, `summary`, `sections`). There is no separate navigation file.

- `order` alone determines the sequence and displayed number; filename prefixes are not in sync with it.
- The URL is `/chapters/<slugified slug>/` (lowercased, so `slug: Matice` gives `/chapters/matice/`). Changing a slug breaks hardcoded links in other chapters and in the interactive pages.
- `sections[].id` must equal the kramdown-generated heading id. Diacritics and leading numbers are kept: `## Riešený príklad: škálovanie a rotácia` becomes `riešený-príklad-škálovanie-a-rotácia`.
- `appendix: true` marks a chapter as an appendix: it is labelled "Príloha" (index "P") instead of by its `order`.
- `_layouts/chapter.html` already renders the title as `<h1>`, so chapter bodies start at `##`.

**URLs** in Markdown and templates must go through `relative_url`, because the site is served under `/basic_learning`. Standalone pages in `assets/` are not processed by Liquid, so they use relative paths.

**Math** uses MathJax from a CDN. In chapter Markdown, write inline math as `$$...$$` within a paragraph or `\\(...\\)`, and display math as `$$` on its own lines. Single `$` is not configured as a delimiter, and single-backslash `\(` or `\[` is broken by kramdown and shows as raw LaTeX. For absolute values in inline math use `\lvert ... \rvert`, because `|` can start a kramdown table.

**Interactive 3D pages** (`assets/interactive/*.html`) are self-contained: each has its own CSS, HTML and three.js module (loaded from a CDN by import map), with no shared code. A fix to common behavior has to be repeated in every file.

- Chapters link to them with `{:.interactive-cta target="_blank" rel="noopener"}`; each page has a hardcoded back link to its chapter (`../../chapters/<slug>/`).
- `toThree()` maps math coordinates (x, y, z) to three.js as (x, z, -y), so z points up and the system stays right-handed. Keep the minus sign: without it the scene is mirrored and the right-hand rule fails.
- Start a new page by copying a `matrix-*` or `tensor-*` page.

**Presentations** (`assets/presentations/`) are standalone HTML slide decks. `_layouts/presentation.html` embeds one in an iframe when a chapter sets `layout: presentation` and `embed: /assets/presentations/<file>.html`. No chapter currently uses this layout.

**Theme**: `main.js` stores the light/dark choice in `localStorage["theme"]` and sets `data-theme` on `<html>`. An inline script in `_includes/head.html` and in each interactive page applies it before first paint. Colors are CSS variables, with the dark palette defined twice (`[data-theme="dark"]` and `prefers-color-scheme`); update both.

## Language

All site content and UI text is in Slovak. Chapters use impersonal phrasing, a decimal comma (`0{,}5` in math), unnumbered headings, and a common frame: "Ciele kapitoly" first, "Typické chyby" and "Zhrnutie" near the end (the appendix is exempt).
