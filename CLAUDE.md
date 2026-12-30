# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Static Jekyll site with study material (vectors, matrices, tensors, plasticity, with algebra as an appendix) for students preparing for modeling and simulation of forming processes.

## Commands

```bash
bundle install
bundle exec jekyll serve   # http://localhost:4000/basic_learning/ (not the bare root, because of baseurl)
bundle exec jekyll build   # one-off build into _site/ (gitignored)
```

There are no tests or linters. Verify a change by building and checking the affected page. Jekyll does not report broken internal links or anchors.

## Deployment

- GitHub Pages publishes directly from `main`, so a push to `main` goes live at once. Work happens on `working`. `.github/workflows/pages.yml` also builds on push to `main`, for use if Pages is switched to the "GitHub Actions" source.
- The workflow uses `actions/jekyll-build-pages`, which builds with its own bundled Jekyll and plugins, not the versions in `Gemfile.lock`. Avoid depending on Jekyll 4-only features or extra plugins.

## Architecture

**Chapters drive everything.** Files in `_chapters/` form a collection; the sidebar, home page cards and prev/next pager are all generated from their front matter (`title`, `slug`, `order`, `summary`, `sections`). There is no separate navigation file.

- `order` alone determines the sequence and displayed number; filename prefixes are not in sync with it.
- The URL is `/chapters/<slugified slug>/` (lowercased, so `slug: Matice` gives `/chapters/matice/`). Changing a slug breaks hardcoded links in other chapters and in the interactive pages.
- `sections[].id` must equal the kramdown-generated heading id. Diacritics and leading numbers are kept: `## Riešený príklad: škálovanie a rotácia` becomes `riešený-príklad-škálovanie-a-rotácia`.
- `appendix: true` marks a chapter as an appendix: it is labelled "Príloha" (index "P") instead of by its `order`. It must keep the highest `order`, so raise it when adding a chapter.
- `_layouts/chapter.html` already renders the title as `<h1>`, so chapter bodies start at `##`.

**URLs** in Markdown and templates must go through `relative_url`, because the site is served under `/basic_learning`. Standalone pages in `assets/` are not processed by Liquid, so they use relative paths.

**Math** uses MathJax from a CDN. In chapter Markdown, write inline math as `$$...$$` within a paragraph or `\\(...\\)`, and display math as `$$` on its own lines. Single `$` is not configured as a delimiter, and single-backslash `\(` or `\[` is broken by kramdown and shows as raw LaTeX. For absolute values in inline math use `\lvert ... \rvert`, because `|` can start a kramdown table.

**Interactive pages** (`assets/interactive/*.html`) are self-contained: each has its own CSS, HTML and script, with no shared code. The `*-3d.html` pages use three.js (loaded from a CDN by import map); `plasticity-hardening-force.html` is 2D, drawn as SVG without any library. A fix to common behavior has to be repeated in every file.

- Chapters link to them with `{:.interactive-cta target="_blank" rel="noopener"}`; each page has a hardcoded back link to its chapter (`../../chapters/<slug>/`).
- In the 3D pages, `toThree()` maps math coordinates (x, y, z) to three.js as (x, z, -y), so z points up and the system stays right-handed. Keep the minus sign: without it the scene is mirrored and the right-hand rule fails.
- Start a new 3D page by copying a `matrix-*`, `tensor-*` or `plasticity-*-3d` page, and a new 2D page from `plasticity-hardening-force.html`.
- Panel `<h2>` headings are uppercased by CSS, so keep symbols and units out of them (σ would become Σ).

**Python windows** (`_includes/python-window.html`, used in all chapters except the appendix) are collapsed `<details>` that run Python in the browser with Pyodide from a CDN. `assets/js/python-editor.js` adds syntax colors, line numbers and indentation to the textarea, `python-window.js` handles the buttons and output, and `python-worker.js` runs the code in a web worker. All windows on a page share this one interpreter, which starts loading when the first window is opened (about 9 MB the first time); variables do not carry over between runs. The chapter puts the program into `{% capture python_code %}` and passes it to the include with a unique `id`, `title`, `rows` (lines + 1), `vectors` (names of the Python variables, e.g. `a,b`), `matrices` (names of 3×3 variables, limited to ±6 or to `matrix_limit`; `symmetric="true"` for stress tensors), optionally `scalar` (variables holding a number, limited to ±3 or to `scalar_limit`, or with an own range as `name:min:max`) and `visual` (the interactive page). After a run the variables are added to the link as `?a=x,y,z&b=x,y,z` (a matrix as nine numbers, row by row), and the 3D page has to read them (see `params` in `vector-3d.html` and `matrix-order-3d.html`). Vector components are limited to ±6 or to `vector_limit`, the input range of these pages. Write the examples with NumPy (`np.array`, `np.linalg.norm`), not with tuples and `math`.

**Exercises** are the section "Úlohy na precvičenie" after "Zhrnutie". Each is a `### Úloha N: …` heading followed by the solution in `<details markdown="1">` with `<summary>Riešenie</summary>`; leave blank lines around the Markdown inside. The solution is wrapped in `<div class="exercise" markdown="1">` together with `{% include exercise-tools.html %}`: `code` is the assignment and `solution` the finished program (used when "Hotové riešenie" is checked) that "Vlož Python" copies into the empty window `python-practice`, and `answers` lists the results for "Testuj" as `label | value; label | x, y, z`, a 3×3 matrix as nine values row by row, and `~x, y, z` where any non-zero multiple is right (`assets/js/exercises.js`); `axes="1,2,3"` renames the components, e.g. for principal directions. Exercises, worked examples and page presets share numbers, also across chapters, so check the others when changing one.

**Theme**: `main.js` stores the light/dark choice in `localStorage["theme"]` and sets `data-theme` on `<html>`. An inline script in `_includes/head.html` and in each interactive page applies it before first paint. Colors are CSS variables, with the dark palette defined twice (`[data-theme="dark"]` and `prefers-color-scheme`); update both.

## Language

All site content and UI text is in Slovak. Chapters use impersonal phrasing, a decimal comma (`0{,}5` in math), unnumbered headings, and a common frame: "Ciele kapitoly" first, "Typické chyby", "Zhrnutie" and "Úlohy na precvičenie" near the end (the appendix is exempt). Logarithmic strain is ε, yield stress σ_k, and the hardening curve is called "krivka spevnenia".
