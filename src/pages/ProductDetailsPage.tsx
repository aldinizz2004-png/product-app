import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EmptyState } from '../components/EmptyState';
import { GlassPanel } from '../components/GlassPanel';
import { StatusGate } from '../components/StatusGate';
import { StockBadge } from '../components/StockBadge';
import { formatPrice } from '../lib/format';
import { findProduct } from '../lib/products';
import type { DataProps, Product } from '../types';

interface ProductDetailsPageProps extends DataProps {
  onDelete: (product: Product) => void;
}

export function ProductDetailsPage({ products, status, error, onRetry, onDelete }: ProductDetailsPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [confirming, setConfirming] = useState(false);
  const product = findProduct(products, id);

  const handleDelete = () => {
    if (product === undefined) return;
    setConfirming(false);
    onDelete(product);
    navigate('/products');
  };

  return (
    <StatusGate status={status} error={error} onRetry={onRetry}>
      {product === undefined ? (
        <EmptyState
          title="Product not found"
          text="This product does not exist or was deleted."
          action={
            <Link to="/products" className="btn btn-light rounded-pill px-4">
              Back to products
            </Link>
          }
        />
      ) : (
        <>
          <Link to="/products" className="d-inline-block mb-3 text-body-secondary back-link">
            Back to products
          </Link>
          <div className="row g-3 align-items-start details" data-category={product.category}>
            <div className="col-lg-7">
            <GlassPanel>
              <span className="tile tile-lg mb-3" aria-hidden="true">
                {product.name.charAt(0).toUpperCase()}
              </span>
              <div>
                <span className="badge rounded-pill text-bg-secondary fw-normal">{product.category}</span>
              </div>
              <h1 className="h2 mt-3 details-title">{product.name}</h1>
              <p className="text-body-secondary details-text">
                {product.description === '' ? 'No description yet.' : product.description}
              </p>
              <div className="d-flex gap-2 mt-4 details-actions">
                <Link to={`/products/${product.id}/edit`} className="btn btn-light rounded-pill px-4">
                  Edit product
                </Link>
                <button type="button" className="btn btn-outline-danger rounded-pill px-4" onClick={() => setConfirming(true)}>
                  Delete
                </button>
              </div>
            </GlassPanel>
            </div>

            <div className="col-lg-5">
            <GlassPanel title="Details">
              <dl className="mb-0 facts">
                <div className="d-flex align-items-center justify-content-between py-3 border-bottom border-secondary-subtle fact">
                  <dt>Price</dt>
                  <dd>{formatPrice(product.price)}</dd>
                </div>
                <div className="d-flex align-items-center justify-content-between py-3 border-bottom border-secondary-subtle fact">
                  <dt>Stock</dt>
                  <dd>
                    <StockBadge stock={product.stock} />
                  </dd>
                </div>
                <div className="d-flex align-items-center justify-content-between py-3 border-bottom border-secondary-subtle fact">
                  <dt>Stock value</dt>
                  <dd>{formatPrice(product.price * product.stock)}</dd>
                </div>
                <div className="d-flex align-items-center justify-content-between py-3 border-bottom border-secondary-subtle fact">
                  <dt>Product ID</dt>
                  <dd>#{product.id}</dd>
                </div>
              </dl>
            </GlassPanel>
            </div>
          </div>

          <ConfirmDialog
            open={confirming}
            title="Delete this product?"
            message={`"${product.name}" will be removed from the catalog.`}
            confirmLabel="Delete"
            onConfirm={handleDelete}
            onCancel={() => setConfirming(false)}
          />
        </>
      )}
    </StatusGate>
  );
}
