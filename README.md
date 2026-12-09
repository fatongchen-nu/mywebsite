# Fatong Chen’s personal website

An English portfolio spanning behavioral research, software, and independent creative work. A small Node.js build generates complete HTML pages from structured content. The main site uses HTML and CSS. The archived GA4 dashboard uses the original standalone JavaScript and a public sample data summary.

## Preview locally

Open `dist/index.html` in your browser after a local build. Navigation and the PDF link work from disk. Use the browser’s PDF viewer to save a copy.

To preview over HTTP, use Node.js 22 or later and Python 3.

```sh
npm run preview
```

Open http://127.0.0.1:4173. Stop the preview with Ctrl+C. Run `npm run build` after content or style changes, then reload the browser. To use a different port, run `PORT=4180 npm run preview`.

## Build

```sh
npm run build
```

The build recreates `dist/`. To generate deployment-style links and canonical metadata for a known GitHub Pages URL, set `SITE_URL` to the full base URL, including the repository name for a project site.

```sh
SITE_URL=https://fatongchen-nu.github.io/personal-website/ npm run build
```

Run a plain build afterward to return to the version designed for browsing from disk.

## Source layout

| Path | Purpose |
| --- | --- |
| `content/portfolio.mjs` | Profile, affiliations, and research and original project entries |
| `content/selected-work.mjs` | Additional project, leadership, and playground entries |
| `assets/` | Stylesheet, favicon, screenshots, and a standalone demo |
| `.openai/hosting.json` | Sites deployment configuration |
| `scripts/build.mjs` | Page layouts and static site generator |
| `scripts/preview.mjs` | Local preview |
| `.github/workflows/pages.yml` | Manual GitHub Pages deployment |
| `CONTENT_REVIEW.md` | Local editorial review checklist, excluded from Git and build output |

## Update the site

- Edit an entry in `content/` to update its summary, current status, methods, or section text. Keep its slug stable to preserve inbound links.
- To add a project, add an entry with a unique lowercase hyphenated slug, a group of `research`, `projects`, `playground`, or `entrepreneurship`, a title, role, status, summary, topics, and a list of heading and paragraph pairs. The detail page is built automatically. Add each new Projects or Playground slug to one of that index’s categories in `scripts/build.mjs`. The homepage’s featured entries are also selected by slug there.
- For additional project images, add cleared media under `assets/work/` and supply descriptive alt text, a caption, and intrinsic dimensions in the entry. An optional section title places a figure within a case study.
- Edit `profile.email`, `profile.github`, or `profile.linkedin` to update contact links. Leave `linkedin` empty until a URL is available.

## Hosting

The Sites project serves the static `dist/` output. Use its public origin as `SITE_URL` for production builds. The following manual workflow is available if the portfolio is later moved to GitHub Pages.

### GitHub Pages

1. Review the website and its downloadable PDF with the local `CONTENT_REVIEW.md`.
2. Create a separate GitHub repository, such as `personal-website`, and push this project’s source to its default branch. Keep local review notes and supporting materials outside the remote.
3. Under **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source.
4. Under **Actions → Publish to GitHub Pages**, run the workflow from the default branch. It builds the site with the URL returned by GitHub Pages and uploads only `dist/`. Subsequent changes can use the same manual workflow.
5. Open the resulting Pages URL and check the homepage, a nested project page, and a project image.

[GitHub Pages publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
