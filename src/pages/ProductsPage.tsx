import { useEffect, useMemo, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { CategoryFilter } from '../components/CategoryFilter';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EmptyState } from '../components/EmptyState';
import { ProductCard } from '../components/ProductCard';
import { SearchBar } from '../components/SearchBar';
import { StatusGate } from '../components/StatusGate';
import { formatNumber, formatPrice } from '../lib/format';
import { isSortKey } from '../lib/guards';
import { queryProducts, SORT_LABELS, summarize } from '../lib/products';
import { SORT_KEYS } from '../types';
import type { CategoryFilterValue, DataProps, Product, SortKey } from '../types';

interface ProductsPageProps extends DataProps {
  onDelete: (product: Product) => void;
  onReset: () => void;
}

const TYPING_TAGS = ['INPUT', 'TEXTAREA', 'SELECT'];

export function ProductsPage({ products, status, error, onRetry, onDelete, onReset }: ProductsPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<CategoryFilterValue>('All');
  const [sort, setSort] = useState<SortKey>('name');
  const [pendingDelete, setPendingDelete] = useState<Product | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const focusSearch = (event: KeyboardEvent) => {
      const active = document.activeElement;
      const typing = active !== null && TYPING_TAGS.includes(active.tagName);
      if (event.key === '/' && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', focusSearch);
    return () => window.removeEventListener('keydown', focusSearch);
  }, []);

  const visible = useMemo(
    () => queryProducts(products, { search, category, sort }),
    [products, search, category, sort],
  );
  const summary = useMemo(() => summarize(products), [products]);

  const clearFilters = () => {
    setSearch('');
    setCategory('All');
  };

  const confirmDelete = () => {
    if (pendingDelete !== null) onDelete(pendingDelete);
    setPendingDelete(null);
  };

  return (
    <>
      <div className="mb-4">
        <h1 className="h2 mb-1 page-title">Products</h1>
        <p className="text-body-secondary mb-0">Search, filter and manage your inventory.</p>
      </div>

      <StatusGate status={status} error={error} onRetry={onRetry}>
        <dl className="row g-3 mb-3">
          <div className="col-12 col-md-4">
            <div className="card glass stat h-100">
              <div className="card-body">
                <dt className="small text-body-secondary fw-normal">Products</dt>
                <dd className="fs-3 mb-0" data-testid="stat-count">{summary.count}</dd>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card glass stat h-100">
              <div className="card-body">
                <dt className="small text-body-secondary fw-normal">Units in stock</dt>
                <dd className="fs-3 mb-0">{formatNumber(summary.units)}</dd>
              </div>
            </div>
          </div>
          <div className="col-12 col-md-4">
            <div className="card glass stat h-100">
              <div className="card-body">
                <dt className="small text-body-secondary fw-normal">Inventory value</dt>
                <dd className="fs-3 mb-0">{formatPrice(summary.value)}</dd>
              </div>
            </div>
          </div>
        </dl>

        <section className="card glass" aria-label="Search and filters">
          <div className="card-body p-2 p-md-3 row g-2 align-items-center mx-0">
          <div className="col-12 col-lg">
            <SearchBar value={search} onChange={setSearch} inputRef={searchRef} />
          </div>
          <div className="col-12 col-lg-auto">
            <CategoryFilter value={category} onChange={setCategory} />
          </div>
          <div className="col-12 col-lg-auto">
          <select
            className="form-select rounded-pill sort"
            aria-label="Sort products"
            value={sort}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => {
              if (isSortKey(event.target.value)) setSort(event.target.value);
            }}
          >
            {SORT_KEYS.map((key) => (
              <option key={key} value={key}>
                {SORT_LABELS[key]}
              </option>
            ))}
          </select>
          </div>
          </div>
        </section>

        <p className="small text-body-secondary mt-3 mb-3 px-2 result-count" aria-live="polite">
          Showing {visible.length} of {products.length}
        </p>

        {products.length === 0 ? (
          <EmptyState
            title="No products yet"
            text="Add your first product to get started."
            action={
              <Link to="/products/new" className="btn btn-light rounded-pill px-4">
                Add product
              </Link>
            }
          />
        ) : visible.length === 0 ? (
          <EmptyState
            title="No matching products"
            text="Try a different search or category."
            action={
              <button type="button" className="btn btn-outline-light rounded-pill px-4" onClick={clearFilters}>
                Clear filters
              </button>
            }
          />
        ) : (
          <ul className="list-unstyled row row-cols-1 row-cols-sm-2 row-cols-lg-3 row-cols-xl-4 g-3 mb-0 product-grid">
            {visible.map((product) => (
              <li key={product.id} className="col">
                <ProductCard product={product} onDelete={setPendingDelete} />
              </li>
            ))}
          </ul>
        )}

        <div className="d-flex justify-content-center mt-5">
          <button type="button" className="btn btn-link btn-sm text-body-tertiary link-btn" onClick={onReset}>
            Reset demo data
          </button>
        </div>

        <ConfirmDialog
          open={pendingDelete !== null}
          title="Delete this product?"
          message={pendingDelete ? `"${pendingDelete.name}" will be removed from the catalog.` : ''}
          confirmLabel="Delete"
          onConfirm={confirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      </StatusGate>
    </>
  );
}
