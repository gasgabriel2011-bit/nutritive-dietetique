import { useLayoutEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';

export default function Layout() {
  const { pathname, hash } = useLocation();

  useLayoutEffect(() => {
    if (!hash) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return (
    <div className="app-shell">
      <a href="#contenu" className="app-skip-link">Aller au contenu</a>
      <Navbar />
      <main id="contenu" className="min-w-0 flex-1">
        <Outlet />
      </main>
    </div>
  );
}
