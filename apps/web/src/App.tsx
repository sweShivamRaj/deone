import { lazy, Suspense } from 'react';
import { Shell } from './shell/Shell';
import { ThemeProvider } from './theme/ThemeProvider';
const Showcase = import.meta.env.DEV
  ? lazy(() => import('./showcase/Showcase'))
  : null;
export function App() {
  return Showcase &&
    location.pathname.replace(/\/+$/, '') === '/design-system' ? (
    <Suspense fallback={<main aria-busy="true">Loading deone</main>}>
      <Showcase />
    </Suspense>
  ) : (
    <ThemeProvider>
      <Shell />
    </ThemeProvider>
  );
}
