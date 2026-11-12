import fs from 'node:fs';
import zlib from 'node:zlib';

const unescapePdf = (value) => value
  .replace(/\\([0-7]{1,3})/g, (_, oct) => String.fromCharCode(parseInt(oct, 8)))
  .replace(/\\n/g, '\n')
  .replace(/\\r/g, '\r')
  .replace(/\\t/g, '\t')
  .replace(/\\b/g, '\b')
  .replace(/\\f/g, '\f')
  .replace(/\\([()\\])/g, '$1');

function decodeHex(value) {
  const clean = value.replace(/\s+/g, '');
  const padded = clean.length % 2 ? `${clean}0` : clean;
  return Buffer.from(padded, 'hex').toString('latin1');
}

function decodeAscii85(bytes) {
  const input = bytes.toString('ascii').replace(/^\s*<~/, '').replace(/~>\s*$/, '').replace(/\s+/g, '');
  const output = [];
  let group = [];
  for (const char of input) {
    if (char === 'z' && group.length === 0) {
      output.push(0, 0, 0, 0);
      continue;
    }
    const code = char.charCodeAt(0);
    if (code < 33 || code > 117) continue;
    group.push(code - 33);
    if (group.length === 5) {
      let value = 0;
      for (const digit of group) value = value * 85 + digit;
      output.push((value >>> 24) & 255, (value >>> 16) & 255, (value >>> 8) & 255, value & 255);
      group = [];
    }
  }
  if (group.length > 1) {
    const size = group.length;
    while (group.length < 5) group.push(84);
    let value = 0;
    for (const digit of group) value = value * 85 + digit;
    const tail = [(value >>> 24) & 255, (value >>> 16) & 255, (value >>> 8) & 255, value & 255];
    output.push(...tail.slice(0, size - 1));
  }
  return Buffer.from(output);
}

function stringsFromBlock(block) {
  const out = [];
  const token = /\(((?:\\.|[^\\()])*)\)|<([0-9A-Fa-f\s]+)>/gs;
  for (const match of block.matchAll(token)) {
    out.push(match[1] !== undefined ? unescapePdf(match[1]) : decodeHex(match[2]));
  }
  return out;
}

function extractText(content) {
  const lines = [];
  for (const bt of content.matchAll(/BT([\s\S]*?)ET/g)) {
    const body = bt[1];
    let current = '';
    const op = /(\[(?:[^\]\\]|\\.)*\]|\((?:\\.|[^\\()])*\)|<[0-9A-Fa-f\s]+>)\s*(TJ|Tj|'|")|(?:T\*|Td|TD|Tm)\b/g;
    for (const match of body.matchAll(op)) {
      if (/\b(?:T\*|Td|TD|Tm)\b/.test(match[0]) && current.trim()) {
        lines.push(current.trim());
        current = '';
      }
      if (match[1]) current += stringsFromBlock(match[1]).join('');
    }
    if (current.trim()) lines.push(current.trim());
  }
  return lines.join('\n');
}

const writeFiles = process.argv.includes('--write');
for (const filename of process.argv.slice(2).filter((arg) => arg !== '--write')) {
  const data = fs.readFileSync(filename);
  const raw = data.toString('latin1');
  const chunks = [];
  const streamRe = /<<(.*?)>>\s*stream\r?\n/gs;
  for (const match of raw.matchAll(streamRe)) {
    const start = match.index + match[0].length;
    const end = raw.indexOf('endstream', start);
    if (end < 0) continue;
    let bytes = data.subarray(start, end);
    if (bytes.at(-1) === 10) bytes = bytes.subarray(0, -1);
    if (bytes.at(-1) === 13) bytes = bytes.subarray(0, -1);
    try {
      if (/\/ASCII85Decode/.test(match[1])) bytes = decodeAscii85(bytes);
      if (/\/FlateDecode/.test(match[1])) bytes = zlib.inflateSync(bytes);
      const text = extractText(bytes.toString('latin1'));
      if (text) chunks.push(text);
    } catch {}
  }
  const result = chunks.join('\n');
  if (writeFiles) {
    const safeName = filename.split(/[\\/]/).at(-1).replace(/\.pdf$/i, '.txt');
    fs.mkdirSync('tmp/pdf-text', { recursive: true });
    fs.writeFileSync(`tmp/pdf-text/${safeName}`, result, 'utf8');
  } else {
    process.stdout.write(`\n===== ${filename} =====\n${result}\n`);
  }
}
