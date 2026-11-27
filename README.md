# Prism UI

**One set of bricks. Every screen in the family.**

The design system behind Sentinel, Pulse, Atlas and Rewind: accessible React 19 components on Radix primitives, styled only through design tokens.

- Live: https://prism-ui-vishwajeet.vercel.app (placeholder)
- Code: https://github.com/Vishwazeer/prism-ui

## Features
- `@prism-ui/tokens`: one TypeScript source generates `tokens.css` (dark/light via `[data-theme]`, 4px space scale, radius, type scale, shadows, motion) and a typed `vars` export.
- `@prism-ui/react`: 24 components, `forwardRef`, typed props with JSDoc, full keyboard support, visible focus ring, ARIA, zero hard-coded colours (enforced by lint).
- Storybook 8 docs: custom dark/light theme, Introduction landing, Tokens page, autodocs, a11y addon, theme toolbar.

### Components
Actions: Button, IconButton. Forms: Field, Input, Textarea, Select, Combobox, Checkbox, Switch, RadioGroup. Navigation: Tabs, Breadcrumbs, Pagination, CommandPalette. Overlays: Modal, Drawer, Toast, Tooltip. Feedback: Skeleton, Spinner, EmptyState. Display: Badge, Card, Kbd. Data: DataTable (sortable, selectable, sticky header, loading, empty).

## Install
```sh
pnpm add @prism-ui/react @prism-ui/tokens
```

## How other apps consume it
```tsx
import '@prism-ui/tokens/tokens.css';
import '@prism-ui/react/styles.css';
import { Button, ToastProvider } from '@prism-ui/react';

document.documentElement.dataset.theme = 'dark'; // or 'light'
```
Apps load Inter and JetBrains Mono themselves (`@fontsource` or `next/font`). The bundle ships ESM + CJS + `.d.ts` with a `"use client"` banner for the Next.js App Router.

## Tech stack
pnpm workspaces, Turborepo, TypeScript strict, React 19, Radix UI, CSS Modules (esbuild `local-css`), tsup, Storybook 8, Vitest, Testing Library, vitest-axe, Playwright, ESLint, Prettier, Changesets.

## Architecture
```mermaid
flowchart LR
  T[packages/tokens<br/>index.ts] -->|build| C[tokens.css + typed vars]
  C --> U[packages/ui<br/>React + Radix + CSS Modules]
  U -->|tsup| D[dist: esm, cjs, d.ts, styles.css]
  U --> S[apps/docs<br/>Storybook 8]
  C --> S
  S -->|storybook build| V[Vercel static site]
  D --> A[Sentinel / Pulse / Atlas / Rewind]
```

## Scripts
| Command | What it does |
|---|---|
| `pnpm dev` | Storybook on :6006 |
| `pnpm test` | Vitest across packages |
| `pnpm lint` / `pnpm typecheck` | ESLint + token lint / tsc |
| `pnpm build:docs` | Builds tokens, ui, then Storybook (the Vercel command) |
| `pnpm e2e` | Playwright against the built Storybook |

## How I used AI
Claude drafted components, stories and tests; I reviewed keyboard paths against the WAI-ARIA patterns, checked contrast in both themes, and kept everything behind tests and a raw-colour lint. Details in [AI_WORKFLOW.md](./AI_WORKFLOW.md).

## Numbers
| Metric | Value |
|---|---|
| Components | 24 |
| Unit tests (Vitest + axe) | 58 passing |
| axe violations in unit tests | 0 |
| `@prism-ui/react` ESM size (min+gzip) | [measure] |
| `styles.css` gzip | [measure] |
| Storybook Lighthouse a11y | [measure] |
| Storybook build time on Vercel | [measure] |
