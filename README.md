# Website for NPAAS engineers

Website for Numerical Protection and Automation Application Support Engineers, built with [Next.js](https://nextjs.org) (App Router), TypeScript and [Material UI](https://mui.com), and deployed to [Cloudflare Workers](https://developers.cloudflare.com/workers/) using the [OpenNext adapter](https://opennext.js.org/cloudflare).

## Getting Started

Requires Node.js 22.19 or newer (see `.nvmrc`).

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the result. The main page is `src/app/page.tsx`, and its sections are in `src/components/sections/`.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Build the Next.js app |
| `npm run lint` | Run ESLint |
| `npm run preview` | Build and run locally in the Cloudflare Workers runtime |
| `npm run deploy` | Build and deploy to Cloudflare from your machine |
| `npm run cf-typegen` | Generate types for the Cloudflare bindings |

## Deployment

Pushing or merging to `main` deploys the site through Cloudflare Workers Builds.

Settings are in the Cloudflare dashboard under **Workers & Pages → npaasengineers → Settings → Build**:

| Setting | Value |
|---|---|
| Production branch | `main` |
| Build command | `npx opennextjs-cloudflare build` |
| Deploy command | `npx opennextjs-cloudflare deploy` |
| Root directory | `/` |

Check build status and logs under the **Deployments** tab.

To deploy manually, run `npx wrangler login` once, then `npm run deploy`.

## Cloudflare configuration

- `wrangler.jsonc`: Worker settings. `name` must match the Worker name in the dashboard.
- `open-next.config.ts`: serves prerendered pages from static assets. This does not support revalidation, so if you add ISR or on-demand revalidation, switch to the [R2 cache](https://opennext.js.org/cloudflare/caching).
- `public/_headers`: long-term caching for built assets.
