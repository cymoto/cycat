# cycat

The home page at https://cycat.dev: one black and teal page that links to all my cycat.dev sites.

```sh
npm install
npm run dev      # local page
npm run build    # builds into dist/
```

To add or change a link, edit `src/sites.ts`.

Deploys as the Cloudflare Worker `cycat` (see `wrangler.jsonc`). Every push to main redeploys it.
