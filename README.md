# SliceCraft

Angular site for Stephanie Sigler's custom hand-painted 3D-printed house ornaments.
The live site is [https://www.slicecraft.co](https://www.slicecraft.co). Orders go to the
[Slice Craft Etsy shop](https://www.etsy.com/shop/slicecraft).

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 7.2.3.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The homepage is `/`.
Old `/home` and `/blog` URLs redirect there in the Angular router.

## Build

This Angular 8 app builds on Node 16. Node 22 also works for production builds when
the OpenSSL legacy provider is enabled. Unit tests should run on Node 16.

```
npm ci --ignore-scripts --legacy-peer-deps
npm run build:prod
```

On Node 22, prefix the build with `NODE_OPTIONS=--openssl-legacy-provider`.

`build:prod` writes the Angular app to `dist/slice-craft` and then adds the GitHub Pages
files crawlers need: `404.html`, `CNAME`, `robots.txt`, `sitemap.xml`, `.nojekyll`, and
static redirects for `/home`, `/blog`, and `/blog/finishing`.

## Running unit tests

```
npm test -- --watch=false
```

Use Node 16 for this command.

## Deploy

GitHub Pages publishes the `gh-pages` branch to `www.slicecraft.co`.
Merges and pushes to `master` run `.github/workflows/deploy.yml`, which rebuilds the
Angular app and publishes `dist/slice-craft` to `gh-pages`. The same workflow can be
started manually with **workflow_dispatch**. The published files keep `CNAME`
(`www.slicecraft.co`), `robots.txt`, `sitemap.xml`, and `404.html`.

No GitHub Pages settings change is required: Pages already serves the `gh-pages`
branch and the custom domain.

A manual fallback is still available:

```
npm run deploy
```

After a deploy, confirm:

- `https://www.slicecraft.co/` returns HTTP 200
- `https://www.slicecraft.co/home` ends on the homepage
- `https://www.slicecraft.co/robots.txt` and `/sitemap.xml` return 200

Then, in Google Search Console, resubmit the sitemap and request indexing for
`https://www.slicecraft.co/`.

## Fact Faceoff pages

The app landing page, support page, and privacy policy are static files in
`src/fact-faceoff/`. Angular's assets configuration copies this directory to
`/fact-faceoff/` in production builds. They can also be published directly to
the matching directory on `gh-pages` without rebuilding the older Angular app.
Keep the source directory and published copy in sync.

To preview just these pages, run `python3 -m http.server 8095 --directory src`
and open `http://localhost:8095/fact-faceoff/`. The pages use locally hosted
Fredoka and Nunito fonts. Their font licenses are included in the directory.

## Website analytics

The main Angular website loads PostHog through `src/assets/analytics.js`.
It uses the public project token and US Cloud ingestion host. Page views follow
history changes. The main site is a single landing page for custom house
ornaments, with orders handled on Etsy. Former `/home` and blog URLs redirect to
the homepage. Etsy buttons emit `shop_clicked` with their placement in `location`.
Local previews do not load the SDK. Session replay is disabled. The standalone
Fact Faceoff pages do not load this script.

## Homepage assets

`src/assets/img/slice-craft-logo.svg` is exported from the selected color logo
artboard in the Affinity document `new slice craft logo.afdesign`.
`src/assets/img/custom-house-detail.jpg` is a product photo from our Etsy listing:
https://www.etsy.com/listing/1137916249/custom-3d-home-replica-handpainted

The comparison gallery uses three original paired photos from the same listing.
Each file contains both the house and its ornament. CSS displays the relevant
half in the labeled comparison, without changing the original photographs.

`src/assets/img/stephanie.jpg` is the supplied portrait, resized for web display.
