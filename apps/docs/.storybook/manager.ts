import { addons } from '@storybook/manager-api';
import { prismDark, prismLight } from './prismTheme';

addons.setConfig({
  theme: prismLight,
  sidebar: { showRoots: true },
  toolbar: { zoom: { hidden: true }, eject: { hidden: true } },
});

addons.register('prism-theme-sync', (api) => {
  api.on('globalsUpdated', ({ globals }: { globals?: { theme?: string } }) => {
    if (globals?.theme === 'light' || globals?.theme === 'dark') {
      addons.setConfig({ theme: globals.theme === 'light' ? prismLight : prismDark });
    }
  });
});
