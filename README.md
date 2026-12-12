# erfanhita.com

Official bilingual (`EN` root + `/fa/` RTL) personal website and engineering/SEO portfolio of **Erfan Hita (عرفان هیتا)**, built with **Astro** (`output: 'static'`) and deployed to **GitHub Pages** behind **ArvanCloud CDN**.

## Architecture

- **Framework:** Astro `5.x` static-first SSG (`trailingSlash: 'always'`) + GSAP interactive islands
- **Pillars:**
  - Technical SEO & Architecture (`/seo/`, `/fa/seo/`)
  - Multi-Platform Software Engineering (`/developer/`, `/fa/developer/`)
- **Flagship Projects:** `SerpTect`, `ARZHIVA`, `RATA Note`, `Babri Khan`
- **Deployment:** Automated build & deploy via [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)

## Local Development

```bash
cd web
npm ci
PUBLIC_ALLOW_INDEXING=false npm run dev
```

To build the static production bundle:

```bash
cd web
PUBLIC_ALLOW_INDEXING=false npm run build
```
