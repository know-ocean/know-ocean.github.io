# KnowOcean Repository Instructions

This repository powers the static **KnowOcean** website (`knowocean.org` / GitHub Pages) using **Jekyll** and the **Alembic** theme. Keep changes focused, lightweight, and easy to verify locally.

## Project Context & Stack
- **Static site generator:** Jekyll with the Alembic theme (`_layouts`, `_includes`, `_sass`/`assets`, `_posts` or site content directories).
- **Content source:** Markdown posts/notes authored in Obsidian and published into the site workflow; preserve YAML front matter conventions (such as boolean `published` flags rather than quoted strings).
- **Visual direction:** Ocean-inspired styling (`#6cb4b8`, `#11404d`, `#eef5f6`) and clean typography/imagery when updating styles or templates.

## Working Style & Guardrails
- **Minimal, scoped edits:** Only modify files directly relevant to the requested task; avoid sweeping refactors or unrequested dependency/plugin additions.
- **No secrets or sensitive data:** Never commit API keys, tokens, credentials, private/non-public research data, or sensitive personal/financial information.
- **Workflow & history safety:** Be extra cautious with GitHub Actions workflows, repository permissions, `_config.yml`, `CNAME`, and any repository/history migration steps.
- **Verify locally:** When changing templates, styles, config, or build scripts, check that the Jekyll site builds cleanly (`bundle exec jekyll build`) and review `git diff` before finishing.