export function exercise(expected: string[]) {
  return {
    expected,
    selected: [] as string[],
    result: null as boolean | null,

    choose(id: string) {
      if (this.result !== null) return;

      if (this.selected.includes(id)) {
        this.selected = this.selected.filter((choice) => choice !== id);
        return;
      }

      this.selected = [...this.selected, id];
      if (this.selected.length === this.expected.length) {
        this.result = this.selected.every((choice) => this.expected.includes(choice));
      }
    },

    state(id: string) {
      if (this.result === null) return this.selected.includes(id) ? 'selected' : 'idle';
      if (this.expected.includes(id)) return 'correct';
      return this.selected.includes(id) ? 'incorrect' : 'idle';
    },

    mark(id: string) {
      const state = this.state(id);
      if (state === 'correct') return '✓';
      if (state === 'incorrect') return '✕';
      return '';
    },
  };
}
