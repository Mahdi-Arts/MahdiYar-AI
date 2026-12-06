import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';

const output = path.resolve('dist');
const metadata = JSON.parse(await readFile(path.resolve('metadata.json'), 'utf8'));
assert.deepEqual(metadata.requestFramePermissions, [], 'browser app must not request unused microphone or camera permissions');
const files = [];
async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await collect(file);
    else files.push(file);
  }
}
await collect(output);
const htmlPath = path.join(output, 'index.html');
const html = await readFile(htmlPath, 'utf8');
const bundle = (await Promise.all(files.filter((file) => /\.(?:js|css|html)$/.test(file))
  .map((file) => readFile(file, 'utf8')))).join('\n');

assert.ok(files.some((file) => file.endsWith('.js')), 'production JavaScript bundle must exist');
assert.ok(files.some((file) => file.endsWith('.css')), 'locally compiled stylesheet must exist');
assert.match(html, /<script[^>]+src="\/(?:[^"/]+\/)*assets\//, 'HTML must load the locally bundled application');
assert.doesNotMatch(html, /<script[^>]+src="https?:/i, 'HTML must not load third-party scripts');
assert.doesNotMatch(html, /rel="stylesheet"[^>]+href="https?:/i, 'HTML must not load third-party stylesheets');
for (const marker of ['MAHDIYAR_CI_KEY_SENTINEL', 'GEMINI_API_KEY', 'process.env.API_KEY', 'new GoogleGenAI']) {
  assert.ok(!bundle.includes(marker), `production bundle must not contain ${marker}`);
}
console.log(`Bundle safety checks passed (${files.length} files; local app/CSS; no client provider key or SDK initializer)`);
