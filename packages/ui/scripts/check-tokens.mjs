// Fails the lint step if a component stylesheet uses a raw colour instead of a token.
// Allowed: var(--x), transparent, currentColor, inherit. Disallowed: #hex, rgb(), hsl(), named colours.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../src', import.meta.url));
const files = [];
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (p.endsWith('.module.css')) files.push(p);
  }
};
walk(root);

const banned = [
  /#[0-9a-fA-F]{3,8}\b/,
  /\brgba?\(/,
  /\bhsla?\(/,
  /:\s*(white|black|red|green|blue|gray|grey)\s*;/,
];
const problems = [];
for (const file of files) {
  readFileSync(file, 'utf8')
    .split('\n')
    .forEach((line, i) => {
      if (line.trim().startsWith('/*')) return;
      if (banned.some((re) => re.test(line))) {
        problems.push(`${relative(root, file)}:${i + 1}  ${line.trim()}`);
      }
    });
}

if (problems.length) {
  console.error(`Raw colour values found (use a token from @prism-ui/tokens):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log(`check-tokens: ${files.length} stylesheets, no raw colours`);
