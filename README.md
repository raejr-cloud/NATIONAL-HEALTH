# National Health Records Platform

A Vite-hosted copy of the public landing page at [national-health-records-platform.vercel.app](https://national-health-records-platform.vercel.app/). The bundled page assets are served as-is so the published UI matches the reference.

## Run locally

Requirements: Node.js 20.19+ or 22.12+ and npm.

```bash
npm install
npm run dev
```

Verify a production build with:

```bash
npm run build
npm run preview
```

## Deploy

The project is linked to the `dabstackltd/natio0nal-health-record` Vercel project. Deploy the production build with:

```bash
npx vercel --prod
```

Vercel builds with `npm run build` and serves `dist`.

## Prototype scope

This is a demonstration prototype with fictional content only. It is not connected to a health-record backend and must not be used to enter or store real patient information.
