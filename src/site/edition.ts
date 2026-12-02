import type { CollectionEntry } from 'astro:content';
import { localizeLocale, localizePage, type createTranslator, type Page } from '../localization.ts';
import type { Navigation } from './navigation';
import type { Language } from './routes';

export type SiteInfo = CollectionEntry<'siteInfo'>['data'];
interface Sources {
  sources: ReadonlyMap<string, Page>;
  navigation: Navigation;
  siteInfo: SiteInfo;
  strings: CollectionEntry<'locales'>['data'];
}

export function localizeEdition(source: Sources, language: Language, translator: ReturnType<typeof createTranslator>) {
  const { sources, navigation, siteInfo, strings } = source;
  const { text, image } = translator;
  const pages = new Map([...sources].map(([key, page]) => [key, language.code === 'de' ? page : localizePage(page, translator)]));
  const menu = navigation.menu.map(({ page, label }) => ({ page, label: text(label, page) }));
  const tiles = new Map(Object.entries(navigation.tiles).map(([key, tile]) => [
    key, { label: text(tile.label, key), image: image(tile.src, key) },
  ]));
  const nextLabels = new Map([...pages.keys()].map((key) => [key, text(strings.next, key)]));
  return {
    pages, menu, tiles, nextLabels,
    locale: localizeLocale(strings, language, text),
    siteInfo: {
      ...siteInfo, title: text(siteInfo.title, navigation.home),
      brand: { ...siteInfo.brand, image: image(siteInfo.brand.image, navigation.home) },
    },
  };
}
