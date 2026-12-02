import { readFile, readdir } from 'node:fs/promises';
import { load } from 'js-yaml';
import { createTranslator, localizePlan } from '../src/localization.ts';
import { localizeEdition } from '../src/site/edition.ts';
import { pageSchema } from '../src/site/page-schema.ts';
import { createTranslationReport } from '../src/site/translation-report.ts';

const content = new URL('../content/', import.meta.url);
const yaml = async (file) => load(await readFile(new URL(file, content), 'utf8'));
const [navigation, siteInfo, strings, { languages }, plan, files] = await Promise.all([
  yaml('navigation/site.yaml'), yaml('meta/site.yaml'), yaml('locales/de.yaml'),
  yaml('meta/languages.yaml'), yaml('special/diabetesplan.yaml'), readdir(new URL('pages/de/', content), { recursive: true }),
]);
const sources = new Map(await Promise.all(files.filter((file) => file.endsWith('.yaml')).map(async (file) => {
  const key = file.replaceAll('\\', '/').slice(0, -5);
  return [key, { ...pageSchema.parse(await yaml('pages/de/' + file)), key }];
})));
const report = createTranslationReport();
const dictionaries = new Map();
for (const language of languages.filter(({ code }) => code !== 'de')) {
  const dictionary = JSON.parse(await readFile(new URL('translations/' + language.code + '.json', content), 'utf8'));
  dictionaries.set(language.code, dictionary);
  const translator = createTranslator(dictionary, (text, page) => report.record(language.code, text, page));
  localizeEdition({ sources, navigation, siteInfo, strings }, language, translator);
  localizePlan(plan, 'diabetesplan', translator.text);
}
const counts = await report.write(dictionaries);
for (const [language, entries] of Object.entries(counts)) {
  console.log(`${language}: ${Object.keys(entries).length} fehlende deutsche Textwerte`);
}
console.log('Bericht mit Seitenschlüsseln: .astro/missing-translations.json');
