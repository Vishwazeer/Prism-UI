import { create } from '@storybook/theming';
import { themes as tokens } from '@prism-ui/tokens';

/** Inline mark: a prism splitting one beam into three. Same geometry as public/favicon.svg. */
export const markSvg = (stroke: string, accent: string) =>
  `<svg width="22" height="22" viewBox="0 0 32 32" fill="none" aria-hidden="true" style="flex-shrink:0">` +
  `<path d="M16 4.5 27.5 26h-23z" stroke="${stroke}" stroke-width="1.75" stroke-linejoin="round"/>` +
  `<path d="M1.5 17.5 10.2 15.6" stroke="${stroke}" stroke-width="1.75" stroke-linecap="round"/>` +
  `<path d="M10.2 15.6 21.9 15" stroke="${accent}" stroke-width="1.75" stroke-linecap="round" stroke-opacity=".45"/>` +
  `<path d="m21.9 15 8.6-3.6M21.9 15h8.6M21.9 15l8.6 3.6" stroke="${accent}" stroke-width="1.75" stroke-linecap="round"/>` +
  `</svg>`;

const brandTitle = (stroke: string, accent: string, muted: string) =>
  `<span style="display:inline-flex;align-items:center;gap:10px;font-family:-apple-system,BlinkMacSystemFont,'SF Pro Text','SF Pro Display',ui-sans-serif,system-ui,sans-serif">` +
  markSvg(stroke, accent) +
  `<span style="font-size:15px;font-weight:600;letter-spacing:-0.015em">Prism UI</span>` +
  `<span style="font-family:'JetBrains Mono',ui-monospace,monospace;font-size:11px;color:${muted};font-weight:400">v0.1</span>` +
  `</span>`;

const shared = {
  fontBase: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", ui-sans-serif, system-ui, sans-serif',
  fontCode: '"JetBrains Mono", ui-monospace, monospace',
  brandUrl: 'https://github.com/Vishwazeer/prism-ui',
  brandTarget: '_blank',
  appBorderRadius: 12,
  inputBorderRadius: 10,
};

const d = tokens.dark;
export const prismDark = create({
  base: 'dark',
  ...shared,
  brandTitle: brandTitle(d.text, d.accent, d['text-faint']),
  colorPrimary: d.accent,
  colorSecondary: d.accent,
  appBg: d['bg-sunken'],
  appContentBg: d.bg,
  appPreviewBg: d.bg,
  appBorderColor: d.border,
  textColor: d.text,
  textMutedColor: d['text-muted'],
  textInverseColor: d.bg,
  barBg: d['bg-raised'],
  barTextColor: d['text-muted'],
  barSelectedColor: d.accent,
  barHoverColor: d.text,
  inputBg: d['bg-sunken'],
  inputBorder: d['border-strong'],
  inputTextColor: d.text,
  buttonBg: d.surface,
  buttonBorder: d['border-strong'],
  booleanBg: d['bg-sunken'],
  booleanSelectedBg: d.surface,
});

const l = tokens.light;
export const prismLight = create({
  base: 'light',
  ...shared,
  brandTitle: brandTitle(l.text, l.accent, l['text-faint']),
  colorPrimary: l.accent,
  colorSecondary: l.accent,
  appBg: l['bg-sunken'],
  appContentBg: l.bg,
  appPreviewBg: l.bg,
  appBorderColor: l.border,
  textColor: l.text,
  textMutedColor: l['text-muted'],
  textInverseColor: l.bg,
  barBg: l['bg-raised'],
  barTextColor: l['text-muted'],
  barSelectedColor: l.accent,
  barHoverColor: l.text,
  inputBg: l['bg-raised'],
  inputBorder: l['border-strong'],
  inputTextColor: l.text,
  buttonBg: l.surface,
  buttonBorder: l['border-strong'],
  booleanBg: l['bg-sunken'],
  booleanSelectedBg: l.surface,
});
