import type { CollectionEntry } from 'astro:content';
import type { Plan } from './features/diabetesplan/content';

export type SourcePage = CollectionEntry<'pages'>['data'];
export type Page = Omit<SourcePage, 'locale'> & { locale: string };
type Block = SourcePage['blocks'][number];
type LocaleStrings = CollectionEntry<'locales'>['data'];
type ChromeStrings = Omit<LocaleStrings, 'next'>;
export type Locale = ChromeStrings & { label: string; lang: string; dir: 'ltr' | 'rtl' };
type Language = CollectionEntry<'languages'>['data']['languages'][number];
export type Dictionary = CollectionEntry<'translations'>['data'];
type Translate = {
  (source: string, page?: string): string;
  (source: string | undefined, page?: string): string | undefined;
};

export function createTranslator(dictionary: Dictionary, onMissing?: (source: string, page?: string) => void) {
  const lookup = (source: string, page?: string) => {
    const entry = Object.hasOwn(dictionary, source) ? dictionary[source] : undefined;
    if (typeof entry === 'string') return entry;
    const scoped = entry && page && Object.hasOwn(entry.pages, page) ? entry.pages[page] : undefined;
    if (scoped?.trim()) return scoped;
    return entry?.default;
  };
  function text(source: string, page?: string): string;
  function text(source: string | undefined, page?: string): string | undefined;
  function text(source: string | undefined, page?: string) {
    if (!source?.trim()) return source;
    const translated = lookup(source, page);
    if (translated?.trim()) return translated;
    onMissing?.(source, page);
    return source;
  }
  const image = (source: string, page?: string) => {
    const translated = lookup(source, page);
    return translated && /^\/media\/[^\s?#\\]+$/.test(translated) ? translated : source;
  };
  return { text, image };
}

export function translationSuggestions(dictionary: Dictionary, missing: Iterable<string>) {
  const comparable = (value: string) => value.trim().replaceAll(/\s+/g, ' ').replace(/[.!?…]+$/u, '');
  const known = new Map<string, { source: string; translation: string }[]>();
  for (const [source, entry] of Object.entries(dictionary)) {
    const translation = typeof entry === 'string' ? entry : entry.default;
    if (!translation?.trim()) continue;
    const key = comparable(source);
    if (!known.has(key)) known.set(key, []);
    known.get(key)!.push({ source, translation });
  }
  const suggestions = new Map<string, { source: string; translation: string }>();
  for (const source of missing) {
    const [candidate, duplicate] = known.get(comparable(source)) ?? [];
    if (candidate && !duplicate && candidate.source !== source) suggestions.set(source, candidate);
  }
  return suggestions;
}

export function localizePage(source: SourcePage, locale: string, path: string, translator: ReturnType<typeof createTranslator>): Page {
  const text = (value: string) => translator.text(value, source.key);
  const optional = (value?: string) => translator.text(value, source.key);
  function block(value: Block): Block {
    switch (value.type) {
      case 'text':
        return { ...value, body: text(value.body) };
      case 'callout':
        return { ...value, title: optional(value.title), body: text(value.body) };
      case 'image':
        return { ...value, src: translator.image(value.src, source.key), alt: text(value.alt), caption: optional(value.caption) };
      case 'table':
        return { ...value, caption: optional(value.caption), columns: value.columns.map(text), rows: value.rows.map((row) => row.map(text)) };
      case 'exercise':
        return {
          ...value, prompt: optional(value.prompt), solution: text(value.solution),
          revealLabel: optional(value.revealLabel), incorrectFeedback: optional(value.incorrectFeedback),
          choices: value.choices.map((choice) => ({ ...choice, label: text(choice.label) })),
        };
    }
  }
  const comparisonSection = (section: NonNullable<SourcePage['comparison']>['supporting']) => ({
    heading: text(section.heading), body: text(section.body),
  });
  return {
    ...source, locale, path, title: text(source.title), navTitle: optional(source.navTitle),
    description: optional(source.description),
    blocks: source.blocks.map(block),
    planLink: source.planLink && { ...source.planLink, label: text(source.planLink.label) },
    comparison: source.comparison && {
      supporting: comparisonSection(source.comparison.supporting),
      illustration: {
        src: translator.image(source.comparison.illustration.src, source.key),
        alt: text(source.comparison.illustration.alt),
      },
      straining: comparisonSection(source.comparison.straining),
    },
  };
}

export function localizeLocale(source: LocaleStrings, language: Language, text: Translate): Locale {
  const { next, ...strings } = source;
  const translated = Object.fromEntries(Object.entries(strings).map(([key, value]) => [key, text(value)])) as ChromeStrings;
  return { ...translated, label: language.label, lang: language.code, dir: language.dir };
}

export function localizePlan(source: Plan, page: string, text: Translate): Plan {
  return {
    ...source,
    title: text(source.title, page),
    sections: source.sections.map(({ title, rows }) => ({
      title: text(title, page),
      rows: rows.map((row) => row.map((field) => ({ ...field, label: text(field.label, page) }))),
    })),
  };
}

