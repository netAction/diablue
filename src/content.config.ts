import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { diabetesPlan } from './features/diabetesplan/content';
import { key, path, target, pageSchema } from './site/page-schema';

const pages = defineCollection({
  loader: glob({ base: './content/pages/de', pattern: '**/*.yaml' }),
  schema: pageSchema,
});

const locales = defineCollection({
  loader: glob({ base: './content/locales', pattern: 'de.yaml' }),
  schema: z.strictObject({
    skipLink: z.string(),
    primaryNav: z.string(),
    zoomImage: z.string(),
    closeImage: z.string(),
    menu: z.string(),
    closeMenu: z.string(),
    languageNav: z.string(),
    footerNav: z.string(),
    home: z.string(),
    next: z.string(),
    childrenNav: z.string(),
    showSolution: z.string(),
    taskLabel: z.string(),
    quizSelection: z.string(),
    correct: z.string(),
    incorrect: z.string(),
    pdfBlank: z.string(),
    pdfGenerate: z.string(),
    pdfUnit: z.string(),
    pdfWorking: z.string(),
    pdfDone: z.string(),
    pdfError: z.string(),
    pdfNoJs: z.string(),
  }),
});

const languages = defineCollection({
  loader: glob({ base: './content/meta', pattern: 'languages.yaml' }),
  schema: z.strictObject({
    languages: z.array(z.strictObject({
      code: key,
      label: z.string().min(1),
      dir: z.enum(['ltr', 'rtl']),
      flag: z.string().regex(/^\/media\/flaggen\/[a-z0-9-]+\.svg$/),
    })).min(1),
  }),
});

const routes = defineCollection({
  loader: glob({ base: './content/routes', pattern: '*.yaml' }),
  schema: z.record(key, path),
});

const translations = defineCollection({
  loader: glob({ base: './content/translations', pattern: '*.json' }),
  schema: z.record(z.string(), z.union([
    z.string().min(1),
    z.object({
      default: z.string().optional(),
      pages: z.record(key, z.string()),
    }),
  ])),
});

const navigation = defineCollection({
  loader: glob({ base: './content/navigation', pattern: '*.yaml' }),
  schema: z.strictObject({
    home: key,
    curriculum: z.record(key, z.array(key)),
    menu: z.array(z.strictObject({ page: key, label: z.string().min(1) })).min(1),
    tiles: z.record(key, z.object({ src: target, label: z.string() })).default({}),
  }),
});

const siteInfo = defineCollection({
  loader: glob({ base: './content/meta', pattern: 'site.yaml' }),
  schema: z.strictObject({
    title: z.string(),
    brand: z.strictObject({ label: z.string(), image: target }),
    attribution: z.string().min(1),
    icons: z.array(z.object({ rel: z.enum(['icon', 'apple-touch-icon']), src: target, sizes: z.string().optional() })).default([]),
  }),
});

export const collections = { pages, locales, languages, routes, translations, navigation, siteInfo, diabetesPlan };
