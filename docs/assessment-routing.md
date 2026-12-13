# Assessment routing

`/assessment` mode selection; `/assessment/new` new configuration; `/assessment/:id/edit` copies a saved configuration into an editor; `/assessment/:id/results` immutable report; `/assessment/history` saved list; `/assessment/compare?ids=...` comparison. `/results?id=...` redirects to the report and `/results` to history. Each calculation creates a new snapshot; old snapshots are retained. Storage remains browser local. Comparison reports direct generation CO2 only, not full lifecycle GWP100.
