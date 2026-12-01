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
      <div className="page-head">
        <div>
          <h1 className="page-title">Products</h1>
          <p className="page-sub">Search, filter and manage your inventory.</p>
        </div>
      </div>

      <StatusGate status={status} error={error} onRetry={onRetry}>
        <dl className="stats">
          <div className="stat glass">
            <dt>Products</dt>
            <dd data-testid="stat-count">{summary.count}</dd>
          </div>
          <div className="stat glass">
            <dt>Units in stock</dt>
            <dd>{formatNumber(summary.units)}</dd>
          </div>
          <div className="stat glass">
            <dt>Inventory value</dt>
            <dd>{formatPrice(summary.value)}</dd>
          </div>
        </dl>

        <section className="toolbar glass" aria-label="Search and filters">
          <SearchBar value={search} onChange={setSearch} inputRef={searchRef} />
          <CategoryFilter value={category} onChange={setCategory} />
          <select
            className="input sort"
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
        </section>

        <p className="result-count" aria-live="polite">
          Showing {visible.length} of {products.length}
        </p>

        {products.length === 0 ? (
          <EmptyState
            title="No products yet"
            text="Add your first product to get started."
            action={
              <Link to="/products/new" className="btn btn-primary">
                Add product
              </Link>
            }
          />
        ) : visible.length === 0 ? (
          <EmptyState
            title="No matching products"
            text="Try a different search or category."
            action={
              <button type="button" className="btn btn-soft" onClick={clearFilters}>
                Clear filters
              </button>
            }
          />
        ) : (
          <ul className="product-grid">
            {visible.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} onDelete={setPendingDelete} />
              </li>
            ))}
          </ul>
        )}

        <div className="page-foot">
          <button type="button" className="link-btn" onClick={onReset}>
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
