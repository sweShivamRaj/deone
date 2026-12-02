import { useSyncExternalStore } from 'react';
const subscribe = (update: () => void) => {
  window.addEventListener('popstate', update);
  return () => window.removeEventListener('popstate', update);
};
export function usePath() {
  return useSyncExternalStore(
    subscribe,
    () => location.pathname.replace(/\/+$/, '') || '/',
  );
}
