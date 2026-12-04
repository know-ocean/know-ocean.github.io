# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

KnowOcean: a Jekyll static site (blog + podcast) deployed to GitHub Pages. No JS build tooling or test suite; only Ruby/Bundler (Ruby 3.3) plus vanilla JS/CSS. [README.md](README.md) documents routes, publishing workflow and deployment; [docs/PODCAST.md](docs/PODCAST.md) covers podcast feed config; [docs/brand.md](docs/brand.md) covers visual guidance. `plan.md` is the original project brief, not current documentation.

## Commands

```sh
bundle install
bundle exec jekyll serve                       # dev server at http://localhost:4000/
bundle exec jekyll clean && bundle exec jekyll build   # clean build check
```

Restart the server after editing `_config.yml`. Always preview via Jekyll, not by opening HTML from disk. On Windows, use native PowerShell with the RubyInstaller `bin` on `PATH`. There are no tests or linters; CI (`.github/workflows/pages.yml`) just builds and checks that `index.html`, `feed.xml`, `sitemap.xml` and `podcast/feed.xml` exist and are nonempty. `_site/` and `.jekyll-cache/` are generated; never edit them.

## Architecture

- **Not the default GitHub Pages Jekyll build.** Deployment uses a GitHub Actions workflow because the custom generator in `_plugins/editorial.rb` is needed (Pages' safe mode would skip it). The workflow overrides `url`/`baseurl` from the Pages origin/base path, so use `relative_url` for internal links/assets and `absolute_url` for canonical/feed URLs. Never hard-code the repo name or localhost.
- **Editorial generator** (`_plugins/editorial.rb`): paginates the blog (`/blog/`) and generates category/tag archive pages (`/blog/category/<slug>/`, `/blog/tag/<slug>/`) with `page/N/` pagination (`editorial_page_size` in config, default 10). It also fills `site.data.editorial_categories`/`editorial_tags`, which includes and pages consume. Topics in `_data/topics.yml` get category pages even with zero posts; category names must match topic names exactly.
- **Pages** live in `pages/` with explicit `permalink`s (not driven by navigation). Navigation is `_data/navigation.yml`; social links `_data/social.yml` (optional); authors `_data/authors.yml` (post `author:` is a key into it).
- **Content collections**: posts in `_posts/` and the `episodes` collection in `_episodes/` (permalink `/podcast/episodes/:name/`). Neither directory exists yet. Defaults in `_config.yml` assign the `post`/`episode` layouts.
- **Podcast**: `pages/podcast-feed.xml` is the RSS template, driven by `_data/podcast.yml`; `_includes/podcast/feed-eligible.html` decides which episodes enter the feed, and `catalog.html` is the shared episode listing logic. A published episode page doesn't imply a feed item, and `advertise_feed` only affects the Subscribe button.
- **Search**: `pages/search-index.liquid` generates `/search.json` (a `.liquid` file so JSON formatters don't mangle tags); `assets/js/search.js` consumes it. Front matter `search: false` excludes from the index; `sitemap: false` and `noindex` are separate controls.
- **Styling/JS**: single stylesheet `assets/css/site.css`; `assets/js/article-toc.js` builds the client-side table of contents.
- `_tools/*.ps1` are PowerShell scripts for regenerating brand/home images.
- Treat published permalinks as stable.
