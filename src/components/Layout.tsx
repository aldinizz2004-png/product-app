import { Link, NavLink, Outlet } from 'react-router-dom';
import type { Notice } from '../types';
import { Toast } from './Toast';

interface LayoutProps {
  notice: Notice | null;
  onDismissNotice: () => void;
}

const navClass = ({ isActive }: { isActive: boolean }): string =>
  isActive ? 'nav-link active nav-link-on' : 'nav-link';

export function Layout({ notice, onDismissNotice }: LayoutProps) {
  return (
    <>
      <div className="scene" aria-hidden="true">
        <i className="orb o1" />
        <i className="orb o2" />
        <i className="orb o3" />
      </div>
      <header className="sticky-top pt-3 topbar">
        <div className="container">
          <nav className="navbar glass rounded-4 px-3 py-2" aria-label="Main">
            <Link to="/products" className="navbar-brand d-flex align-items-center gap-2 m-0 brand">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="M3 6.5 10 3l7 3.5v7L10 17l-7-3.5z" />
                  <path d="M3 6.5 10 10l7-3.5M10 10v7" />
                </svg>
              </span>
              <span className="fs-6">Products</span>
            </Link>
            <div className="d-flex align-items-center gap-2">
              <NavLink to="/products" className={navClass}>
                Catalog
              </NavLink>
              <Link to="/products/new" className="btn btn-light btn-sm rounded-pill px-3">
                Add product
              </Link>
            </div>
          </nav>
        </div>
      </header>
      <main className="container py-4 py-md-5">
        <Outlet />
      </main>
      <Toast notice={notice} onDismiss={onDismissNotice} />
    </>
  );
}
