import { Marked } from 'marked';

export type LinkTargets = Record<string, string>;
const origin = 'https://www.diablue.de';

export function localizeLink(href: string, targets: LinkTargets, sourcePath: string) {
  if (href.startsWith('#') || href.startsWith('?')) return href;
  try {
    const url = new URL(href, origin + sourcePath);
    if (url.origin !== origin) return href;
    const normalized = encodeURI(decodeURI(url.pathname).normalize('NFC'));
    const path = normalized.endsWith('/') ? normalized : normalized + '/';
    return Object.hasOwn(targets, path) ? targets[path] + url.search + url.hash : href;
  } catch {
    return href;
  }
}

export function markdown(link: (href: string) => string) {
  return new Marked({
    breaks: true,
    walkTokens(token) {
      if (token.type === 'link' && 'href' in token && typeof token.href === 'string') {
        token.href = link(token.href);
      }
    },
  });
}
