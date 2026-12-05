// npm run assets        -> download + verify every file in assets.json into public/
// npm run assets:check  -> only verify what is already in public/ (used by npm run build)
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const BASE = 'https://media.prettysites.io/products/summit-kit/v1/';
const root = new URL('../', import.meta.url);
const list = JSON.parse(await readFile(new URL('assets.json', root), 'utf8'));
const check = process.argv.includes('--check');
const sha = (b) => createHash('sha256').update(b).digest('hex');

for (const a of list) {
  const dest = fileURLToPath(new URL('public/' + a.file, root));
  if (check) {
    const b = await readFile(dest).catch(() => null);
    if (!b || b.length !== a.bytes || sha(b) !== a.sha256) throw new Error('Run "npm run assets": media missing or changed: ' + a.file);
    continue;
  }
  const r = await fetch(BASE + a.file);
  if (!r.ok) throw new Error(`Asset download failed: ${a.file} (${r.status})`);
  const data = Buffer.from(await r.arrayBuffer());
  if (data.length !== a.bytes || sha(data) !== a.sha256) throw new Error('Asset checksum mismatch: ' + a.file);
  await mkdir(path.dirname(dest), { recursive: true });
  await writeFile(dest, data);
  console.log('Downloaded ' + a.file);
}
console.log(check ? `All ${list.length} assets verified` : `Done: ${list.length} assets in public/img`);
