export function diabetesPlan() {
  return {
    busy: false,
    status: '',
    async download(form?: HTMLFormElement) {
      if (this.busy) return;
      this.busy = true;
      this.status = 'working';
      try {
        const values = form && new FormData(form);
        const { downloadPdf } = await import('./pdf');
        await downloadPdf(values);
        this.status = 'done';
      } catch {
        this.status = 'error';
      } finally {
        this.busy = false;
      }
    },
  };
}
