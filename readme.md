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

- [Geist Design System](https://vercel.com/geist/)
- [Blackbox AI](https://www.blackbox.ai/)
- [Cursor Blog](https://cursor.com/blog/)

## Fonts

- [Inter](https://rsms.me/inter)
- [Geist](https://vercel.com/font)
- [IBM Plex Sans](https://www.ibm.com/plex/concept)
- [IBM Plex Mono](https://mikeabbink.com/typefaces/ibm-plex-mono)
- [JetBrains Mono](https://www.jetbrains.com/lp/mono)
