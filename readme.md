# `wagerfield.dev`

```sh
# run development server
pnpm run dev

# build production app
npm run build

# preview production app
npm run preview
```

## Vercel + Turborepo

[Setup Remote Caching for Turborepo on Vercel](https://vercel.com/docs/monorepos/turborepo#setup-remote-caching-for-turborepo-on-vercel).

```sh
# 1. Authenticate with the Turborepo CLI from the root of the monorepo
turbo login

# 2. Link Turborepo to the Remote Cache from the root of the monorepo
turbo link

# 3. Link each project directory within the monorepo to the respective Vercel project
vercel link
```

## Inspiration

- [Geist Design System - Vercel](https://vercel.com/geist/)
- [Geist Design System - Svelte](https://geist.shyakadavis.me/)
- [Geist Font](https://vercel.com/font)
- [Cursor Blog](https://cursor.com/blog/)
