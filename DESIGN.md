# Green Auto India — design system

Source: [Figma Foundations](https://www.figma.com/design/cqg2DslmgByu7MfrcWwzNB/Untitled?node-id=0-1).

## Tokens
`src/design/tokens.css` is the single CSS source for Figma primitive colors, semantic colors, chart colors, spacing, sizes, radius and typography metrics. CSS aliases preserve the Figma names via `--gai-*`. `@theme inline` exposes Tailwind v4 utilities and a shadcn semantic adapter. No separate default shadcn palette. Light mode only.

`src/design/typography.css` provides the exact 13 Figma text styles. IBM Plex Sans (300, 400, 600) and IBM Plex Mono (400, 500) are self-hosted via Fontsource. Use metric/data cell styles for numbers. Mobile headings may scale down deliberately. Figma radii are 0/2/4/8/999 px; control heights are 32/40/48 px. Focus, status, chart, text and surface colors stay distinct.

## Component strategy
Use shadcn/Radix-style accessible behavior for dialogs, popovers, selects, dropdowns, tabs, tooltips, sheet, checkbox and slider as needed. Component source is owned by this repository and customized against Figma. Use semantic `bg-primary`, `text-primary-foreground`, `border-border`, etc.; specialized scientific UI uses `gai-*` tokens. `components.json`, aliases and `cn()` prepare the CLI; no bulk component installation or default CSS overwrite. Review generated code and test keyboard/focus behavior. Buttons, cards, inputs and badges should match Figma variants and dimensions. Custom domain components include lifecycle diagrams, factor tables, provenance panels, coverage matrices and ECharts visualizations. No default dashboard kits. Chart colors use `getChartColors()` rather than hardcoded hex or treating chart-1..5 as scientific identities.

The starter shell is not a final Figma replica; page-by-page implementation follows after token and data foundations.
