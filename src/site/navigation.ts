import type { CollectionEntry } from 'astro:content';
import type { Page } from '../localization';

export type Navigation = CollectionEntry<'navigation'>['data'];
export type Link = { href: string; label: string };
export type LanguageLink = Link & { lang: string; dir: 'ltr' | 'rtl'; flag: string };

export function buildNavigation(navigation: Navigation, pages: ReadonlyMap<string, Page>) {
  const { home, curriculum, tiles, menu } = navigation;
  const file = 'content/navigation/site.yaml';
  const parents = new Map<string, string>();
  const menuPages = new Set<string>();
  const childrenOf = (key: string) => Object.hasOwn(curriculum, key) ? curriculum[key] : [];
  const errors: string[] = [];
  const check = (location: string, key: string) => {
    if (!pages.has(key)) errors.push(`${location} verweist auf die unbekannte Seite „${key}“.`);
  };

  check('home', home);
  if (pages.get(home)?.path !== '/') errors.push('Die deutsche Startseite braucht den Pfad „/“.');
  for (const { page } of menu) {
    check('menu', page);
    if (menuPages.has(page)) errors.push(`„${page}“ steht mehrfach im Menü.`);
    menuPages.add(page);
  }
  for (const [parent, children] of Object.entries(curriculum)) {
    check('curriculum', parent);
    if (pages.has(parent) && pages.get(parent)?.template !== 'overview') {
      errors.push(`„${parent}“ braucht das Template „overview“, um Kapitel anzuzeigen.`);
    }
    for (const [index, child] of children.entries()) {
      check(`curriculum.${parent}[${index}]`, child);
      if (child === home) errors.push('Die Startseite kann kein Unterkapitel sein.');
      if (parents.has(child)) errors.push(`„${child}“ kommt mehrfach im Kapitelbaum vor.`);
      else parents.set(child, parent);
    }
  }
  for (const key of Object.keys(tiles)) {
    check('tiles', key);
    if (!childrenOf(home).includes(key)) errors.push(`Die Kachel „${key}“ gehört zu keinem Kapitel auf der Startseite.`);
  }
  if (errors.length) throw new Error(`${file}\n${errors.join('\n')}`);

  const nextFor = courseSuccessors(home, curriculum);
  return {
    childrenOf,
    chapterFor(page: string) {
      const parent = parents.get(page);
      return parent === home ? undefined : parent;
    },
    nextFor,
  };
}

export function courseSuccessors(home: string, curriculum: Navigation['curriculum']) {
  const visited = new Set([home]);
  const course: string[] = [];
  const walk = (parent: string) => {
    for (const child of Object.hasOwn(curriculum, parent) ? curriculum[parent] : []) {
      if (visited.has(child)) throw new Error(`content/navigation/site.yaml enthält einen Kreis bei „${child}“.`);
      visited.add(child);
      course.push(child);
      walk(child);
    }
  };
  walk(home);
  const disconnected = Object.keys(curriculum).filter((key) => !visited.has(key));
  if (disconnected.length) throw new Error(`content/navigation/site.yaml enthält Kapitel außerhalb des Baums: ${disconnected.join(', ')}.`);
  if (!course.length) throw new Error(`content/navigation/site.yaml enthält keinen Kurs ab der Startseite.`);

  const next = new Map(course.map((page, index) => [page, course[(index + 1) % course.length]]));
  return (key: string) => next.get(key) ?? course[0];
}
