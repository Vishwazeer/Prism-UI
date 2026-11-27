import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  sourcemap: true,
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  // CSS Modules: esbuild scopes class names and emits one dist/index.css.
  loader: { '.css': 'local-css' },
  banner: { js: '"use client";' },
});
