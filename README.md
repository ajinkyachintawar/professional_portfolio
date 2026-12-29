# Ajinkya Chintawar, portfolio

One page. Thousands of dots start as a day of electricity price forecasts, then turn into each piece of work as you scroll. A plain project list follows.

## Structure

- `index.html`: all the words on the site.
- `src/site/main.js`: the dots (WebGL, no libraries). Each scene is a list of positions; scrolling moves the dots between them.
- `src/site/auction.js`: Auction Desk forecast sample and the model comparison. Own model output only, no market prices.
- `src/site/dots.js`: 9,000 sampled planning applications (Department of Housing, CC BY 4.0), rounded to 1 km.
- `src/site/style.css`: colours are the variables at the top.
- `src/App.jsx`, `src/components`, `src/content.js`: the previous React site. Not part of the build; kept until it is no longer needed.

Old links to `#/work/<id>` go to the same project in the list.

## Local development

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run lint
npm test           # route, content and mechanism checks
npm run build      # → dist/
npm run preview    # serves dist/ with the same headers as public/_headers
```

## Deploying to Netlify

`netlify.toml` already holds the settings: Node 22, the build command `npm run lint && npm test && npm run build`, publish directory `dist`, and an SPA fallback. Headers (CSP, nosniff, referrer policy, frame denial, immutable asset caching) come from `public/_headers`.

Social and canonical URLs are absolute when the build knows the site address. Netlify provides `URL` automatically; set `SITE_URL` to override it, for example for a custom domain. Without either, they fall back to root-relative paths.

After a deploy, check the live site's response headers (`curl -I`) and the browser console for CSP errors; `_headers` is only verified locally through `vite preview`.
