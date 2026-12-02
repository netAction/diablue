import type { Page } from '../localization';
import type { Plan } from '../features/diabetesplan/content';

export function validatePages(pages: ReadonlyMap<string, Page>, plans: ReadonlyMap<string, Plan>) {
  const errors: string[] = [];
  for (const page of pages.values()) {
    const issue = (message: string) => errors.push(`Seite „${page.key}“: ${message}`);
    if ((page.template === 'prevention') !== Boolean(page.comparison)) issue('„comparison“ gehört zum Template „prevention“.');
    if ((page.template === 'diabetesplan-info') !== Boolean(page.planLink)) issue('„planLink“ gehört zum Template „diabetesplan-info“.');
    if (page.planLink && pages.get(page.planLink.page)?.template !== 'diabetesplan') issue('„planLink.page“ muss auf einen Diabetesplan verweisen.');
    if (page.template === 'diabetesplan' && !plans.has(page.key)) issue('Formulardaten fehlen.');

    const exercises = new Set<string>();
    for (const [index, block] of page.blocks.entries()) {
      if (block.type === 'table' && block.rows.some((row) => row.length !== block.columns.length)) {
        issue(`Block ${index + 1}: Tabellenzeilen und Spaltenüberschriften müssen gleich viele Zellen haben.`);
      }
      if (block.type !== 'exercise') continue;
      if (exercises.has(block.id)) issue(`Aufgabe „${block.id}“ kommt mehrfach vor.`);
      exercises.add(block.id);
      if (new Set(block.choices.map(({ id }) => id)).size !== block.choices.length) issue(`Aufgabe „${block.id}“ hat doppelte Antwort-IDs.`);
      if (block.mode !== 'reveal' && block.choices.length < 2) issue(`Aufgabe „${block.id}“ braucht mindestens zwei Antwortmöglichkeiten.`);
      const correct = block.choices.filter((choice) => choice.correct).length;
      if (block.mode === 'single' && correct !== 1) issue(`Aufgabe „${block.id}“ braucht genau eine richtige Antwort.`);
      if (block.mode === 'multiple' && correct < 2) issue(`Aufgabe „${block.id}“ braucht mehrere richtige Antworten.`);
      if (block.mode === 'reveal' && block.choices.length) issue(`Aufgabe „${block.id}“ zeigt eine Lösung und darf keine Auswahlantworten enthalten.`);
    }
  }
  for (const key of plans.keys()) {
    if (pages.get(key)?.template !== 'diabetesplan') errors.push(`Formulardaten „${key}“ haben keine Seite mit Template „diabetesplan“.`);
  }
  if (errors.length) throw new Error(errors.join('\n'));
}
