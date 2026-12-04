# Content guide: adding and editing site content

How to change what's on each page, and which changes have to be made in more than one place. For the podcast feed and episode fields see [PODCAST.md](PODCAST.md); for build and deployment see the [README](../README.md); for colours, fonts and images see [brand.md](brand.md).

**Workflow for any change:** edit the file, run `bundle exec jekyll serve`, check the page at `http://localhost:4000/`, then commit to `main` (GitHub Actions publishes it). Hard-refresh (Ctrl+Shift+R) if the browser seems to show old styling. Restart `jekyll serve` after editing `_config.yml`.

## Where to edit each page

| Page (URL) | What you edit | Notes |
| --- | --- | --- |
| **Home** `/` | `index.html` | Cover text ("Reading the ocean.", the standfirst, the "Read the latest" link), the About blurb and the layout live in this file. Articles and the latest episode appear automatically. |
| **Blog** `/blog/` | Add Markdown files in `_posts/` | The listing, yearly archive, category pages and tag pages are generated. Don't hand-edit them. |
| **An article** | `_posts/YYYY-MM-DD-short-title.md` | See "Add an article" below. |
| **Podcast** `/podcast/` and its sub-pages | `_data/podcast.yml` for show details, `_episodes/<slug>.md` for episodes | Intro text on `/podcast/` comes from `podcast.yml` `description`. `/podcast/about/` shows `description` plus `about`. Platform buttons come from `platforms`. |
| **Explore sub-pages** `/explore/topics/`, `/explore/authors/`, `/explore/archive/` | Nothing to write | Lists topics (`_data/topics.yml`), authors (`_data/authors.yml`) and the combined archive automatically. Intro text is in `pages/explore*.html`. |
| **About** `/about/` | `pages/about.html` | |
| **Mission** `/about/mission/` | `pages/about-mission.html` | |
| **Editorial approach** `/about/editorial-approach/` | `pages/about-editorial-approach.html` | |
| **About the author** `/about/author/` | `_data/authors.yml` | Photo, role, bio, background, career summary, experience list and links all come from the data file. The page template is `pages/about-author.html`. |
| **Partnerships** `/about/partners/` | `pages/about-partners.html` | Disclosure page. |
| **Contact** `/contact/` | `email` in `_config.yml`; wording in `pages/contact.html` | With no email set, the page says it isn't accepting messages. |
| **Newsletter** `/newsletter/` | `newsletter_url` in `_config.yml`; wording in `pages/newsletter.html` and `_includes/newsletter.html` | Blank means a "not open yet" notice. The signup form is at your email provider, not on this site. |
| **Disclaimer** `/disclaimer/` | `pages/disclaimer.html` | See "Disclaimer wording" below. |
| **Privacy / Terms** | `pages/privacy.html`, `pages/terms.html` | Both are still placeholders. Replace them before enabling a newsletter provider or analytics. |
| **Search** `/search/` | Nothing to write | Built from `/search.json`. A page or post with `search: false` in its front matter is left out. |
| **404** | `pages/404.html` | |

### Add an article

Create `_posts/2026-12-01-short-title.md`. The date in the file name sets the URL, so choose it carefully and treat published URLs as permanent.

```yaml
---
layout: post
title: "Article title"
subtitle: "Optional deck line (shown instead of description)"
description: "One or two sentences for search results and sharing."
author: jason-conner
categories: [Marine careers]
tags: [bering sea, surveys]
featured: false
---
```

- `author` must match a key in `_data/authors.yml` (currently `jason-conner`). A wrong key shows the raw text as the byline.
- `categories` should use the **exact** topic names in `_data/topics.yml` (Ocean observation, Marine ecosystems, Coastal change, Marine careers). A category that isn't in that file still gets an archive page, but it won't appear in the header topic bar or the home page topic list.
- `featured: true` puts the article at the top of the home page. If several are featured, the newest wins, so unset the old one.
- Photo: add `featured_image`, `image_alt` and optionally `image_caption`. Put the file in `assets/images/` and credit the source.
- Headings: two or more H2/H3 headings automatically produce a contents list (`toc: false` turns it off).
- Drafts: `published: false` hides a post without deleting it.

### Add or edit an episode

Add `_episodes/<slug>.md`. The front matter fields (audio URL, duration, guest, chapters and so on) are listed in [PODCAST.md](PODCAST.md). The feed only works once `_data/podcast.yml` has `owner_name` and `owner_email`, and episodes need valid audio.

### Add a topic

Add a `name` and `description` to `_data/topics.yml`. It appears in the header topic bar, on the home page and on Explore, and gets a category page even before it has articles. Spell the name exactly the same way in posts.

### Add a standalone page

Copy a file such as `pages/about-mission.html`, then set `layout: page`, `title`, `description` and an explicit `permalink`. Add it to `_data/navigation.yml` if you want a link.

## Things that live in more than one place

When you change one of these, change all the places listed.

| If you change… | Update all of these |
| --- | --- |
| **Site name** ("KnowOcean") | `title` in `_config.yml` (feeds the header, footer, page titles, web manifest and feeds). Also hard-coded in: `_includes/footer.html` (disclaimer and coffee lines), `pages/about*.html`, `pages/disclaimer.html`, `pages/newsletter.html`, `pages/podcast*.html`, `_data/podcast.yml`, `README.md`, and the text drawn into the share card and podcast cover (`_tools/make-brand-images.ps1`, then regenerate, see "Images"). The compact logo and the supplied logo files show the name too. Search the project for the old name. |
| **Tagline** ("From Zooplankton to Cetaceans" / "Observations from a Life at Sea") | `description` in `_config.yml` (site-wide description and the footer line) · header tagline in `_includes/header.html` · cover label and italic subtitle in `index.html`, plus the home page `description` in its front matter · `pages/about.html` `description` · `pages/podcast.html` `description` · `_data/podcast.yml` `description` · `README.md` · the share card in `_tools/make-brand-images.ps1` (then regenerate). |
| **Podcast title** | `title` in `_data/podcast.yml` is the one real source. It feeds the RSS channel title, the episode page header and the structured data. Also check: the eyebrow "KnowOcean audio" in `pages/podcast.html`, the "PODCAST" word on the cover artwork (`_tools/make-brand-images.ps1`, then regenerate), the text in `pages/podcast-about.html` and `about:` in `podcast.yml`, and the show name inside podcast apps and directories, which you change at each directory, not here. Changing the title after you submit the feed to directories can create a mismatch there. |
| **Podcast description** | `description` in `_data/podcast.yml` (feed, `/podcast/`, `/podcast/about/`). The tagline lists above also mention it. |
| **Your name, role or bio** | `_data/authors.yml` (author page, article bylines and author boxes, structured data). Also written by hand in: `index.html` (cover byline and About blurb), `pages/about.html`, `pages/about-author.html` front matter, `pages/disclaimer.html`, and `author` in `_data/podcast.yml`. |
| **Author ID** (`jason-conner`) | The key in `_data/authors.yml`, `author:` in every post, and the references in `index.html`, `_includes/footer.html` and `_includes/head.html` that look up `jason-conner`. |
| **Contact email** | `email` in `_config.yml` only (Contact page and footer). The podcast owner email is separate, in `_data/podcast.yml`, and is public in the feed. |
| **Social links** | `_data/social.yml` (footer) and `links` in `_data/authors.yml` (author page and search-engine `sameAs` data). Keep them the same. |
| **Buy Me a Coffee link** | `support_url` in `_data/authors.yml` (feeds the footer and the author page). Remove the line to hide both. |
| **Disclaimer wording** | The full text in `pages/disclaimer.html`, the footer line in `_includes/footer.html`, and the short sentence in the About blurb in `index.html`. The podcast description and your social bios aren't covered by the site footer, so add a line there too. |
| **Topics** | `_data/topics.yml`, plus the `categories:` in each post (names must match exactly). The home page, header topic bar and Explore read the file. |
| **Navigation** | Header links come from `primary` in `_data/navigation.yml`. The footer links are the separate `footer` list in the same file. The **Search** link in the header is hard-coded in `_includes/header.html`. |
| **Hero image** | The `<img>` in `index.html`. Source is `assets/images/marinelife_banner_main.png`; regenerate the web sizes with `_tools/make-hero-images.ps1`. If you swap artwork, update the `alt` text and `width`/`height`. |
| **Logo / social card / podcast cover** | Edit `_tools/make-brand-images.ps1`, then run it (see "Images"). Replace the square master `assets/images/brand/logo.png`; the script derives the favicons, header image, app icons, share card and podcast cover from it. |
| **Colours and fonts** | `:root` variables and `@font-face` at the top of `assets/css/site.css`; update `docs/brand.md`'s contrast table if you change colours. The theme colour in the page head and `site.webmanifest` is set separately (`#082832`). |

## Images

Run from the repository root in Windows PowerShell:

- `& .\_tools\make-hero-images.ps1` resizes the home page sketch into `marinelife-banner.jpg` and `marinelife-banner-small.jpg`.
- `& .\_tools\make-brand-images.ps1` regenerates the favicons, header logo, app icons, the 1200×630 share card and the podcast cover from the supplied logo, including the tagline and name text.

Commit the regenerated PNG and JPEG files as well as the scripts. Social networks cache share cards, so a new card may not appear on old links right away.

## Settings that switch features on and off

| Setting | Where | Effect |
| --- | --- | --- |
| `email` | `_config.yml` | Contact page, footer mail link |
| `newsletter_url` | `_config.yml` | Turns the newsletter signup from "not open yet" into a link |
| `advertise_feed` | `_data/podcast.yml` | Shows the RSS button on the Subscribe page and the feed link in the page head. It does not turn the feed on or off. |
| `platforms` | `_data/podcast.yml` | Podcast-app buttons on the Subscribe page |
| `owner_name` + `owner_email` | `_data/podcast.yml` | Both are needed for the feed's owner block; the email is public |
| `editorial_page_size` | `_config.yml` | Articles per listing page (default 10) |
