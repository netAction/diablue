import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { diabetesPlan } from './features/diabetesplan/content';

const key = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const path = z.string().regex(/^\/(?:[^\s/?#\\]+\/)*$/);
const target = z.string().regex(/^(?:\/(?!\/)[^\\\s]*|https?:\/\/[^\s]+|mailto:[^\s]+|#[^\s]+)$/i);
const image = z.object({
  src: target,
  alt: z.string(),
  caption: z.string().optional(),
  size: z.enum(['icon', 'compact', 'narrow', 'medium', 'content', 'wide', 'full']).optional(),
  href: target.optional(),
});
const block = z.discriminatedUnion('type', [
  z.object({ type: z.literal('text'), body: z.string(), variant: z.enum(['prose', 'lead']).optional() }),
  image.extend({ type: z.literal('image') }),
  z.object({ type: z.literal('callout'), body: z.string(), title: z.string().optional(), tone: z.enum(['info', 'important', 'positive']).default('info') }),
  z.object({ type: z.literal('table'), columns: z.array(z.string()).min(1), rows: z.array(z.array(z.string())), caption: z.string().optional(), rowHeaders: z.boolean().optional(), striped: z.boolean().optional() }),
  z.object({
    type: z.literal('exercise'),
    id: key,
    mode: z.enum(['single', 'multiple', 'reveal']),
    prompt: z.string().optional(),
    choices: z.array(z.object({ id: key, label: z.string(), correct: z.boolean() })).default([]),
    solution: z.string(),
    incorrectFeedback: z.string().optional(),
    revealLabel: z.string().optional(),
    hideHeading: z.boolean().optional(),
  }),
]);
const comparisonText = z.strictObject({ heading: z.string().min(1), body: z.string().min(1) });

const pages = defineCollection({
  loader: glob({ base: './content/pages/de', pattern: '**/*.yaml' }),
  schema: z.object({
    key,
    locale: z.literal('de'),
    path,
    title: z.string().min(1),
    navTitle: z.string().optional(),
    description: z.string().optional(),
    template: z.enum(['overview', 'article', 'diabetesplan', 'diabetesplan-info', 'prevention']),
    blocks: z.array(block).default([]),
    planLink: z.strictObject({ page: key, label: z.string().min(1) }).optional(),
    comparison: z.strictObject({
      supporting: comparisonText,
      illustration: image.pick({ src: true, alt: true }),
      straining: comparisonText,
    }).optional(),
  }),
});

const locales = defineCollection({
  loader: glob({ base: './content/locales', pattern: 'de.yaml' }),
  schema: z.strictObject({
    skipLink: z.string(),
    primaryNav: z.string(),
    menu: z.string(),
    closeMenu: z.string(),
    languageNav: z.string(),
    footerNav: z.string(),
    home: z.string(),
    next: z.string(),
    childrenNav: z.string(),
    password: z.string(),
    acceptNotice: z.string(),
    wrongCode: z.string(),
    notice: z.string(),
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
