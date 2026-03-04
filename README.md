# KOPE Marketing Migration

Next.js rebuild of the KOPE marketing site with:
- static marketing page snapshots generated from the current live site
- Sanity-ready schemas and embedded Studio
- local JSON fallback for blog and case-study content generated from the Webflow CSV exports
- email-based form handling through a Next.js API route

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Sanity Studio at `/studio`
- Resend for contact-email delivery

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Generate local content and static page data:

```bash
npm run generate:content
npm run generate:pages
```

3. Start the app:

```bash
npm run dev
```

The app works without Sanity credentials by reading the generated JSON fixtures under [`/Users/mac/Desktop/kope ai/src/data/generated`](#/Users/mac/Desktop/kope ai/src/data/generated).

## Environment

Copy `.env.example` to `.env.local` and fill in the values you have:

```bash
cp .env.example .env.local
```

Required for Sanity Studio/content API:
- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_READ_TOKEN`
- `SANITY_API_WRITE_TOKEN`

Required for production email delivery:
- `RESEND_API_KEY`
- `CONTACT_TO_EMAIL`
- `CONTACT_FROM_EMAIL`

Optional:
- `NEXT_PUBLIC_SITE_URL`

## Content Workflow

Generate local fixtures from the Webflow exports:

```bash
npm run generate:content
```

Refresh static marketing snapshots from the live Webflow site:

```bash
npm run generate:pages
```

Import the generated fixtures into Sanity:

```bash
npm run import:sanity
```

## Checks

```bash
npm run lint
npm run test
npm run build
```

## Notes

- `src/app/[[...slug]]/page.tsx` serves the static marketing routes from generated snapshots.
- `src/app/blog/*` and `src/app/case-studies/*` are the dynamic CMS routes.
- `src/proxy.ts` preserves the `kope.ai -> www.kope.ai` redirect.
- The build currently targets Next.js 16. The installed Sanity packages warn about the machine's Node `20.10.0`, but the app still builds successfully in this environment.
