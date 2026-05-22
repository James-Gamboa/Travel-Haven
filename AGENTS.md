<!-- BEGIN:nextjs-agent-rules -->

# Next.js: ALWAYS read docs before coding

Before any Next.js work, find and read the relevant doc in `node_modules/next/dist/docs/`. Your training data is outdated — the docs are the source of truth.

<!-- END:nextjs-agent-rules -->

# Travel Haven

- MockAPI is the only data source. Base URL: `https://63f6833959c944921f7569ab.mockapi.io`
- Endpoints: `/Destinations`, `/Hotels` — preserve payload field names (including `phoneNunber` typo).
- Prefer Server Components; use `"use client"` only for interactivity (menu, modals, sliders, Lenis, GSAP).
- Styling: Tailwind only — no Sass.
