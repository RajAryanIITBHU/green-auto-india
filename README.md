# Green Auto India — Team Mechanix

Static React/Vite TypeScript foundation for the automotive LCA research website. No backend, database, login or environment variables required.

## Start
Node 22.13+ and npm are required.

```sh
npm install
npm run dev
npm test
npm run build
npm run preview
```

The first successful `npm install` generates `package-lock.json`; commit it and switch CI/Vercel installs to `npm ci`. Dependency installation and the Vite build could not be exercised in the initial offline scaffold environment.

## Deploy on Vercel
Import the new GitHub repository. Framework preset Vite; install `npm install`; build `npm run build`; output `dist`; Node 22.x. `vercel.json` defines asset caching and SPA fallback. No secrets required. Deployments are not part of this initial commit.

## Foundation
- Responsive shell, home starter, all major route placeholders, catalogue search and record detail skeleton.
- Design tokens from the established Figma system (IBM Plex Sans/Mono names with system fallback; actual font assets will be integrated later).
- Static release manifest, ten canonical empty collections, build-time SHA-256 and count verification.
- Minimal pure direct-generation CO2 arithmetic example; not a complete LCA engine.
- React Router, Tailwind, Lucide, Zod configured. ECharts, TanStack Table and Zustand dependencies reserved for later implementation.
- Full research import, source review, reference integrity checks, complete Figma fidelity, analytics and Playwright testing are subsequent work.

## Data policy
The starter release is intentionally empty. Do not copy unreviewed private research or restricted source values into a public build. Preserve all original research internally; separately publish reusable records and approved calculation factors. Missing is not zero; direct CO2 is not full lifecycle GWP100. Module D is separate.

## Design
[Figma static data architecture](https://www.figma.com/design/cqg2DslmgByu7MfrcWwzNB/Untitled?node-id=182-2)

See `PLAN.md`, `AGENTS.md`, and `DESIGN.md` for the next development phases.
