import { readFile } from 'node:fs/promises';
import { imageMetadata } from 'astro/assets/utils';

const sizes = new Map<string, { width: number; height: number }>();

// Read the actual localized file at build time. External images stay untouched.
export async function dimensions(src: string) {
  if (!src.startsWith('/')) return {};
  const path = new URL(src, 'https://local.invalid').pathname;
  const cached = sizes.get(path);
  if (cached && !import.meta.env.DEV) return cached;
  const { width, height } = await imageMetadata(await readFile('public' + path), src);
  const size = { width: Math.round(width), height: Math.round(height) };
  sizes.set(path, size);
  return size;
}
