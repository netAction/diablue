import { getCollection, getEntry } from 'astro:content';
import { buildNavigation } from './navigation';
import { buildRoutes, normalizeRoute } from './routes';
import { validatePages } from './validate-pages';

export async function loadSite() {
  const [pageEntries, locale, languageEntry, navigationEntry, site, routeEntries, dictionaryEntries, planEntries] = await Promise.all([
    getCollection('pages'), getEntry('locales', 'de'), getEntry('languages', 'languages'),
    getEntry('navigation', 'site'), getEntry('siteInfo', 'site'), getCollection('routes'),
    getCollection('translations'), getCollection('diabetesPlan'),
  ]);
  if (!locale || !languageEntry || !navigationEntry || !site) throw new Error('Website-Konfiguration fehlt in content/locales, content/meta oder content/navigation.');

  const sources = new Map(pageEntries.map(({ id, data }) => [id, { ...data, key: id, path: normalizeRoute(data.path) }]));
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
  return { sources, navigation, siteInfo: site.data, strings: locale.data, languages, dictionaries, course, routes };
}
