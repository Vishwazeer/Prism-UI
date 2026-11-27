import { copyFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const from = fileURLToPath(new URL('../src/base.css', import.meta.url));
const to = fileURLToPath(new URL('../dist/base.css', import.meta.url));
copyFileSync(from, to);
console.log('base.css copied');
