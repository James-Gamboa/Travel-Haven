# Travel Haven

Airbnb-inspired travel destinations and hotels app powered by [MockAPI](https://mockapi.io).

## Stack

- **Next.js 16.2** (App Router, SSR-first)
- **TypeScript**
- **Tailwind CSS v4**
- **pnpm**
- **GSAP** + **Lenis** (motion & smooth scroll)

## Scripts

| Command           | Description              |
| ----------------- | ------------------------ |
| `pnpm dev`        | Start development server |
| `pnpm build`      | Production build         |
| `pnpm start`      | Run production server    |
| `pnpm lint`       | ESLint                   |
| `pnpm type-check` | TypeScript check         |

## Data

All data comes from MockAPI (no local JSON):

- `GET /Destinations` — destination list & detail
- `GET /Hotels/:id` — hotel detail (same `id` query contract as legacy app)

API client: `lib/api/mockapi.ts`

## Routes

| Route           | Legacy page           |
| --------------- | --------------------- |
| `/`             | `index.html`          |
| `/destinies`    | `destinies.html`      |
| `/destiny/[id]` | `destiny.html?id=`    |
| `/hotel/[id]`   | `hotel-info.html?id=` |

## AI agents

See [AGENTS.md](./AGENTS.md) and [Next.js 16.2 AI improvements](https://nextjs.org/blog/next-16-2-ai).
