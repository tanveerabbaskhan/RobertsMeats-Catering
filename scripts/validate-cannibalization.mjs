import fs from 'node:fs';

const targets = JSON.parse(fs.readFileSync('docs/seo-targets.json', 'utf8'));
const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const seenPaths = new Set();
const seenPrimaries = new Map();
const seenIntents = new Map();
const errors = [];

for (const target of targets) {
  const primary = normalize(target.primary);
  const intent = normalize(target.intent);
  if (seenPaths.has(target.path)) errors.push(`Duplicate SEO target path: ${target.path}`);
  if (seenPrimaries.has(primary)) errors.push(`Primary keyword overlap: ${target.path} and ${seenPrimaries.get(primary)} both target "${target.primary}"`);
  if (seenIntents.has(intent)) errors.push(`Search-intent overlap: ${target.path} and ${seenIntents.get(intent)} both use "${target.intent}"`);
  seenPaths.add(target.path);
  seenPrimaries.set(primary, target.path);
  seenIntents.set(intent, target.path);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`Validated ${targets.length} commercial SEO targets with unique primary keywords and intent labels.`);
