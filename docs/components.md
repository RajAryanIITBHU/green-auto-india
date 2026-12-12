# Reusable component library

Preview: /design-system (direct URL, intentionally not a primary navigation item).
Figma reference: https://www.figma.com/design/cqg2DslmgByu7MfrcWwzNB/Untitled?node-id=6-2

Figma tokens are canonical. No default shadcn palette. Radix is used selectively for behavior (Slot, checkbox, switch, tabs, dialog/drawer, dropdown menu, tooltip); native controls for inputs/select/radio/range and disclosure. Lucide icons are existing matching named icon primitives. Do not add ad-hoc hardcoded visual styles to pages.

| File | Exports / Figma families |
|---|---|
| ui/button.tsx | Button, IconButton (6:30, 35:607) |
| ui/fields.tsx | Field, InputField, NumericInput, SearchField, SelectField, SliderField (6:54, 35:631–637) |
| ui/selection.tsx | Checkbox, Radio, Switch, SegmentedControl, FilterChip (35:620–628) |
| ui/navigation.tsx | Breadcrumbs, Tabs, Pagination, StepItem (35:611–617) |
| ui/feedback.tsx | EvidenceBadge, ProvenanceTag, AssessmentAlert, DataState, Skeleton (6:66, 6:115, 37:264, 37:266, 37:269) |
| ui/data-display.tsx | Card, FlexibleCard, MetricCard, SectionHeading, DataToolbar, DataTable, TableCell, TableHeaderCell (36:358, 36:314, 36:370, 36:376, 37:244, 37:271–275) |
| ui/overlays.tsx | Dialog, Tooltip, Menu, Accordion (36:329, 36:342, 37:262, 36:355, 37:283) |
| domain/research.tsx | SourceEvidenceRow, CalculationBreakdown, ComparisonCompatibility, ChartPanel, FormSection (36:398, 36:413, 36:419, 37:248, 37:255) |
| layout/site-shell.tsx | GlobalNavigationShell, FooterShell (37:229, 37:233) |

The preview uses explicitly synthetic examples and controls; no demo values enter the actual data release. The starter home, dataset explorer/details, placeholder and not-found screens consume shared components. Further page layouts, chart variants, toast/filter-trigger and legacy variants should be implemented as needed from Figma, not copied individually into pages. No claim of pixel-identical rendering until browser screenshots are compared to Figma.
