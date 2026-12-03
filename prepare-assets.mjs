import { copyFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';

const require = createRequire(import.meta.url);
const root = resolve('.');
const out = resolve(root, 'www/vendor');
await mkdir(out, { recursive: true });

const assets = [
  [require.resolve('peerjs/dist/peerjs.min.js'), resolve(out, 'peerjs.min.js')],
  [require.resolve('@emailjs/browser/dist/email.min.js'), resolve(out, 'email.min.js')]
];
for (const [source, target] of assets) {
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
  console.log(`Copied ${source} -> ${target}`);
}
