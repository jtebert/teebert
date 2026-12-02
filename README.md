# Teebert Industries

Static site for [teebert.co](https://teebert.co), built with [Astro](https://astro.build).

## Develop

```sh
npm install
npm run dev      # local server at http://localhost:4321
npm run build    # output in dist/
```

## Edit

- Pages: `src/pages/`
- Contact email and capability cards: `src/site.ts`
- Colors, fonts, and layout: `src/styles/global.css`
- Logo: the header is built in `src/components/Brand.astro` (SVG T-rex plus live text). For use
  elsewhere, `teebert-industries-logo-v2.svg` (dark backgrounds) and
  `teebert-industries-logo-v2-light.svg` (light backgrounds) have the lettering converted to
  paths. `src/assets/trex-path.ts` and `public/favicon.svg` also contain the T-rex outline.

## Deploy

Pushing to `main` builds and deploys to GitHub Pages. One-time setup:

1. In the repository's **Settings → Pages**, set the source to **GitHub Actions** and the custom
   domain to `teebert.co`.
2. At the domain's DNS provider, add the records listed in GitHub's
   [custom domain guide](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site).
3. Make sure `contact@teebert.co` receives mail.
