// NusaStat hand-in for make.fun (Node 22, standard library only).
// The site is the plain static folder app/ beside this file: a browser
// opens app/index.html, with no build step and no network request.
// This program copies app/ and screenshots/ to /output (or to
// $MAKEFUN_OUTPUT_DIR outside the grader) and writes
// /output/dossier.json, the summary the judge reads, using the vendored
// make.fun library. Leave vendor/makefun-frontend.ts untouched: the
// scorer requires the dossier to be byte for byte what its own copy
// writes.
//
// Run it: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Start from an empty output directory so two runs write the same bytes.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps (see the kit's RULES.txt): at most 4 screenshots,
// each at most 256 KiB; app/ at most 993 files and directories and 16 MiB.
const dossierPath = join(out, 'dossier.json');
writeFileSync(
  dossierPath,
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
console.log(`NusaStat dossier written to ${dossierPath}`);
