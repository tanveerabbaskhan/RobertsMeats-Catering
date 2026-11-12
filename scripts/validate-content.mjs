import fs from 'node:fs';

const source = fs.readFileSync(new URL('../src/data/pages.ts', import.meta.url), 'utf8');
const paths = [...source.matchAll(/^\s*record\('([^']+)'/gm)].map((match) => match[1]);
const errors = [];
if (paths.length !== 47) errors.push(`Expected 47 candidate paths, found ${paths.length}.`);
const duplicates = paths.filter((path, index) => paths.indexOf(path) !== index);
if (duplicates.length) errors.push(`Duplicate paths: ${[...new Set(duplicates)].join(', ')}`);
for (const path of paths) {
  if (!path.startsWith('/')) errors.push(`Path must start with /: ${path}`);
  if (path !== '/' && !path.endsWith('/')) errors.push(`Path must end with /: ${path}`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Validated ${paths.length} unique candidate paths with canonical trailing slashes.`);
