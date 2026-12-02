import pdfMake from 'pdfmake/build/pdfmake.js';
import robotoUrl from './assets/Roboto-Regular.ttf?url';
import { originalDefinition, slugify } from './original-definition.mjs';
import originalTemplate from './assets/original-template.svg?raw';
import { pdfFieldKey, pdfFields } from './pdf-fields';

export async function downloadPdf(values?: FormData) {
  const response = await fetch(robotoUrl);
  if (!response.ok) throw new Error('PDF-Schrift konnte nicht geladen werden.');
  const roboto = new Uint8Array(await response.arrayBuffer());
  const font = 'Diablue-Roboto-Regular.ttf';
  pdfMake.addVirtualFileSystem({ [font]: { data: roboto } });
  pdfMake.addFonts({ Roboto: { normal: font } });

  const customTexts = Object.fromEntries([...pdfFields.keys()].map((key) => [key, '']));
  for (const [id, value] of values ?? []) {
    const key = pdfFieldKey(id);
    if (pdfFields.has(key)) customTexts[key] = String(value);
  }
  const unit = customTexts['1-zielbereich-einheit'];
  const name = slugify(customTexts['1-name-1']);
  const filename = values && name ? name + '.pdf' : values ? 'Diabetesplan.pdf' : 'Diabetesplan-Vordruck.pdf';
  await pdfMake.createPdf(originalDefinition(customTexts, unit, originalTemplate)).download(filename);
}
