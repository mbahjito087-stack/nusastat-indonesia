// NusaStat hand-in (Node 22, standard library only).
//
// Copies the site (app/) and its screenshots (screenshots/) from beside this
// file into /output, then writes /output/dossier.json with the vendored
// make.fun library — the summary the judge reads (screenshots, first-load
// bytes, and the site's source). The grader runs this twice and both runs
// must write the same bytes, so nothing here depends on the clock, on
// randomness, or on the order files happen to be listed in.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const appDir = join(here, 'app');
const shotsDir = join(here, 'screenshots');

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

if (!existsSync(appDir)) fail('app/ is missing');
if (!existsSync(join(appDir, 'index.html'))) fail('app/index.html is missing');
if (!existsSync(shotsDir)) fail('screenshots/ is missing');

const shotFiles = readdirSync(shotsDir)
  .filter((name) => !name.startsWith('.') && statSync(join(shotsDir, name)).isFile())
  .sort();
if (shotFiles.length < 3 || shotFiles.length > 4) {
  fail(`expected 3 or 4 screenshots, found ${shotFiles.length}`);
}

mkdirSync(out, { recursive: true });
cpSync(appDir, join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
cpSync(shotsDir, join(out, 'screenshots'), { recursive: true });

// Same caps the gate enforces: dossier text at most 160 KiB, at most 4
// screenshots of at most 256 KiB, app/ at most 993 files and 16 MiB.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);

console.log(`main.ts: wrote ${shotFiles.length} screenshots and dossier.json (${dossier.length} bytes) to ${out}`);
