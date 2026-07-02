# Nocturne Roadmap

What exists today (v0.1.0) and what a complete design system still needs. This is a
recommendation list, not a commitment. Priorities: **P1** high (common, blocking real
apps), **P2** medium, **P3** nice to have / niche.

## Shipped in v0.1.0

Tokens (color, type, space, radius, shadow, motion, z, breakpoints) · Button · Badge ·
Card · Panel · Alert · Field / Label / Input / Textarea / Select / Checkbox · Tabs ·
Progress · StatTile · Divider · Disclosure · TaskChip · SectionHeader · TopBar ·
Skeleton · Dot · utility effects (clip-corner, scanlines, grid-lines, glitch).
Brand, voice, accessibility guidelines. CSS + React + doc site + Storybook.

---

## Recommended components

### Overlays & interaction (P1, biggest current gap)
- **Modal / Dialog** - focus trap, `aria-modal`, backdrop scrim (`--noct-overlay`), clipped corners. P1.
- **Toast / Notification** - transient, stacked, tone-coded like Alert, auto-dismiss. P1.
- **Tooltip** - hover/focus, mono text, small. P1.
- **Dropdown Menu** - actions menu, keyboard nav, `role="menu"`. P1.
- **Popover** - anchored floating panel (base for menu/tooltip/combobox). P2.
- **Command palette** - `Ctrl+K` fuzzy launcher. Extremely on-brand (terminal HUD). P2.
- **Drawer / Sheet** - side panel for filters/detail. P2.

### Form controls (P1)
- **Radio / RadioGroup** - the obvious missing pair next to Checkbox. P1.
- **Switch / Toggle** - on/off, glowing when active. P1.
- **Slider / Range** - value scrubbing, glowing track. P2.
- **Combobox / Autocomplete** - searchable select. P2.
- **Segmented control** - inline exclusive choice (like Tabs but for input). P2.
- **Input add-ons** - prefix/suffix, icon slots, input groups. P2.
- **File upload / dropzone** - P3.
- **Date / time picker** - heavy, P3.
- **Form-level validation pattern** - error summary, required markers, `aria-describedby` wiring. P1 (pattern/doc, not just a component).

### Navigation (P2)
- **Breadcrumbs** · **Pagination** · **Sidebar / nav rail** (vertical TopBar sibling) ·
  **Vertical Menu** · **Stepper / wizard** · **Link** (styled anchor). Mostly P2.

### Data display (P1 for a dashboard-heritage system)
- **Table / DataGrid** - sortable, zebra, sticky header, tabular-nums. The reference app
  is a dashboard, this is P1.
- **Tag / Chip (removable)** - distinct from Badge (interactive, dismissible). P1.
- **Avatar** - initials / image, square-ish. P2.
- **List / ListItem** - P2.
- **Accordion** - multi-item Disclosure group. P2.
- **Code block / Terminal** - mono, line numbers, copy button. On-brand. P2.
- **Log stream / Timeline** - append-only feed (the app has session logs). P2.
- **Empty state** - uses grid-lines backdrop + one CTA. P2.
- **Meter / radial gauge** - HUD dial. On-brand, the app had CostMeter. P3.
- **Charts primitives** - the app has ActivityBars, Heatmap, spend bars. Ship a small
  charting layer or document a recommended lib + the data-viz palette. P2.

### Feedback & status (P2)
- **Spinner / Loader** (indeterminate) · **Circular progress** · **Banner** (page-level,
  full-width Alert) · **Inline validation**. P2.

### Layout & utility (P2/P3)
- **Container / Stack / Grid / Cluster** primitives · **Split pane** · **Portal** ·
  **VisuallyHidden** · **FocusTrap** · **Icon** wrapper (see below). Mostly P2.

---

## Recommended guidelines & tooling

### Guidelines (docs)
- **Theming / white-label guide** (P1) - the system is a fixed dark theme. Document how to
  retint by overriding `--noct-primary` and friends, and state the stance on light mode
  (currently: none). This is the most-asked question for an opinionated system.
- **Data-visualization guidelines** (P1) - given the dashboard heritage: which accents map
  to which series, sequential vs categorical ramps, chart-on-dark contrast, sparkline
  rules. Nothing covers this yet.
- **Iconography** (P1) - pick and document the official icon set (reference app uses
  Phosphor), sizes, stroke weight, and ship an `Icon` wrapper so usage is consistent.
- **Token tiers doc** (P2) - explain raw -> semantic -> component-level tokens and when to
  add each, so contributors extend consistently.
- **Responsive & layout guide** (P2) - breakpoints in practice, container widths, density.
- **Density modes** (P2) - compact vs comfortable spacing for data-heavy screens.
- **Motion guide** (P2) - promote the motion section of the brand doc into its own page
  with dos/don'ts and the reduced-motion contract.
- **RTL & i18n** (P3) - logical properties, number/date formatting.
- **Component API conventions** (P2) - prop naming (`tone` vs `variant` vs `accent`),
  controlled/uncontrolled, `asChild`/polymorphism stance. Reduces churn as the lib grows.

### Tooling / infrastructure
- **Visual regression + a11y tests** (P1) - Chromatic or Playwright snapshots, plus
  `axe` in CI. A neon-on-dark system regresses on contrast easily.
- **Release automation** (P2) - Changesets for versioning the three packages and
  generating CHANGELOG entries.
- **Token build pipeline** (P2) - adopt Style Dictionary so `tokens.json` is the true
  source and CSS/SCSS/TS are generated, not hand-mirrored.
- **Figma library** (P2) - a matching design kit so designers and code share the tokens.
- **Bundle/size + tree-shaking check** (P3).

---

## Suggested next milestone (v0.2.0)

Close the "real app" gap: **Modal, Toast, Tooltip, Dropdown Menu, Radio, Switch, Table,
Tag (removable)** + the **theming** and **data-viz** guidelines + **a11y/visual tests in
CI**. That set unblocks most product work while staying true to the brand.
