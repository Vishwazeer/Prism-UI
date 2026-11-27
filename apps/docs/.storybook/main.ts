import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { StorybookConfig } from '@storybook/react-vite';

const here = dirname(fileURLToPath(import.meta.url));

const config: StorybookConfig = {
  framework: { name: '@storybook/react-vite', options: {} },
  stories: ['../src/docs/*.mdx', '../src/stories/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-essentials', '@storybook/addon-a11y'],
  staticDirs: [
    '../public',
    { from: '../node_modules/@fontsource-variable/inter/files', to: '/fonts/inter' },
    { from: '../node_modules/@fontsource/jetbrains-mono/files', to: '/fonts/jetbrains-mono' },
  ],
  docs: { defaultName: 'Docs' },
  typescript: {
    // Reads JSDoc and prop types straight from the component source for the args tables.
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => !prop.parent || !/node_modules/.test(prop.parent.fileName),
    },
  },
  core: { disableTelemetry: true },
  async viteFinal(cfg) {
    // Stories import the library source so docgen and HMR see real components.
    // Tokens still come from the built package, exactly as a consuming app gets them.
    cfg.resolve ??= {};
    const alias = Array.isArray(cfg.resolve.alias) ? cfg.resolve.alias : [];
    cfg.resolve.alias = [
      ...alias,
      { find: /^@prism-ui\/react$/, replacement: resolve(here, '../../../packages/ui/src/index.ts') },
    ];
    return cfg;
  },
};

export default config;
