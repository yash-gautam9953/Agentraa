# Agentraa

Agentraa is a mobile-first technology solutions website built with Next.js. The homepage presents the company’s services, working process, selected work, and a contact form.

## Requirements

- Node.js (LTS recommended)
- npm

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Check TypeScript types |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build locally |

## Structure

- `src/app/` — Next.js App Router, global styles, and API routes
- `src/components/` — homepage sections, navigation, contact form, and footer
- `src/lib/` — contact validation, bot protection, and rate limiting
- `public/` — logo and static assets
- `docs/mobile-first-redesign/screenshots/` — responsive browser evidence

## Contact integration configuration

The contact API can use these environment variables, as applicable:

- `NOTION_API_KEY`
- `NOTION_DATABASE_ID`
- `TURNSTILE_SECRET_KEY`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

Keep secrets in local environment configuration or the deployment platform’s secret settings. Do not commit `.env.local` or secret values.

## Deployment

The project is configured for Vercel. Connect the repository to Vercel, configure the required environment variables in the project settings, and deploy through the existing Vercel workflow.
