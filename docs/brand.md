# KnowOcean brand and image register

Source audit: 20 November 2026. KnowOcean informs the palette; EGU Blogs informs how readers find and scan articles. The publisher supplied the KnowOcean artwork and confirmed permission to use it on this site.

## Reference evidence

**[KnowOcean](https://knowocean.org/).** The homepage delivers its theme CSS in an inline `style` element. The separate [font stylesheet](https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700&display=swap) declares Merriweather 400 and 700. The theme sets Georgia for body copy, bold Merriweather for headings, and a thin green gradient underline for prose links. These are observed site styles, not a formal brand manual.

| Source declaration | Verified role |
|---|---|
| `#05bf85` | Primary accent: links, button backgrounds, quote rules and mobile navigation button. The link hover/focus declaration uses `green` (`#008000`). |
| `#242e2b` | Heading text, footer background and HTML theme color. Not an inferred color sampled from the photograph. |
| `#a8adac` | Secondary neutral: captions, footer links, current navigation item and input borders. |
| `#f9fafa`, `#fafafa`, `#fff` | Feature fallback, code/select surfaces, and button text respectively. The body uses a fixed [ocean image](https://knowocean.org/assets/images/OceanDepths_bg.png), not a single verified brand background HEX. |

The [wave K logo](../assets/images/brand/logo.png) is the single master artwork (square, transparent PNG; there is no SVG). It drives the masthead (`logo_144.png`), the browser favicons (`compact-mark-16.png`/`-32.png`), Apple and Android icons, the social card and the podcast cover. To change it, replace `logo.png` with a square image and run `_tools/make-brand-images.ps1`, which regenerates every derived file.

**Public contact:** No KnowOcean mailbox was verified on the homepage or pages listed in its [sitemap](https://knowocean.org/sitemap.xml) (checked on the KnowOcean host despite the sitemap's Alembic canonical host). The [origin story](https://knowocean.org/blog/2024/11/10/origin-story/) has a recipient-less email **share** link; the [elements page](https://knowocean.org/elements/) shows a sample address. Neither is a contact. The `/contact/` and `/about/` routes returned 404. Obtain a confirmed address from the publisher rather than using a guessed one.

**[EGU Blogs](https://blogs.egu.eu/).** The header groups GeoLog, division blogs and the wider network. The photographic banner leads into paginated entries identified by division, headline, author, date, image, excerpt and read-more link. The footer provides network, division, social and policy navigation. Its [theme CSS](https://blogs.egu.eu/wp-content/themes/vivacity-egu/style.min.css?ver=1794363956) declares Open Sans, compact headline margins and smaller muted `.entry-meta` with dot separators. The design lesson is to keep attribution next to the headline and archives easy to reach, not to copy the theme. The [masthead](https://blogs.egu.eu/wp-content/themes/vivacity-egu/images/logo.svg) and [scalable favicon](https://blogs.egu.eu/wp-content/themes/vivacity-egu/images/favicons/default/favicon.svg) resolve as SVG; the [fallback](https://blogs.egu.eu/wp-content/themes/vivacity-egu/images/favicons/default/favicon.ico) is ICO and the [touch icon](https://blogs.egu.eu/wp-content/themes/vivacity-egu/images/favicons/default/favicon_apple.png) is PNG. EGU states [CC BY 4.0 unless otherwise indicated](https://blogs.egu.eu/copyright/); no EGU content or logo is reused.

## Local palette and contrast

The [site stylesheet](../assets/css/site.css) retains the source accent, ink and gray. Paper (`#fbfaf5`), section surface (`#eeefe7`), dark link (`#006a4b`), muted text (`#52615b`), divider (`#cbcec3`) and cover emphasis (`#b6e4cc`) are local adaptations. Navigation inherits its section's text color. Headings and prose use self-hosted Source Serif 4 (variable, SIL OFL), navigation and meta text use self-hosted Inter (variable, SIL OFL), and monospace labels use the system font. Latin-subset WOFF2 files live in `assets/fonts/`; Georgia and system sans are the fallbacks. The browser theme and card titles use the logo's deep blue `#082832`.

[WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), calculated from linearized sRGB relative luminance, rounded to two decimals:

| Foreground | On paper | On section surface | On ink |
|---|---:|---:|---:|
| Ink | 13.39:1 | 12.09:1 | — |
| Dark link | 6.35:1 | 5.73:1 | 2.11:1 |
| Muted text | 6.24:1 | 5.63:1 | 2.15:1 |
| Source accent | 2.28:1 | 2.06:1 | 5.86:1 |
| Source gray | 2.18:1 | 1.96:1 | 6.16:1 |

Use ink, dark link or muted text on light surfaces; use paper, accent or source gray on ink. The cover's pale emphasis on ink is 9.97:1. The source green fails even the 3:1 large-text threshold on paper; the decorative divider on paper is only 1.53:1 and must not be the sole indicator of a control or state. These checks cover named solid-color pairs, not every rendered page or interaction.

## Artwork and reproduction

**Hero:** a pencil sketch of marine life (`assets/images/marinelife_banner_main.png`, 1024 × 1024) supplied by the publisher. The author portrait (`sponge_jc.jpg`) is the publisher's own photograph.

From the repository root, run `& .\_tools\make-hero-images.ps1` in Windows PowerShell (System.Drawing, no network) to regenerate the hero JPEGs from the PNG source. Generated assets are static and need no generator at site build time.

| Output | Decoded pixels | File bytes |
|---|---:|---:|
| [Mobile hero JPEG](../assets/images/marinelife-banner-small.jpg) | 640 × 640 | 112,377 |
| [Large hero JPEG](../assets/images/marinelife-banner.jpg) | 1024 × 1024 | 338,078 |

To regenerate only the branding, run `& .\_tools\make-brand-images.ps1` in Windows PowerShell. The [offline generator](../_tools/make-brand-images.ps1) uses the supplied transparent PNG for a 192 px Android icon, a padded 512 px maskable icon, a [1200 × 630 social card](../assets/images/brand/social.png), and an [opaque 3000 × 3000 podcast cover](../assets/images/brand/podcast-artwork-template.png). The cover is configured as show artwork; episode-specific images still take precedence. No public reuse license or podcast directory submission is implied.