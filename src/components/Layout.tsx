import { Link, NavLink, Outlet } from 'react-router-dom';
import type { Notice } from '../types';
import { Toast } from './Toast';

interface LayoutProps {
  notice: Notice | null;
  onDismissNotice: () => void;
}

const navClass = ({ isActive }: { isActive: boolean }): string => (isActive ? 'nav-link nav-link-on' : 'nav-link');

export function Layout({ notice, onDismissNotice }: LayoutProps) {
  return (
    <>
      <div className="scene" aria-hidden="true">
        <i className="orb o1" />
        <i className="orb o2" />
        <i className="orb o3" />
      </div>
      <header className="topbar">
        <div className="container topbar-inner glass">
          <Link to="/products" className="brand">
            <span className="brand-mark" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5z" />
                <path d="M3 6.5 10 10l7-3.5M10 10v7" />
              </svg>
            </span>
            <span className="brand-name">Products</span>
          </Link>
          <nav className="nav" aria-label="Main">
            <NavLink to="/products" className={navClass}>
              Catalog
            </NavLink>
            <Link to="/products/new" className="btn btn-primary btn-sm">
              Add product
            </Link>
          </nav>
        </div>
      </header>
      <main className="container page">
        <Outlet />
      </main>
      <Toast notice={notice} onDismiss={onDismissNotice} />
    </>
  );
}
