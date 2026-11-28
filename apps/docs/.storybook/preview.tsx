import '@fontsource-variable/inter/wght.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@prism-ui/tokens/tokens.css';
import '@prism-ui/react/base.css';
import './preview.css';

import { DocsContainer, type DocsContainerProps } from '@storybook/blocks';
import type { Decorator, Preview } from '@storybook/react';
import { useEffect, useState, type PropsWithChildren } from 'react';
import { ToastProvider } from '@prism-ui/react';
import { prismDark, prismLight } from './prismTheme';

type ThemeName = 'dark' | 'light';

const applyTheme = (theme: ThemeName) => {
  document.documentElement.dataset.theme = theme;
};

/** Sets [data-theme] on <html> from the toolbar, exactly as a consuming app would. */
const withTheme: Decorator = (Story, ctx) => {
  const theme = (ctx.globals.theme as ThemeName) ?? 'light';
  useEffect(() => applyTheme(theme), [theme]);
  applyTheme(theme);
  return (
    <ToastProvider>
      <Story />
    </ToastProvider>
  );
};

/** Docs pages follow the toolbar theme too (Storybook's docs theme is otherwise static). */
function ThemedDocsContainer(props: PropsWithChildren<DocsContainerProps>) {
  const ctx = props.context as unknown as {
    channel: { on: (e: string, fn: (p: { globals: { theme?: ThemeName } }) => void) => void; off: (e: string, fn: unknown) => void };
    store?: { userGlobals?: { globals?: { theme?: ThemeName } } };
  };
  const [theme, setTheme] = useState<ThemeName>(ctx.store?.userGlobals?.globals?.theme ?? 'light');
  useEffect(() => {
    const onGlobals = ({ globals }: { globals: { theme?: ThemeName } }) => {
      if (globals.theme) setTheme(globals.theme);
    };
    ctx.channel.on('globalsUpdated', onGlobals);
    return () => ctx.channel.off('globalsUpdated', onGlobals);
  }, [ctx.channel]);
  applyTheme(theme);
  return (
    <ToastProvider>
      <DocsContainer {...props} theme={theme === 'light' ? prismLight : prismDark} />
    </ToastProvider>
  );
}

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Colour theme',
      toolbar: {
        title: 'Theme',
        icon: 'contrast',
        items: [
          { value: 'dark', title: 'Dark', icon: 'moon' },
          { value: 'light', title: 'Light', icon: 'sun' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: 'light' },
  decorators: [withTheme],
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    controls: { expanded: true, matchers: { color: /(background|color)$/i } },
    backgrounds: { disable: true },
    docs: { container: ThemedDocsContainer, toc: false },
    a11y: { config: { rules: [{ id: 'region', enabled: false }] } },
    options: {
      storySort: {
        order: [
          'Introduction',
          'Foundations',
          ['Tokens'],
          'Actions',
          'Forms',
          'Navigation',
          'Overlays',
          'Feedback',
          'Display',
          'Data',
        ],
      },
    },
  },
};

export default preview;
