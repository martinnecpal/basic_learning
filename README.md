# basic_learning

Study material in Slovak that explains vectors, matrices, tensors and
plasticity. Must-know material before learning modeling and simulation of
forming processes.

This is a static [Jekyll](https://jekyllrb.com/) site with a collapsible
chapter menu on the left and one page per chapter (`_chapters/`):

1. Vektory (vectors)
2. Matice (matrices)
3. Tenzory (tensors)
4. Plasticita pri tvárnení (plasticity in forming)
5. Základy algebry (basic algebra, as an appendix)

The four main chapters contain worked examples, exercises with collapsible
solutions and links to interactive visualisations
(`assets/interactive/`), which are standalone HTML pages.

## Running locally

```bash
bundle install
bundle exec jekyll serve
```

`_config.yml` sets `baseurl: "/basic_learning"` to match the deployed
project page, so the dev server serves under that same path too — open
<http://localhost:4000/basic_learning/> (not the bare root).

## Adding a chapter

Add a new Markdown file to `_chapters/` with front matter like:

```yaml
---
title: My New Chapter
slug: my-new-chapter
order: 5
summary: One sentence describing the chapter.
mathjax: true
sections:
  - id: some-heading
    title: Some Heading
---
```

Each entry in `sections` should match the auto-generated id of a `##`
heading in the chapter body (kramdown lowercases the heading and replaces
spaces with dashes, diacritics are kept), so the sidebar can deep-link to it
and show/hide the chapter's sub-sections.

`order` sets the position and the displayed number of the chapter. The
appendix comes last, so raise its `order` when adding a chapter before it.

## Deploying to GitHub Pages

The site is published directly from the `main` branch (**Settings → Pages →
Build and deployment → Source: Deploy from a branch**), so every push to
`main` goes live. It is served at
`https://martinnecpal.github.io/basic_learning/`, which redirects to
`https://www.martinnecpal.aiplaces.org/basic_learning/`.

There is also a workflow at `.github/workflows/pages.yml` that builds and
deploys on every push to `main`, for use if Pages is switched to
**Source: GitHub Actions** instead.

If the site is ever moved to a user/org root site
(`https://<user>.github.io/`) instead of a project path, change `baseurl`
back to `""` in `_config.yml`.
