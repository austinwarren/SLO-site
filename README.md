# Satin Love Orchestra

Promotional website for Satin Love Orchestra, featuring the band overview, playlist, booking page, gallery, and history sections.

## Run Locally

Prerequisite: Node.js

1. Install dependencies with `npm install`
2. Start the development server with `npm run dev`
3. Build for production with `npm run build`

## SEO and GitHub Pages

Page titles, descriptions, social previews, canonical URLs, and structured data live in `src/seo.ts`. Vite's `scripts/seo-plugin.ts` embeds these in the built HTML for every route; React uses the same data during in-app navigation. Edit the shared configuration rather than the legacy metadata in the source HTML templates.

The build emits directory indexes for all seven canonical pages, plus `/history/` as an alias with `/about/` as its canonical. Canonical URLs, navigation links, and `public/sitemap.xml` use trailing slashes. The existing GitHub Pages 404 fallback remains available for other paths.

Run `npm run build` followed by `npm run check:seo` to verify the HTML that will be deployed. Deployment runs the same SEO check. Metadata is available without JavaScript; visible page content continues to render in React. After deployment, inspect the home and booking URLs in Google Search Console and resubmit `https://satinlove.com/sitemap.xml`.
