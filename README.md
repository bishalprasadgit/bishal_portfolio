# Bishal Prasad — Portfolio v3

Next.js (App Router) · TypeScript (strict) · Tailwind CSS v4 · Gemini

## Run locally

```bash
cp .env.example .env.local     # add GEMINI_API_KEY for the AI assistant
npm install
npm run dev                    # http://localhost:3000
```

Other scripts: `npm run lint`, `npm run typecheck`, `npm run build`.
Requires Node.js 20.9+. Commit `package-lock.json` — CI and Docker use `npm ci`.

## Structure

```
src/
  app/                  routes, layout, metadata, sitemap, robots, OG image
    api/chat/route.ts   AI assistant endpoint (server only)
  components/           UI, grouped by feature (layout, home, projects, command, assistant, ui)
  config/               site-wide config (nav, SEO defaults)
  content/              YOUR content — edit these to update the site
  lib/
    content.ts          content access layer (the only place UI reads content from)
    assistant/          knowledge base, prompt, LLM interface + Gemini adapter, request schema
    security/           rate limiter, origin + IP helpers
    env.ts              validated server environment
  types/                shared domain types
```

## Updating content

Edit `src/content/*`. The build fails with a clear message if a featured project
has no case study, a slug is duplicated, or a link isn't HTTPS. Lines containing
`TODO` are never sent to the AI assistant.

## AI assistant

Browser → `POST /api/chat` → origin check → rate limit (6/min, 40/day per IP) →
size/content-type check → Zod validation → Gemini → plain-text reply.
The API key lives only on the server. Without a key the site works and the
assistant shows a friendly "unavailable" message.

## Publishing

`netlify.toml` holds the build settings, so Netlify doesn't rely on dashboard
settings left over from the old site. Before every deploy the build checks that:

- every featured project has a case study, slugs are unique, links are HTTPS
- **no content contains "TODO" or "lorem ipsum"**, so placeholders can't go live

Netlify environment variables (Site configuration → Environment variables):
`GEMINI_API_KEY`, `GEMINI_MODEL`, `NEXT_PUBLIC_SITE_URL`.

**Docker:**

```bash
docker build -t bishal-portfolio .
docker run -p 3000:3000 -e GEMINI_API_KEY=your_key bishal-portfolio
```
