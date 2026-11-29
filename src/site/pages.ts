import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { createTranslator, localizeLocale, localizePage, localizePlan, type Locale, type Page, type SourcePage } from '../localization';
import type { Plan } from '../features/diabetesplan/content';
import { buildNavigation, type LanguageLink, type Link } from './navigation';
import { buildRoutes, normalizeRoute, routeParams } from './routes';
import { createTranslationReport } from './translation-report';
import { validatePages } from './validate-pages';

export type SiteInfo = CollectionEntry<'siteInfo'>['data'];
export interface PageProps {
  page: Page;
  locale: Locale;
  sourcePath: string;
  linkTargets: Record<string, string>;
  siteInfo: SiteInfo;
  isHome: boolean;
  detectLanguage: boolean;
  home: Link;
  chapter?: Link;
  next: Link;
  menu: Link[];
  children: (Link & { image?: string })[];
  translations: LanguageLink[];
  plan?: Plan;
  planLink?: Link;
}

export type RouteProps = PageProps | { redirect: string };

export async function getSitePaths(writeReport: boolean) {
  const [pageEntries, locale, languageEntry, navigationEntry, site, routeEntries, dictionaryEntries, planEntries] = await Promise.all([
    getCollection('pages'), getEntry('locales', 'de'), getEntry('languages', 'languages'),
    getEntry('navigation', 'site'), getEntry('siteInfo', 'site'), getCollection('routes'),
    getCollection('translations'), getCollection('diabetesPlan'),
  ]);
  if (!locale || !languageEntry || !navigationEntry || !site) throw new Error('Website-Konfiguration fehlt in content/locales, content/meta oder content/navigation.');

  const sources = new Map<string, SourcePage>();
  for (const { data: page } of pageEntries) {
    if (sources.has(page.key)) throw new Error(`Doppelter Seitenschlüssel „${page.key}“ in content/pages/de/.`);
    sources.set(page.key, { ...page, path: normalizeRoute(page.path) });
  }
  const navigation = navigationEntry.data;
  const defaultLanguage = 'de';
  const { languages } = languageEntry.data;
  const plans = new Map(planEntries.map(({ id, data }) => [id, data]));
  validatePages(sources, plans);
  const course = buildNavigation(navigation, sources);
  const routes = buildRoutes(sources, navigation.home, languages, defaultLanguage, new Map(routeEntries.map(({ id, data }) => [id, data])));
  const dictionaries = new Map(dictionaryEntries.map(({ id, data }) => [id, data]));
  const foreign = new Set(languages.map(({ code }) => code).filter((code) => code !== defaultLanguage));
  for (const code of foreign) if (!dictionaries.has(code)) throw new Error(`Texttabelle fehlt für „${code}“.`);
  for (const code of dictionaries.keys()) if (!foreign.has(code)) throw new Error(`Texttabelle „${code}“ gehört zu keiner Fremdsprache.`);
  const report = writeReport ? createTranslationReport() : undefined;

  const pages = languages.flatMap((language) => {
    const { code } = language;
    const isDefault = code === defaultLanguage;
    const translator = createTranslator(dictionaries.get(code) ?? {}, report && !isDefault
      ? (source, page) => report.record(code, source, page) : undefined);
    const localized = new Map([...sources].map(([key, source]) => [key,
      isDefault ? source : localizePage(source, code, routes.pathFor(code, key), translator),
    ]));
    const link = (key: string, label?: string): Link => {
      const page = localized.get(key)!;
      return { href: page.path, label: label ?? page.navTitle ?? page.title };
    };
    const identity = localizeLocale(locale.data, language, translator.text);
    const siteInfo = {
      ...site.data, title: translator.text(site.data.title, navigation.home),
      brand: { ...site.data.brand, image: translator.image(site.data.brand.image, navigation.home) },
    };
    const linkTargets = routes.linkTargetsFor(code);
    const home = link(navigation.home, identity.home);
    const menu = navigation.menu.map(({ page, label }) => link(page, translator.text(label, page)));
    return [...sources].map(([key, source]) => {
      const page = localized.get(key)!;
      const isHome = key === navigation.home;
      const chapter = course.chapterFor(key);
      const plan = plans.get(key);
      const props: PageProps = {
        page, locale: identity, sourcePath: source.path, linkTargets,
        siteInfo, isHome, detectLanguage: isHome && isDefault, home, menu,
        chapter: chapter ? link(chapter) : undefined,
        next: link(course.nextFor(key), translator.text(locale.data.next, key)),
        children: course.childrenOf(key).map((child) => {
          const tile = isHome && Object.hasOwn(navigation.tiles, child) ? navigation.tiles[child] : undefined;
          return { ...link(child, translator.text(tile?.label, child)), image: tile && translator.image(tile.src, child) };
        }),
        translations: routes.languagesFor(key),
        plan: plan && (isDefault ? plan : localizePlan(plan, key, translator.text)),
        planLink: page.planLink && link(page.planLink.page, page.planLink.label),
      };
      return { params: routeParams(page.path), props };
    });
  });
  if (report) await report.write(dictionaries);
  const aliases = [...routes.aliases].map(([path, redirect]) => ({ params: routeParams(path), props: { redirect } }));
  return [...pages, ...aliases];
}
