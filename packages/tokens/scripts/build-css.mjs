import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { toCSS } from '../dist/index.js';

const out = fileURLToPath(new URL('../dist/tokens.css', import.meta.url));
writeFileSync(out, toCSS());
console.log('tokens.css written');
