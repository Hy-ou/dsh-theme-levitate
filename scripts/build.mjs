import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const core = fs.readFileSync(path.join(root, 'src', 'client.core.js'), 'utf8');
const css = fs.readFileSync(path.join(root, 'src', 'theme.css'), 'utf8');
const marker = '"__LV_CSS__"';
if (!core.includes(marker)) throw new Error('CSS placeholder missing from src/client.core.js');
const output = core.replace(marker, JSON.stringify(css));
fs.writeFileSync(path.join(root, 'client.js'), output, 'utf8');
const kb = (Buffer.byteLength(output) / 1024).toFixed(1);
console.log(`Built client.js (${kb} KB)`);
