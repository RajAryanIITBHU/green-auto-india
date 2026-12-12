# Project rules

- React + Vite static SPA; TypeScript strict; no runtime server, database, authentication or secrets.
- Figma architecture and existing design system are the reference. Inspect the intended screen before implementation; do not claim pixel fidelity without visual comparison.
- Source data is immutable and releases are versioned. Distinguish research catalogue, provisional grades and approved factor versions. Validate references and compatible units, scope, indicator, technology, year and geography. Null is missing; never fabricate values or aggregate incompatible impacts. Report Module D separately.
- Keep scientific calculation modules pure and independent of React. Use explicit assumptions and provenance in receipts. Never promote candidate evidence silently.
- Prefer local computation, route-based lazy loading and generated summaries. Introduce workers or caching complexity only when profiling supports it.
- Run tests and build before publishing. Report actual failures and pending checks. Independent fixtures should test expected numerical results.
