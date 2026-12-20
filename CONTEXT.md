# research_blogs

A site of blog posts about research, built with Astro and published to GitHub Pages at https://sounakban.github.io/research_blogs/. Setup, preview, publishing and how to add a post are in `README.md`.

## Layout

```
astro.config.mjs                     site address and base path (/research_blogs), integrations, font, root redirect
src/content.config.ts                the posts collection: one folder per post, and the front-matter fields
src/content/posts/<name>/index.mdx   one post; the folder name is the post's address
src/pages/[slug].astro               one page per post
src/pages/rss.xml.js                 RSS feed of all posts
src/layouts/Post.astro               the page around a post: title, authors, date, links, then the body and the footer
src/components/                      BaseHead (page metadata), Figure, EmbedOnClick, FormattedDate, Footer
src/lib/url.ts                       withBase(), which prefixes site-relative URLs with the base path
src/lib/figure-numbers.mjs           numbers each post's figures at build time and fills in empty links to them
src/styles/global.css                the site's only style file; its settings section sets the look of every post
public/favicon.svg, favicon.ico      the site's icon, the initials "SB"; pages without an icon of their own use it
public/<name>/                       a post's figures, animations and demo pages, served unchanged
public/ccdip/demo/                   the playable driving task: index.html runs the game in the browser with Pyodide;
                                     drive_env/ and LICENSE are copies from the CCDIP_Experiments repository
.github/workflows/deploy.yml         builds the site and publishes it, when run from the Actions tab
```

## Conventions

- **Base path:** the site lives under `/research_blogs/`, so internal links are built with `withBase()`. Redirect targets in `astro.config.mjs` are the exception, written out in full, because Astro does not prefix them.
- **Assets in `public/`:** files there are served unchanged, so animated GIFs keep their animation; images under `src/` would pass through Astro's image pipeline, which turns a GIF into a still image.
- **Styles:** layouts, components and posts carry no styles; everything is in `src/styles/global.css`. Demo pages under `public/` are the exception: each is a standalone page shown inside a frame, outside the site's layout, so it carries its own styles.
- **The CCDIP demo's game files:** `public/ccdip/demo/drive_env/` holds the code repository's browser game (`drive_env/` at commit `c44ceee1d2c4395c808381b6cad6615ad03eec5d`). The Python files are unedited copies. The sprites are shrunk to 256 pixels on their longest side, because the game draws none larger than 135 pixels and the originals total 27 MB. To change the game, change it in the code repository and copy the files again.
- **No listing page:** the site root redirects to the CCDIP post.
- **Icons:** each post has its own browser-tab icon, set by `icon` in its front matter (the CCDIP post uses the game's ego-car sprite, `public/ccdip/icon.png`); BaseHead falls back to the site's icon when a page sets none. The site icon's letters are outlines of Atkinson Hyperlegible Bold, the site's font, so it looks the same whatever fonts the reader has.
