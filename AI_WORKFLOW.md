# AI workflow

## What AI drafted
- First drafts of component markup, CSS Modules and JSDoc for all 24 components (Claude, in Claude Code).
- The token generator (`packages/tokens/src/index.ts` -> `tokens.css`), the raw-colour lint script, Storybook theme and stories.
- Vitest + Testing Library + vitest-axe tests and Playwright specs.

## What a human must review
- Keyboard behaviour of the custom widgets (Combobox, CommandPalette, DataTable selection) against WAI-ARIA APG.
- Colour contrast in both themes (Storybook a11y panel; jsdom cannot compute it).
- Public API names and prop defaults before 1.0 (changes go through Changesets).

## How it is tested
- `pnpm test`: 58 unit tests (render, keyboard, axe on every component, pure helpers like `getPageRange`, `scoreCommand`).
- `pnpm lint`: ESLint (jsx-a11y, react-hooks) plus `check-tokens`, which fails on any raw colour in a stylesheet.
- `pnpm typecheck`: TypeScript strict with `noUncheckedIndexedAccess`.
- `pnpm e2e`: Playwright against the built Storybook (theme switch, modal focus, palette, table sort).
