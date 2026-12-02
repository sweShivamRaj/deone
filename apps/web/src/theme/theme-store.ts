export type ThemePreference = 'light' | 'dark' | 'system';
export const storageKey = 'deone-theme-preference';
export function readPreference(): ThemePreference {
  try {
    const value = localStorage.getItem(storageKey);
    if (value === 'light' || value === 'dark') return value;
  } catch {
    /* Private browsing can block persistence. */
  }
  return 'system';
}
