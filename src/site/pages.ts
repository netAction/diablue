import { createTranslator, type Locale, type Page } from '../localization';
import { localizeEdition, type SiteInfo } from './edition';
import { loadSite } from './load';
import type { LanguageLink, Link } from './navigation';
import { routeParams, type Language } from './routes';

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
}

export type RouteProps = PageProps | { redirect: string };

function languagePaths(site: Awaited<ReturnType<typeof loadSite>>, language: Language) {
  const { code } = language;
  const { routes, navigation, course } = site;
  const edition = localizeEdition(site, language, createTranslator(site.dictionaries.get(code) ?? {}));
  const link = (key: string, label?: string): Link => {
    const page = edition.pages.get(key)!;
    return { href: routes.pathFor(code, key), label: label ?? page.navTitle ?? page.title };
  };
  const home = link(navigation.home, edition.locale.home);
  const menu = edition.menu.map(({ page, label }) => link(page, label));
  const linkTargets = routes.linkTargetsFor(code);
  return [...edition.pages].map(([key, page]) => {
    const path = routes.pathFor(code, key);
    const isHome = key === navigation.home;
    const chapter = course.chapterFor(key);
    const props: PageProps = {
      page: { ...page, path }, sourcePath: page.path, locale: edition.locale, siteInfo: edition.siteInfo,
      linkTargets, home, menu, isHome, detectLanguage: isHome && code === 'de',
      chapter: chapter ? link(chapter) : undefined,
      next: link(course.nextFor(key), edition.nextLabels.get(key)),
      children: course.childrenOf(key).map((child) => {
        const tile = isHome ? edition.tiles.get(child) : undefined;
        return { ...link(child, tile?.label), image: tile?.image };
      }),
      translations: routes.languagesFor(key),
    };
    return { params: routeParams(path), props };
  });
}

export async function getSitePaths() {
  const site = await loadSite();
  const pages = site.languages.flatMap((language) => languagePaths(site, language));
  const aliases = [...site.routes.aliases].map(([path, redirect]) => ({ params: routeParams(path), props: { redirect } }));
  return [...pages, ...aliases];
}
