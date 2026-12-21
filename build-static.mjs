import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(__dirname, 'dist');

const STATIC_FILES = [
  'index.html',
  'main.css',
  'cube.css',
  'journey.css',
  'studio.js',
  'data.js',
  'palette.js',
  'favicon.svg',
  'og-preview.png',
  'robots.txt',
  'sitemap.xml',
  'stage.webp',
];

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

for (const name of fs.readdirSync(__dirname)) {
  if (STATIC_FILES.includes(name) || /^asset.*\.(webp|jpeg|jpg|png|ttf|pdf)$/i.test(name)) {
    fs.copyFileSync(path.join(__dirname, name), path.join(DIST, name));
  }
}

const count = fs.readdirSync(DIST).length;
console.log(`Built static dist/ with ${count} public assets.`);
