import { Link } from 'react-router-dom';
import { formatPrice } from '../lib/format';
import type { Product } from '../types';
import { StockBadge } from './StockBadge';

interface ProductCardProps {
  product: Product;
  onDelete: (product: Product) => void;
}

export function ProductCard({ product, onDelete }: ProductCardProps) {
  return (
    <article className="card glass h-100" data-category={product.category}>
      <div className="card-body d-flex flex-column gap-2">
        <div className="d-flex align-items-center justify-content-between">
          <span className="tile" aria-hidden="true">
            {product.name.charAt(0).toUpperCase()}
          </span>
          <span className="badge rounded-pill text-bg-secondary fw-normal">{product.category}</span>
        </div>
        <h3 className="card-title h6 mb-0 card-title-link">
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="card-text small text-body-secondary flex-grow-1 card-clamp">{product.description}</p>
        <div className="d-flex align-items-center justify-content-between gap-2">
          <span className="fs-5 price">{formatPrice(product.price)}</span>
          <StockBadge stock={product.stock} />
        </div>
        <div className="d-flex gap-2 pt-1">
          <Link className="btn btn-outline-light btn-sm rounded-pill px-3" to={`/products/${product.id}`}>
            View
          </Link>
          <Link className="btn btn-outline-light btn-sm rounded-pill px-3" to={`/products/${product.id}/edit`}>
            Edit
          </Link>
          <button
            type="button"
            className="btn btn-outline-danger btn-sm rounded-pill px-3 ms-auto"
            aria-label={`Delete ${product.name}`}
            onClick={() => onDelete(product)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
