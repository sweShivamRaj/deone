import { lazy, Suspense } from 'react';
import { FoundationScreen } from './FoundationScreen';
const Showcase = import.meta.env.DEV
  ? lazy(() => import('./showcase/Showcase'))
  : null;
export function App() {
  return Showcase ? (
    <Suspense fallback={<main aria-busy="true">Loading deone</main>}>
      <Showcase />
    </Suspense>
  ) : (
    <FoundationScreen />
  );
}
