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
            <Link to="/products" className="btn btn-primary">
              Back to products
            </Link>
          }
        />
      ) : (
        <>
          <Link to="/products" className="back-link">
            Back to products
          </Link>
          <div className="details" data-category={product.category}>
            <GlassPanel className="details-main">
              <span className="tile tile-lg" aria-hidden="true">
                {product.name.charAt(0).toUpperCase()}
              </span>
              <span className="chip">{product.category}</span>
              <h1 className="details-title">{product.name}</h1>
              <p className="details-text">
                {product.description === '' ? 'No description yet.' : product.description}
              </p>
              <div className="details-actions">
                <Link to={`/products/${product.id}/edit`} className="btn btn-primary">
                  Edit product
                </Link>
                <button type="button" className="btn btn-danger" onClick={() => setConfirming(true)}>
                  Delete
                </button>
              </div>
            </GlassPanel>

            <GlassPanel title="Details">
              <dl className="facts">
                <div className="fact">
                  <dt>Price</dt>
                  <dd>{formatPrice(product.price)}</dd>
                </div>
                <div className="fact">
                  <dt>Stock</dt>
                  <dd>
                    <StockBadge stock={product.stock} />
                  </dd>
                </div>
                <div className="fact">
                  <dt>Stock value</dt>
                  <dd>{formatPrice(product.price * product.stock)}</dd>
                </div>
                <div className="fact">
                  <dt>Product ID</dt>
                  <dd>#{product.id}</dd>
                </div>
              </dl>
            </GlassPanel>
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
