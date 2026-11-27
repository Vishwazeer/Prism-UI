import { configureAxe } from 'vitest-axe';

/**
 * axe runner for jsdom. Colour contrast is checked in Storybook's a11y panel against the
 * real tokens; jsdom cannot compute styles from CSS variables, so that rule is off here.
 */
export const axe = configureAxe({
  rules: {
    'color-contrast': { enabled: false },
    region: { enabled: false },
  },
});
