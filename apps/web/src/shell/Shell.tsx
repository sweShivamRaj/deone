import { useEffect, useRef, useState } from 'react';
import { Menu, PanelLeft, Plus } from 'lucide-react';
import {
  BrandAppIcon,
  BrandWordmark,
  CircularProgress,
  DeoneButton,
  DeoneModal,
  GlassCard,
} from '../components/ui/Primitives';
import { useTheme } from '../theme/context';
import type { ThemePreference } from '../theme/theme-store';
import { routes, type Destination } from './routes';
import { Link } from './router';
import { usePath } from './usePath';
import { RouteBoundary } from './RouteBoundary';
import { Home } from './Home';
import './shell.css';
function Appearance() {
  const { preference, setPreference } = useTheme();
  return (
    <label className="appearance">
      Appearance
      <select
        value={preference}
        onChange={(e) => setPreference(e.target.value as ThemePreference)}
      >
        {['system', 'light', 'dark'].map((mode) => (
          <option key={mode} value={mode}>
            {mode[0]!.toUpperCase() + mode.slice(1)}
          </option>
        ))}
      </select>
    </label>
  );
}
export function Shell() {
  const path = usePath();
  const route = routes.find((item) => item.path === path);
  const immersive = path === '/focus/timer' || path === '/focus/deep';
  const title = route?.title ?? 'Page not found';
  const [modal, setModal] = useState<'more' | 'add' | null>(null);
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('deone-sidebar') === 'compact';
    } catch {
      return false;
    }
  });
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    document.title = title + ' · deone';
    main.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [path, title]);
  function toggle() {
    setCollapsed(!collapsed);
    try {
      localStorage.setItem('deone-sidebar', collapsed ? 'expanded' : 'compact');
    } catch {
      /* Keep session preference. */
    }
  }
  const nav = (item: Destination) => (
    <Link
      key={item.path}
      href={item.path}
      title={item.title}
      aria-label={item.title}
      aria-current={item.path === path ? 'page' : undefined}
      onClick={() => setModal(null)}
    >
      <item.icon />
      <span>{item.title}</span>
    </Link>
  );
  const primary = routes.slice(0, 4),
    secondary = routes.slice(4, 9);
  return (
    <div
      className={
        'app-shell ' +
        (collapsed ? 'compact ' : '') +
        (immersive ? 'immersive' : '')
      }
    >
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      {!immersive && (
        <>
          <aside className="rail">
            <Link className="brand" href="/" aria-label="deone Home">
              <BrandAppIcon />
              <span>
                <BrandWordmark />
              </span>
            </Link>
            <button
              className="sidebar-toggle"
              onClick={toggle}
              aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
              <PanelLeft />
            </button>
            <nav aria-label="Workspace">
              {primary.map(nav)}
              <hr />
              {secondary.map(nav)}
            </nav>
            <div className="rail-theme">
              <Appearance />
            </div>
          </aside>
          <header className="mobile-brand">
            <BrandAppIcon size={28} />
            <BrandWordmark height={20} />
          </header>
          <nav className="bottom" aria-label="Workspace">
            {primary.map(nav)}
            <button
              onClick={() => setModal('more')}
              aria-label="More destinations"
              data-active={secondary.some((item) => item.path === path)}
            >
              <Menu />
              More
            </button>
          </nav>
        </>
      )}
      <main id="content" ref={main} tabIndex={-1}>
        <header className="page-head">
          <div>
            {path === '/' && <small>Home</small>}
            <h1>
              {path === '/'
                ? 'Good ' +
                  (new Date().getHours() < 12
                    ? 'morning'
                    : new Date().getHours() < 18
                      ? 'afternoon'
                      : 'evening')
                : title}
            </h1>
          </div>
          {!immersive && (
            <DeoneButton
              onClick={() => setModal('add')}
              leftIcon={<Plus size={16} />}
            >
              Add Activity
            </DeoneButton>
          )}
        </header>
        <RouteBoundary key={path}>
          {path === '/' ? (
            <Home />
          ) : !route ? (
            <GlassCard>
              <p>This address doesn’t match a workspace page.</p>
              <Link href="/">Return Home</Link>
            </GlassCard>
          ) : (
            <GlassCard className="feature">
              <route.icon />
              <h2>
                {path === '/settings'
                  ? 'Preferences'
                  : route.title === 'Focus'
                    ? 'Focus workspace'
                    : immersive
                      ? 'Session status'
                      : 'Overview'}
              </h2>
              {route.empty && <p>{route.empty}</p>}
              {path === '/settings' && <Appearance />}
              {path === '/focus' && (
                <div className="focus-links">
                  <Link href="/focus/timer">Fullscreen Timer →</Link>
                  <Link href="/focus/deep">Deep Focus →</Link>
                </div>
              )}
              {immersive && (
                <>
                  {path === '/focus/timer' && (
                    <CircularProgress value={0} label="—" sublabel="Idle" />
                  )}
                  <Link href="/focus">Exit to Focus</Link>
                </>
              )}
            </GlassCard>
          )}
        </RouteBoundary>
      </main>
      <DeoneModal
        open={modal !== null}
        title={modal === 'more' ? 'More destinations' : 'Add Activity'}
        onClose={() => setModal(null)}
      >
        {modal === 'more' ? (
          <nav className="sheet-links" aria-label="More destinations">
            {secondary.map(nav)}
          </nav>
        ) : (
          <>
            <p>Activity creation will be available in a future update.</p>
            <Link href="/activities" onClick={() => setModal(null)}>
              View activities →
            </Link>
          </>
        )}
      </DeoneModal>
    </div>
  );
}
