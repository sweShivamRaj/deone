// Runs before styles and React to avoid a wrong-theme first paint.
(() => {
  let preference = 'system';
  try {
    preference = localStorage.getItem('deone-theme-preference') || 'system';
  } catch {
    /* Storage may be unavailable. */
  }
  const dark =
    preference === 'dark' ||
    (preference !== 'light' &&
      matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
})();
