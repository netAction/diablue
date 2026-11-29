import pdfMake from 'pdfmake/build/pdfmake.js';
import type { Plan } from './content';
import { originalDefinition, slugify } from './original-definition.mjs';
import originalTemplate from './assets/original-template.svg?raw';
import { pdfFieldKey } from './pdf-fields';

export function makePdf(plan: Plan, roboto: Uint8Array, values?: Pick<FormData, 'get'>) {
  const font = 'Diablue-Roboto-Regular.ttf';
  pdfMake.addVirtualFileSystem({ [font]: { data: roboto } });
  pdfMake.addFonts({ Roboto: { normal: font } });

  const fields = plan.sections.flatMap(({ rows }) => rows.flat());
  const customTexts = Object.fromEntries(fields.map(({ id }) => [
    pdfFieldKey(id), values?.get(id)?.toString() ?? '',
  ]));
  const unit = customTexts['1-zielbereich-einheit'];
  const name = slugify(customTexts['1-name-1']);
  return {
    document: pdfMake.createPdf(originalDefinition(customTexts, unit, originalTemplate)),
    filename: values && name ? name + '.pdf' : values ? 'Diabetesplan.pdf' : 'Diabetesplan-Vordruck.pdf',
  };
}
