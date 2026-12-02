import { z } from 'astro/zod';

export const key = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const path = z.string().regex(/^\/(?:[^\s/?#\\]+\/)*$/);
export const target = z.string().regex(/^(?:\/(?!\/)[^\\\s]*|https?:\/\/[^\s]+|mailto:[^\s]+|#[^\s]+)$/i);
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
    prompt: z.string({ error: 'Der Aufgabe fehlt eine Aufgabenstellung.' }).regex(/\S/, 'Der Aufgabe fehlt eine Aufgabenstellung.'),
    choices: z.array(z.object({ id: key, label: z.string().regex(/\S/, 'Leere Antwortmöglichkeit.'), correct: z.boolean() })).default([]),
    solution: z.string({ error: 'Der Aufgabe fehlt eine Lösung.' }).regex(/\S/, 'Der Aufgabe fehlt eine Lösung.'),
    incorrectFeedback: z.string().optional(),
    revealLabel: z.string().optional(),
    hideHeading: z.boolean().optional(),
  }),
]);
const comparisonText = z.strictObject({ heading: z.string().min(1), body: z.string().min(1) });

export const pageSchema = z.strictObject({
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
});
