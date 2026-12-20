# Ankit Bhagat — Résumé

An HTML-first résumé for Ankit Bhagat, with a one-click PDF download. The page is fully static and has no build step, runtime framework, or third-party requests.

![Ankit Bhagat résumé preview](images/og-image-full-stack.jpg)

## Features

- **Semantic, responsive résumé:** readable native HTML on phones, tablets, and desktops.
- **Light, dark, and system themes:** applied before first paint, persisted locally, and announced through an accessible toggle.
- **One-click PDF:** `/files/ankit-resume.pdf` is fetched only when someone downloads it.
- **Fast and self-contained:** self-hosted fonts, a 6.7 KB avatar, no PDF.js, and no CDN dependencies.
- **Print-ready:** a dedicated print stylesheet produces a clean paper version.
- **Complete metadata:** Open Graph/Twitter previews, canonical URL, JSON-LD `ProfilePage`, sitemap, robots file, and web manifest.
- **Hardened delivery:** strict Content Security Policy, security headers, and asset-specific cache policies in `vercel.json`.

## Project structure

```text
index.html                  # Semantic résumé, metadata, and inline SVG icon sprite
css/resume.css              # Theme tokens, responsive layout, and print styles
js/theme.js                 # Pre-paint theme selection and toggle behaviour
fonts/                      # Self-hosted Fraunces + Hanken Grotesk (with OFL licences)
images/avatar-160.{webp,jpg}# Header portrait (160 × 160)
images/og-image-full-stack.jpg # 1200 × 630 social preview card
icons/                      # Favicons and web manifest icons
files/ankit-resume.pdf      # Downloadable PDF résumé
files/ankit-resume.tex      # LaTeX source for the PDF
site.webmanifest            # PWA metadata
robots.txt / sitemap.xml    # Search engine discovery
vercel.json                 # Static hosting, headers, and favicon rewrite
.github/workflows/resume.yaml # Optional manual Overleaf → PDF update workflow
```

## Preview locally

There is no build step or dependency install. Serve the project root with any static file server:

```sh
python3 -m http.server 8000
# or
npx serve
```

Open `http://localhost:8000`. Use a local server rather than opening `index.html` directly, because assets are referenced from the site root.

## Updating the résumé

- **Website content:** edit `index.html`. The visual system lives at the top of `css/resume.css` (`--paper`, `--ink`, `--accent`, fonts, spacing, and theme values).
- **Downloadable PDF:** replace `files/ankit-resume.pdf` with a newly compiled PDF and keep it in sync with the HTML. The LaTeX source is `files/ankit-resume.tex`.
- **Avatar or social card:** replace `images/avatar-160.webp` + `.jpg` (160 × 160) or `images/og-image-full-stack.jpg` (1200 × 630). Update the metadata URLs if the production domain changes.
- **Fonts:** font files are cached as immutable. If you replace a font, give it a new filename (or update the cache rule in `vercel.json`).

### Automated PDF updates

The `Update Resume` workflow is manual (`workflow_dispatch`). Configure these repository secrets under **Settings → Secrets and variables → Actions**:

| Secret | Required | Purpose |
| --- | --- | --- |
| `OVERLEAF_PDF_URL` | Yes | Direct Overleaf PDF build/download URL |
| `OVERLEAF_COOKIE` | Only if Overleaf requires auth | Session cookie header value |

The workflow validates that the download is a PDF before opening a pull request. Never commit an Overleaf session cookie; if one is ever exposed, revoke that session and replace the secret.

## License

Code and résumé content are provided under the MIT License. Bundled fonts are licensed under the SIL Open Font License; see `fonts/OFL-Fraunces.txt` and `fonts/OFL-HankenGrotesk.txt`.

## Contact

Ankit Bhagat — [ankitbhagat.dev@gmail.com](mailto:ankitbhagat.dev@gmail.com)
