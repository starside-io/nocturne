# Contributing to Nocturne

Thanks for helping build the system. Nocturne is small on purpose, keep it that way.

## Ground rules

- **Tokens are the source of truth.** Any color, size, radius, shadow or duration
  used by a component must come from a token in
  [`packages/tokens/src/tokens.json`](./packages/tokens/src/tokens.json). No raw hex
  or magic numbers in component CSS. If you need a new value, add a token first.
- **Two APIs stay in sync.** Every component ships as a CSS class API
  (`packages/css`) and a React wrapper (`packages/react`). The React component must
  only compose class names, it must not carry its own styles. If you change one,
  change the other.
- **Framework-agnostic first.** The CSS must work in a plain HTML file with a single
  `<link>`. Do not introduce JS-only styling.
- **Match the brand.** Read
  [`docs/brand/branding-guidelines.md`](./docs/brand/branding-guidelines.md) before
  proposing visual changes. Sharp corners, dark surfaces, one accent, mono labels.
- **Accessibility is not optional.** New components must meet the bar in
  [`docs/brand/accessibility.md`](./docs/brand/accessibility.md): visible focus,
  reduced-motion support, contrast, semantics.

## Setup

```bash
pnpm install
pnpm build
pnpm typecheck
pnpm storybook   # workbench
```

## Adding a component

1. Add a token if you need a new design value.
2. Write `packages/css/src/components/<name>.css` using only `--noct-*` variables and
   the `.noct-<name>` / `.noct-<name>__<part>` / `.noct-<name>--<variant>` convention.
3. Register it in `packages/css/src/nocturne.css` and in the bundle script order.
4. Write the React wrapper in `packages/react/src/<Name>.tsx` and export it from
   `packages/react/src/index.ts`.
5. Add a Storybook story in `stories/<Name>.stories.tsx`.
6. Add it to the live doc site (`docs/index.html`).
7. Run `pnpm build && pnpm typecheck`.

## Naming convention (CSS)

```
.noct-card                 /* block   */
.noct-card__header         /* element */
.noct-card--cyan           /* modifier (usually a tone/accent) */
```

## Commits & PRs

- Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:` …).
- No em-dashes in commit messages, docs or UI copy (use commas, periods, colons).
- One logical change per PR. Include before/after screenshots for visual changes.
- Update [CHANGELOG.md](./CHANGELOG.md) under "Unreleased".

## Versioning

Semantic versioning across the three packages, released together at the same version
until they need to diverge. Token changes that alter output are breaking.

By contributing you agree to license your work under [Apache-2.0](./LICENSE).
