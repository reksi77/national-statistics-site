// National Statistics Office of Aldoria — the entry program (Node 22,
// standard library only). The site lives in app/ as plain static files:
// ten pages, one stylesheet, and three scripts that draw the charts and
// wire up the controls, with no build step and nothing loaded over the
// network. This program hands the site in: it copies app/ and screenshots/
// from beside this file into the output directory and writes
// dossier.json there, using the kit's own buildDossier from
// vendor/makefun-frontend.ts, which must stay exactly as the kit shipped it.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer refuses an entry with fewer than 3 screenshots, so fail loudly
// here instead of handing in an entry that is invalid on arrival.
import { readdirSync } from 'node:fs';
const shots = existsSync(join(here, 'screenshots'))
  ? readdirSync(join(here, 'screenshots')).filter((f) => !f.startsWith('.'))
  : [];
if (shots.length < 3) throw new Error(`expected at least 3 screenshots, found ${shots.length}`);

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps are the scorer's own (reference/gate.json): text_max_bytes is the
// only one that shapes the dossier bytes; the rest refuse an entry the
// scorer would refuse — more than 4 screenshots or one over 256 KiB, more
// than 993 entries or 16 MiB under app/.
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);
