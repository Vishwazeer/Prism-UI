/**
 * Prism UI tokens. This file is the single source of truth: `scripts/build-css.mjs`
 * turns it into `dist/tokens.css`, and components read the same names through `vars`.
 *
 * Layering: raw values live here; components only ever reference the semantic custom
 * properties (`--accent`, `--border`, `--space-4`), never a hex value.
 */

/** Colour roles that change between themes. Keys map 1:1 to CSS custom properties. */
export interface ThemeColors {
  bg: string;
  'bg-raised': string;
  'bg-sunken': string;
  surface: string;
  'surface-hover': string;
  border: string;
  'border-strong': string;
  grid: string;
  text: string;
  'text-muted': string;
  'text-faint': string;
  accent: string;
  'accent-strong': string;
  'accent-soft': string;
  'on-accent': string;
  success: string;
  'success-soft': string;
  warning: string;
  'warning-soft': string;
  danger: string;
  'danger-soft': string;
  'on-danger': string;
  info: string;
  'info-soft': string;
  overlay: string;
  'shadow-1': string;
  'shadow-2': string;
  'glass-bg': string;
  'glass-border': string;
  'glass-highlight': string;
  'glass-shadow': string;
}

export type ThemeName = 'dark' | 'light';

export const themes: Record<ThemeName, ThemeColors> = {
  dark: {
    bg: '#0D0F14',
    'bg-raised': '#161922',
    'bg-sunken': '#080A0E',
    surface: '#1C202B',
    'surface-hover': '#242938',
    border: '#262B38',
    'border-strong': '#343B4D',
    grid: 'rgba(255,255,255,0.035)',
    text: '#F5F5F7',
    'text-muted': '#A1A1A6',
    'text-faint': '#6E6E73',
    accent: '#2997FF',
    'accent-strong': '#0A84FF',
    'accent-soft': 'rgba(41,151,255,0.14)',
    'on-accent': '#041324',
    success: '#30D158',
    'success-soft': 'rgba(48,209,88,0.14)',
    warning: '#FF9F0A',
    'warning-soft': 'rgba(255,159,10,0.14)',
    danger: '#FF453A',
    'danger-soft': 'rgba(255,69,58,0.14)',
    'on-danger': '#FFFFFF',
    info: '#64D2FF',
    'info-soft': 'rgba(100,210,255,0.14)',
    overlay: 'rgba(6,8,12,0.72)',
    'shadow-1': '0 1px 0 rgba(255,255,255,0.04) inset, 0 1px 3px rgba(0,0,0,0.45)',
    'shadow-2': '0 12px 32px rgba(0,0,0,0.55)',
    'glass-bg': 'rgba(28,32,43,0.62)',
    'glass-border': 'rgba(255,255,255,0.14)',
    'glass-highlight': 'inset 0 1px 0 rgba(255,255,255,0.22)',
    'glass-shadow': '0 8px 32px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.14)',
  },
  light: {
    bg: '#F5F5F7',
    'bg-raised': '#FFFFFF',
    'bg-sunken': '#E8E8ED',
    surface: '#FFFFFF',
    'surface-hover': '#F2F2F7',
    border: '#D2D2D7',
    'border-strong': '#B8B8C2',
    grid: 'rgba(0,0,0,0.035)',
    text: '#1D1D1F',
    'text-muted': '#6E6E73',
    'text-faint': '#86868B',
    accent: '#0071E3',
    'accent-strong': '#005BBF',
    'accent-soft': 'rgba(0,113,227,0.10)',
    'on-accent': '#FFFFFF',
    success: '#248A3D',
    'success-soft': 'rgba(36,138,61,0.10)',
    warning: '#B25000',
    'warning-soft': 'rgba(178,80,0,0.10)',
    danger: '#D70015',
    'danger-soft': 'rgba(215,0,21,0.08)',
    'on-danger': '#FFFFFF',
    info: '#007AFF',
    'info-soft': 'rgba(0,122,255,0.09)',
    overlay: 'rgba(29,29,31,0.38)',
    'shadow-1': '0 1px 2px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.03)',
    'shadow-2': '0 12px 32px rgba(0,0,0,0.12)',
    'glass-bg': 'rgba(255,255,255,0.72)',
    'glass-border': 'rgba(29,29,31,0.10)',
    'glass-highlight': 'inset 0 1px 0 rgba(255,255,255,0.85)',
    'glass-shadow': '0 8px 32px rgba(0,0,0,0.08), inset 0 1px 0 rgba(255,255,255,0.80)',
  },
};

/** 4px spacing scale. `space[4]` is 16px. */
export const space = {
  0: '0px',
  px: '1px',
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  5: '20px',
  6: '24px',
  8: '32px',
  10: '40px',
  12: '48px',
  16: '64px',
} as const;

export const radius = {
  sm: '4px',
  DEFAULT: '8px',
  lg: '12px',
  full: '999px',
} as const;

export const font = {
  sans: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", ui-sans-serif, system-ui, sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
} as const;

/** Type scale on a ~1.2 ratio, rounded to whole pixels. Dense UI body text is `base` (14px). */
export const fontSize = {
  '2xs': '11px',
  xs: '12px',
  sm: '13px',
  base: '14px',
  md: '16px',
  lg: '18px',
  xl: '22px',
  '2xl': '28px',
  '3xl': '36px',
  '4xl': '48px',
} as const;

export const lineHeight = {
  tight: '1.15',
  snug: '1.35',
  normal: '1.5',
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

export const letterSpacing = {
  tight: '-0.02em',
  normal: '0',
  wide: '0.04em',
} as const;

export const motion = {
  'dur-fast': '120ms',
  dur: '200ms',
  'dur-slow': '250ms',
  ease: 'cubic-bezier(.2,.7,.2,1)',
  'ease-in': 'cubic-bezier(.4,0,1,1)',
} as const;

export const zIndex = {
  sticky: '20',
  dropdown: '40',
  overlay: '50',
  modal: '60',
  toast: '70',
  tooltip: '80',
} as const;

/** Control heights shared by Button, Input, Select so they line up in a toolbar. */
export const control = {
  'h-sm': '28px',
  'h-md': '36px',
  'h-lg': '44px',
} as const;

const scale = (prefix: string, obj: Record<string, string>): Record<string, string> =>
  Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [k === 'DEFAULT' ? `--${prefix}` : `--${prefix}-${k}`, v]),
  );

/** Every theme-independent custom property, keyed by its CSS name. */
export const staticVars: Record<string, string> = {
  ...scale('space', space),
  ...scale('radius', radius),
  '--font-sans': font.sans,
  '--font-mono': font.mono,
  ...scale('text', fontSize),
  ...scale('leading', lineHeight),
  ...scale('weight', fontWeight),
  ...scale('tracking', letterSpacing),
  ...Object.fromEntries(Object.entries(motion).map(([k, v]) => [`--${k}`, v])),
  ...scale('z', zIndex),
  ...scale('control', control),
  '--focus-ring': '0 0 0 2px var(--bg), 0 0 0 4px var(--accent)',
};

/** Theme custom properties, keyed by CSS name. */
export const themeVars = (name: ThemeName): Record<string, string> =>
  Object.fromEntries(Object.entries(themes[name]).map(([k, v]) => [`--${k}`, v]));

type VarRef<K extends string> = { [P in K]: `var(--${P})` };
const refs = <K extends string>(keys: readonly K[]): VarRef<K> =>
  Object.fromEntries(keys.map((k) => [k, `var(--${k})`])) as VarRef<K>;

/**
 * Typed `var(--x)` references for inline styles or CSS-in-JS.
 * @example style={{ color: vars.color.accent, padding: vars.space[4] }}
 */
export const vars = {
  color: refs(Object.keys(themes.dark) as (keyof ThemeColors)[]),
  space: Object.fromEntries(Object.keys(space).map((k) => [k, `var(--space-${k})`])) as {
    [K in keyof typeof space]: `var(--space-${K})`;
  },
  radius: {
    sm: 'var(--radius-sm)',
    DEFAULT: 'var(--radius)',
    lg: 'var(--radius-lg)',
    full: 'var(--radius-full)',
  },
  font: { sans: 'var(--font-sans)', mono: 'var(--font-mono)' },
  text: Object.fromEntries(Object.keys(fontSize).map((k) => [k, `var(--text-${k})`])) as {
    [K in keyof typeof fontSize]: `var(--text-${K})`;
  },
  motion: {
    durFast: 'var(--dur-fast)',
    dur: 'var(--dur)',
    durSlow: 'var(--dur-slow)',
    ease: 'var(--ease)',
  },
} as const;

const block = (selector: string, entries: Record<string, string>): string =>
  `${selector} {\n${Object.entries(entries)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join('\n')}\n}`;

/** Serialises the full token sheet. Used by the build script and by tests. */
export function toCSS(): string {
  return [
    '/* Prism UI tokens. Generated from @prism-ui/tokens/src/index.ts. Do not edit by hand. */',
    block(':root', staticVars),
    block(':root,\n[data-theme="dark"]', { 'color-scheme': 'dark', ...themeVars('dark') }),
    block('[data-theme="light"]', { 'color-scheme': 'light', ...themeVars('light') }),
    '@media (prefers-reduced-motion: reduce) {\n  :root {\n    --dur-fast: 0ms;\n    --dur: 0ms;\n    --dur-slow: 0ms;\n  }\n}',
    '',
  ].join('\n\n');
}
