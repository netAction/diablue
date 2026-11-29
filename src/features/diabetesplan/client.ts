import type { Plan } from './content';
import robotoUrl from './assets/Roboto-Regular.ttf?url';

export function initializePlans() {
  for (const form of document.querySelectorAll<HTMLFormElement>('form[data-plan]')) {
    const submit = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const blank = form.querySelector<HTMLButtonElement>('[data-blank]');
    const status = form.querySelector<HTMLElement>('[data-status]');
    if (!submit || !blank || !status || !form.dataset.plan) continue;

    const plan = JSON.parse(form.dataset.plan) as Plan;
    let busy = false;

    const download = async (values?: FormData) => {
      if (busy) return;
      busy = true;
      submit.disabled = blank.disabled = true;
      status.textContent = status.dataset.working ?? '';
      try {
        const [{ makePdf }, response] = await Promise.all([import('./pdf'), fetch(robotoUrl)]);
        if (!response.ok) throw new Error('PDF-Schrift konnte nicht geladen werden.');
        const { document, filename } = makePdf(plan, new Uint8Array(await response.arrayBuffer()), values);
        await document.download(filename);
        status.textContent = status.dataset.done ?? '';
      } catch {
        status.textContent = status.dataset.error ?? '';
      } finally {
        busy = false;
        submit.disabled = blank.disabled = false;
      }
    };

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      void download(new FormData(form));
    });
    blank.addEventListener('click', () => void download());
    submit.disabled = blank.disabled = false;
  }
}
