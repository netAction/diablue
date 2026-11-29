import type { CollectionEntry } from 'astro:content';
import type { SourcePage } from '../localization';
import type { LanguageLink } from './navigation';

export type Language = CollectionEntry<'languages'>['data']['languages'][number];
type RouteTable = CollectionEntry<'routes'>['data'];

export function normalizeRoute(path: string) {
  const decoded = decodeURI(path).normalize('NFC');
  if (!/^\/(?:[^\s/?#%\\]+\/)*$/.test(decoded) || decoded.split('/').some((segment) => segment === '.' || segment === '..')) {
    throw new Error(`Ungültiger Seitenpfad „${path}“.`);
  }
  return encodeURI(decoded);
}

export function routeParams(path: string) {
  return { path: decodeURI(path).slice(1, -1) || undefined };
}

export function buildRoutes(
  pages: ReadonlyMap<string, SourcePage>, home: string, languages: Language[], defaultLanguage: string,
  tables: ReadonlyMap<string, RouteTable>,
) {
  const codes = new Set(languages.map(({ code }) => code));
  if (codes.size !== languages.length || !codes.has(defaultLanguage)) throw new Error('Erwartet werden eindeutige Sprachcodes einschließlich Deutsch.');
  for (const code of tables.keys()) {
    if (!codes.has(code) || code === defaultLanguage) throw new Error(`content/routes/${code}.yaml gehört zu keiner konfigurierten Fremdsprache.`);
  }
  const paths = new Map<string, Map<string, string>>();
  const owners = new Map<string, string>();
  const aliases = new Map<string, string>();
  const register = (path: string, owner: string) => {
    const previous = owners.get(path);
    if (previous) throw new Error(`Doppelter Seitenpfad „${path}“ für „${previous}“ und „${owner}“.`);
    owners.set(path, owner);
  };
  for (const { code } of languages) {
    const isDefault = code === defaultLanguage;
    const entryPath = isDefault ? '/' : `/${code}/`;
    const table = tables.get(code);
    if (!isDefault && !table) throw new Error(`URL-Tabelle fehlt für „${code}“.`);
    for (const key of Object.keys(table ?? {})) {
      if (!pages.has(key)) throw new Error(`content/routes/${code}.yaml enthält den unbekannten Seitenschlüssel „${key}“.`);
    }
    const languagePaths = new Map<string, string>();
    for (const [key, page] of pages) {
      const configured = table && Object.hasOwn(table, key) ? table[key] : undefined;
      const fallback = key === home ? entryPath : entryPath.slice(0, -1) + page.path;
      const path = normalizeRoute(isDefault ? page.path : configured ?? fallback);
      if (!path.startsWith(entryPath)) throw new Error(`„${path}“ liegt außerhalb der Sprache „${code}“.`);
      register(path, `${code}/${key}`);
      languagePaths.set(key, path);
    }
    paths.set(code, languagePaths);
    const homePath = languagePaths.get(home)!;
    if (entryPath !== homePath) {
      register(entryPath, `Einstieg ${code}`);
      aliases.set(entryPath, homePath);
    }
  }
  const pathFor = (code: string, key: string) => paths.get(code)!.get(key)!;
  return {
    aliases, pathFor,
    languagesFor(key: string): LanguageLink[] {
      return languages.map(({ code, label, dir, flag }) => ({ href: pathFor(code, key), label, dir, flag, lang: code }));
    },
    linkTargetsFor(code: string) {
      return code === defaultLanguage ? {} : Object.fromEntries([...pages.keys()].map((key) => [
        pathFor(defaultLanguage, key), pathFor(code, key),
      ]));
    },
  };
}
