import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('dist/client');
const files = [];
const walk = (dir) => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith('.html')) files.push(full);
  }
};
walk(root);

const errors = [];
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  const relative = path.relative(root, file);
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1]?.trim() || '';
  const description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1] || '';
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/i)?.[1] || '';
  const h1Count = (html.match(/<h1(?:\s|>)/gi) || []).length;
  const headings = [...html.matchAll(/<h([1-6])(?:\s|>)/gi)].map((match) => Number(match[1]));
  const images = [...html.matchAll(/<img\s[^>]*>/gi)].map((match) => match[0]);
  const bannedCustomerCopy = ['supplied', 'documented', 'editorial evidence', 'promotional archive', 'source material'];
  if (!title) errors.push(`${relative}: missing title`);
  if (!description || description.length > 160) errors.push(`${relative}: meta description length ${description.length}`);
  if (!canonical.startsWith('https://robertsmeatsandcatering.com/')) errors.push(`${relative}: invalid canonical ${canonical}`);
  if (h1Count !== 1) errors.push(`${relative}: expected one h1, found ${h1Count}`);
  for (let i = 1; i < headings.length; i += 1) if (headings[i] > headings[i - 1] + 1) errors.push(`${relative}: heading jumps from h${headings[i - 1]} to h${headings[i]}`);
  for (const image of images) if (!/\salt(?:\s|=)/i.test(image)) errors.push(`${relative}: image missing alt attribute`);
  for (const phrase of bannedCustomerCopy) if (html.toLowerCase().includes(phrase)) errors.push(`${relative}: internal research language exposed: ${phrase}`);
  for (const match of html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)) {
    try { JSON.parse(match[1]); } catch { errors.push(`${relative}: invalid JSON-LD`); }
  }
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Validated SEO essentials, heading order, image alt attributes and JSON-LD on ${files.length} generated pages.`);
