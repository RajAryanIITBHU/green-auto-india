# Static release contract v1

The ten collections are strict Zod arrays in src/data/schema.ts. Taxonomy is a discriminated array (subject/unit/indicator/module) instead of four nested lists, keeping the starter manifest and collection loader consistent. Research records retain raw unit, period, indicator and provenance; normalized factors use taxonomy unit IDs. FactorVersion stores approved active or retired revisions only, not all research. Versioned public reviews deliberately exclude reviewer identity.

Build-time scripts check hashes and counts, then parse and cross-check references using src/data/integrity.ts. The browser lazily parses each collection and verifies counts; the immutable release is pinned once. Published cases may carry a frozen receipt; browser-generated receipts are local only. No SQL or server needed.

These are implementation contracts, not a completed data migration. Empty starter collections remain valid. Before releasing actual records, implement the source-to-contract adapter, verify source reuse and current-vintage decisions, define indicator and unit catalogues, and add independent scientific fixtures for complete eligibility, comparison, normalization, rounding and receipt arithmetic. No full LCA validation is implied.

Run npm run data:build, npm run data:check, npm test and npm run build. The current build-data script still generates the empty starter; do not replace it with raw research data.
