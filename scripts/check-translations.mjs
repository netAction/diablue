import { spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const result = spawnSync(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], {
  cwd: fileURLToPath(root),
  env: { ...process.env, DIABLUE_TRANSLATION_REPORT: '1' },
  stdio: 'inherit',
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status ?? 1);

const report = JSON.parse(readFileSync(new URL('.astro/missing-translations.json', root), 'utf8'));
for (const [language, missing] of Object.entries(report)) {
  console.log(`${language}: ${Object.keys(missing).length} fehlende deutsche Textwerte`);
}
console.log('Bericht mit Seitenschlüsseln: .astro/missing-translations.json');
