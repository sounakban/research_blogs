# research_blogs

Contains blog posts about research I conducted. The site is published at https://sounakban.github.io/research_blogs/.

| Post | Source |
|---|---|
| Inferring how people think from how they drive (CCDIP) | [src/content/posts/ccdip/](src/content/posts/ccdip/index.mdx) |

## Preview and build

Requires Node.js 22.23.4 or newer.

```sh
npm install        # once, and again after package.json changes
npm run dev        # live preview at http://localhost:4321/research_blogs/
npm run build      # builds the site into dist/
npm run preview    # serves the built site from dist/
```

## Adding a post

1. Create `src/content/posts/<name>/index.mdx`. The folder name becomes the post's address: `https://sounakban.github.io/research_blogs/<name>/`.
2. Fill in the front matter. The fields are defined in `src/content.config.ts`: `title`, `description`, `pubDate` and `authors`, and optionally `updatedDate`, `links` (shown under the title), `image` (the preview image for link cards) and `icon` (the post's browser-tab icon, a path under `public/` such as `<name>/icon.png`; without it, the post shows the site's icon).
3. Put the post's figures, animations and demo pages in `public/<name>/`. Show a figure with the `Figure` component, `<Figure src="<name>/figure.png" alt="...">Caption</Figure>`; clicking a figure opens the image at full size, so export detailed diagrams at a resolution that holds up when enlarged. Figures are numbered in page order when the site is built, and each caption starts with its number. To refer to a figure in the text, give it an `id` (`<Figure id="setup" ...>`) and link to it with no link text, `[](#setup)`; the build fills in "Figure 2" or whatever its number is, and stops with an error if no figure has that id. Embed a page that should load only when the reader asks for it, such as a demo, with `EmbedOnClick`.

The site has no page listing the posts; its root redirects to the CCDIP post (`redirects` in `astro.config.mjs`).

## Changing the look

Every page uses one style file, `src/styles/global.css`, so an edit there restyles every post. The settings at its top (colors, text size, column width, heading sizes) are the place to start.

## Publishing

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages when it is run from the Actions tab. One-time repository setting: Settings > Pages > Build and deployment > Source: "GitHub Actions".

## License

The posts' text and figures are licensed under [CC BY 4.0](LICENSE). The site's code (layouts, components and demo pages) is licensed under the [MIT License](LICENSE-CODE). The driving-task files in `public/ccdip/demo/drive_env/` are copied from the [CCDIP_Experiments](https://github.com/sounakban/CCDIP_Experiments) repository and keep its [MIT License](public/ccdip/demo/LICENSE).
