# @nocturne/tokens

Design tokens for the [Nocturne design system](https://github.com/starside-io/nocturne).
The single source of truth for color, typography, spacing, radii, shadows and motion,
delivered in four formats.

## Install

```bash
pnpm add @nocturne/tokens
```

## Use

**CSS custom properties** (recommended, runtime-themeable):

```css
@import "@nocturne/tokens/css";

.thing { color: var(--noct-primary); border: 1px solid var(--noct-border); }
```

**Typed JavaScript / TypeScript:**

```ts
import { color, font, space } from "@nocturne/tokens";
color.primary; // "#fcee0a"
font.family.mono;
```

**SCSS:** `@use "@nocturne/tokens/scss";`

**Raw JSON** (source of truth, for your own build pipeline):
`@nocturne/tokens/json`.

## What's inside

- Palette + semantic aliases (`--noct-bg`, `--noct-primary`, `--noct-danger`, …)
- Rajdhani / JetBrains Mono families, type scale, tracking, leading
- 4px spacing grid, radii (2-6px), neon glow shadows
- Motion durations/easings (with `prefers-reduced-motion` handling)
- z-index and breakpoint tokens

All values live in [`src/tokens.json`](./src/tokens.json). Everything else mirrors it.

Apache-2.0.
