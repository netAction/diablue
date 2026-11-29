export const pdfFields = new Map<string, 'text' | 'multiline' | 'unit'>([
  ['1-name-1', 'text'],
  ['1-name-2', 'text'],
  ['1-therapie-1', 'multiline'],
  ['1-therapie-2', 'multiline'],
  ['1-therapie-3', 'multiline'],
  ['1-zielbereich-einheit', 'unit'],
  ['1-zielbereich-vor', 'text'],
  ['1-zielbereich-nach', 'text'],
  ['1-zielbereich-sport', 'text'],
  ['1-zielbereich-sport-text', 'multiline'],
  ['1-zielbereich-schwimmen', 'text'],
  ['1-zielbereich-schwimmen-text', 'multiline'],
  ['1-unterzucker-grenze', 'text'],
  ['1-unterzucker-text', 'multiline'],
  ['1-ueberzucker-grenze', 'text'],
  ['1-ueberzucker-text', 'multiline'],
  ['1-unterschrift-links', 'text'],
  ['1-unterschrift-rechts', 'text'],
]);

export function pdfFieldKey(id: string) {
  return '1-' + id.toLowerCase().replaceAll('ü', 'ue').replaceAll(' ', '-');
}
