import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { pdfFieldKey, pdfFields } from './pdf-fields';

const field = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  type: z.enum(['text', 'multiline', 'unit']),
  defaultValue: z.string().optional(),
});

const schema = z.object({
  title: z.string().min(1),
  units: z.array(z.string().min(1)).min(1),
  sections: z.array(z.object({
    title: z.string().min(1),
    rows: z.array(z.array(field).min(1).max(3)).min(1),
  })).min(1),
}).superRefine(({ sections, units }, ctx) => {
  const seen = new Map<string, string>();
  sections.forEach(({ rows }, sectionIndex) => {
    rows.forEach((row, rowIndex) => {
      row.forEach(({ id, type, defaultValue }, fieldIndex) => {
        const path = ['sections', sectionIndex, 'rows', rowIndex, fieldIndex];
        const key = pdfFieldKey(id);
        const expectedType = pdfFields.get(key);
        const previousId = seen.get(key);
        if (!expectedType) {
          ctx.addIssue({ code: 'custom', path: [...path, 'id'], message: `Unbekanntes PDF-Feld „${key}“.` });
        } else if (type !== expectedType) {
          ctx.addIssue({ code: 'custom', path: [...path, 'type'], message: `PDF-Feld „${key}“ benötigt den Typ „${expectedType}“.` });
        }
        if (previousId !== undefined) {
          ctx.addIssue({ code: 'custom', path: [...path, 'id'], message: `PDF-Feld „${key}“ ist doppelt belegt (zuerst durch „${previousId}“).` });
        } else {
          seen.set(key, id);
        }
        if (type === 'unit' && defaultValue && !units.includes(defaultValue)) {
          ctx.addIssue({ code: 'custom', path: [...path, 'defaultValue'], message: 'Die voreingestellte Einheit muss in der Auswahl stehen.' });
        }
      });
    });
  });
  const missing = [...pdfFields.keys()].filter((key) => !seen.has(key));
  if (missing.length) {
    ctx.addIssue({ code: 'custom', path: ['sections'], message: `Fehlende PDF-Felder: ${missing.join(', ')}.` });
  }
});

export type Plan = z.output<typeof schema>;
export const diabetesPlan = defineCollection({
  loader: glob({ base: './content/special', pattern: 'diabetesplan.yaml' }),
  schema,
});
