// Entry program for the national statistics site bounty (Node 22, standard library only).
//
// The site itself lives in app/ as plain static files (HTML, CSS, ES modules) that a browser
// opens at app/index.html. Nothing in app/ loads over the network: every figure, chart and
// style ships inside this repository. This program hands the site in — it copies app/ and
// screenshots/ next to itself into the output directory and writes dossier.json there with
// the vendored make.fun library, which the scorer re-runs byte for byte.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Local view: node serve.ts  ->  http://localhost:8080

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });

// Hand in the site and its screenshots exactly as committed.
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

// Dossier caps from the scorer's gate: text_max_bytes shapes the dossier text; the rest
// refuse an entry the scorer would refuse (over 4 screenshots or one over 256 KiB, over
// 993 files+directories in app/ or 16 MiB of app files).
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`dossier.json written (${dossier.length} bytes)`);
