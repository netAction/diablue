import { mkdir, writeFile } from 'node:fs/promises';
import { translationSuggestions, type Dictionary } from '../localization.ts';

export function createTranslationReport() {
  const missing = new Map<string, Map<string, Set<string>>>();
  return {
    record(language: string, source: string, page = '(Oberfläche)') {
      let texts = missing.get(language);
      if (!texts) missing.set(language, texts = new Map());
      let pages = texts.get(source);
      if (!pages) texts.set(source, pages = new Set());
      pages.add(page);
    },
    async write(dictionaries: ReadonlyMap<string, Dictionary>) {
      const report = Object.fromEntries([...dictionaries].map(([language, dictionary]) => {
        const texts = missing.get(language) ?? new Map<string, Set<string>>();
        const suggestions = translationSuggestions(dictionary, texts.keys());
        const entries = [...texts].sort(([first], [second]) => first.localeCompare(second, 'de'));
        return [language, Object.fromEntries(entries.map(([source, pages]) => [source, {
          pages: [...pages].sort(),
          suggestion: suggestions.get(source),
        }]))];
      }));
      await mkdir('.astro', { recursive: true });
      await writeFile('.astro/missing-translations.json', JSON.stringify(report, null, 2) + '\n');
      return report;
    },
  };
}
