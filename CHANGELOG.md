# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project follows
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- 20 new components, each shipped as CSS classes, a typed React wrapper and a story:
  - Overlays: Modal, Toast (+ ToastStack), Tooltip, Drawer, CommandPalette.
  - Form controls: Radio (+ RadioGroup), Switch, Slider, Combobox, DropdownMenu.
  - Data display: Table (sortable, striped, sticky header), Tag (removable),
    Avatar, CodeBlock (copy button, line numbers), EmptyState, Spinner.
  - Navigation: Breadcrumbs, Accordion, Stepper, Sidebar.
- Storybook coverage for every component: `Layout/Structure` (Panel, SectionHeader,
  Divider, TopBar, Disclosure, Dot) and `Foundations/Typography` +
  `Foundations/Space & Effects` stories.
- Self-contained doc site for GitHub Pages: `docs/nocturne.css` is emitted next to the
  site, `.nojekyll`, and workflows to deploy Pages (site + Storybook) and run CI.
- Community health: PR template, issue forms, `NOTICE`, `ROADMAP.md`.
- README preview screenshots.

## [0.1.0] - 2026-07-01

Initial public release. Design language extracted from NocturneOS.

### Added

- **`@nocturne/tokens`** - design tokens as CSS custom properties, SCSS variables,
  JSON (source of truth) and typed JavaScript: full color palette with semantic
  aliases, Rajdhani/JetBrains Mono type scale, 4px spacing grid, radii, neon glow
  shadows, motion and z-index tokens. Reduced-motion handling at the token layer.
- **`@nocturne/css`** - framework-agnostic, class-based components: Button, Badge,
  Card, Alert, form controls (Field, Label, Input, Textarea, Select, Checkbox),
  Panel, Tabs, Progress, StatTile, Divider, Disclosure, TaskChip, SectionHeader,
  TopBar, Skeleton. Base layer, utility effects (clip-corner, scanlines, grid-lines,
  glitch, status dot) and a prebuilt standalone `dist/nocturne.css` bundle.
- **`@nocturne/react`** - typed React wrappers for every component plus a `Dot`
  and `cn` helper.
- **Brand guidelines** - logo usage, color, typography, shape, motion, textures,
  iconography and do/don't; plus voice & tone and accessibility (contrast table,
  focus, motion) docs.
- **Live doc site** - zero-build static styleguide (`docs/index.html`).
- **Storybook** - stories for the React components.

[Unreleased]: https://github.com/starside-io/nocturne/compare/v0.1.0...HEAD
[0.1.0]: https://github.com/starside-io/nocturne/releases/tag/v0.1.0
