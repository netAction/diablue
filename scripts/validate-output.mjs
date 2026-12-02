import { readFile, readdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'parse5';
import { load } from 'js-yaml';
import { courseSuccessors } from '../src/site/navigation.ts';

function* elements(node) {
  if (node.tagName) yield node;
  for (const child of node.childNodes ?? []) yield* elements(child);
}

function attr(element, name) {
  return element?.attrs.find((item) => item.name === name)?.value;
}

async function filesIn(root, dir = root) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map((entry) => {
    const file = join(dir, entry.name);
    return entry.isDirectory() ? filesIn(root, file) : relative(root, file).split(sep).join('/');
  }));
  return files.flat();
}

function localPath(href) {
  if (!href?.startsWith('/') || href.startsWith('//')) return undefined;
  return decodeURI(new URL(href, 'https://diablue.invalid').pathname).normalize('NFC');
}

export async function checkOutput(dir) {
  const navigation = load(await readFile(new URL('../content/navigation/site.yaml', import.meta.url), 'utf8'));
  const nextFor = courseSuccessors(navigation.home, navigation.curriculum);
  const root = fileURLToPath(dir);
  const files = await filesIn(root);
  const isPage = (file) => file === 'index.html' || file.endsWith('/index.html');
  const available = new Set(files.flatMap((file) => isPage(file)
    ? ['/' + file, '/' + file.slice(0, -'index.html'.length)]
    : ['/' + file]));
  const errors = new Set();
  const pages = new Map();
  for (const file of files.filter(isPage)) {
    const path = '/' + file.slice(0, -'index.html'.length);
    const nodes = [...elements(parse(await readFile(join(root, file), 'utf8')))];
    const html = nodes.find((node) => node.tagName === 'html');
    const key = attr(html, 'data-page-key');
    if (!key) {
      const redirect = nodes.find((node) => node.tagName === 'link' && attr(node, 'rel') === 'canonical');
      const target = localPath(attr(redirect, 'href'));
      if (!target || !available.has(target)) errors.add(`${path}: Weiterleitung ohne gültiges Ziel.`);
      continue;
    }

    const languages = nodes.find((node) => attr(node, 'data-language-menu') !== undefined);
    const links = new Map();
    for (const anchor of languages ? elements(languages) : []) {
      if (anchor.tagName !== 'a') continue;
      const lang = attr(anchor, 'hreflang');
      const target = localPath(attr(anchor, 'href'));
      if (!lang || !target || links.has(lang)) errors.add(`${path}: ungültiger oder doppelter Sprach-Link.`);
      else links.set(lang, target);
    }
    const footer = nodes.find((node) => attr(node, 'data-course-footer') !== undefined);
    const footerLinks = [...(footer ? elements(footer) : [])].filter((node) => node.tagName === 'a');
    const credit = nodes.filter((node) => attr(node, 'data-site-attribution') !== undefined);
    const home = attr(html, 'data-page-home') !== undefined;
    if (home ? footerLinks.length !== 0 || credit.length !== 1 : footerLinks.length !== 2 || credit.length || attr(footerLinks[1], 'rel') !== 'next') {
      errors.add(`${path}: der Footer braucht ${home ? 'den Lizenzhinweis' : 'genau Home und Weiter'}.`);
    }
    pages.set(path, { key, lang: attr(html, 'lang'), links, home, footerLinks });

    for (const node of nodes) {
      const href = node.tagName === 'a' ? attr(node, 'href') : node.tagName === 'img' ? attr(node, 'src') : undefined;
      const target = localPath(href);
      if (target && !available.has(target) && !available.has(target + '/')) {
        errors.add(`${path}: lokales Ziel „${target}“ fehlt.`);
      }
    }
  }

  const languages = new Set([...pages.values()].map(({ lang }) => lang));
  const homes = new Map();
  const identities = new Set();
  for (const [path, page] of pages) {
    const identity = `${page.lang}/${page.key}`;
    if (identities.has(identity)) errors.add(`${path}: doppelte Seite „${identity}“.`);
    identities.add(identity);
    if (!page.home) continue;
    if (homes.has(page.lang)) errors.add(`${path}: mehr als eine Startseite für „${page.lang}“.`);
    homes.set(page.lang, path);
  }
  if (!pages.size || !languages.has('de') || languages.has(undefined)) errors.add('Die Ausgabe enthält keine vollständigen Seiten mit deutscher Sprachfassung.');
  for (const [path, page] of pages) {
    if (languages.size > 1) {
      if (page.links.size !== languages.size) errors.add(`${path}: Anzahl der Sprach-Links passt nicht zu den veröffentlichten Sprachen.`);
      for (const lang of languages) {
        const href = page.links.get(lang);
        const target = pages.get(href);
        if (!target || target.key !== page.key || target.lang !== lang || target.links.get(page.lang) !== path) {
          errors.add(`${path}: Sprachwechsel „${page.lang} → ${lang} → ${page.lang}“ führt nicht zur selben Seite zurück.`);
        }
      }
    }
    if (!homes.has(page.lang)) errors.add(`${path}: keine Startseite für „${page.lang}“.`);
    if (!page.home) {
      const home = localPath(attr(page.footerLinks[0], 'href'));
      const next = pages.get(localPath(attr(page.footerLinks[1], 'href')));
      if (home !== homes.get(page.lang)) errors.add(`${path}: Home hat ein falsches Ziel.`);
      const expected = nextFor(page.key);
      if (!next || next.key !== expected || next.lang !== page.lang) {
        errors.add(`${path}: Weiter muss zur Seite „${expected}“ in „${page.lang}“ führen.`);
      }
    }
  }
  if (errors.size) throw new Error([...errors].join('\n'));
  return pages.size;
}

export function validateOutput() {
  return {
    name: 'validate-output',
    hooks: {
      async 'astro:build:done'({ dir, logger }) {
        const pages = await checkOutput(dir);
        logger.info(`${pages} Seiten auf Sprach-Rundlauf, Footer und lokale Ziele geprüft.`);
      },
    },
  };
}
