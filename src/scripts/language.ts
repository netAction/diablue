export const languagePreferenceKey = 'diablue-language';

export function languageMenu() {
  return {
    remember(code: string) {
      try { localStorage.setItem(languagePreferenceKey, code); } catch {}
    },
  };
}
