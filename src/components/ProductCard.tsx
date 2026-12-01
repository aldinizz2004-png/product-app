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
    <article className="card glass" data-category={product.category}>
      <div className="card-top">
        <span className="tile" aria-hidden="true">
          {product.name.charAt(0).toUpperCase()}
        </span>
        <span className="chip">{product.category}</span>
      </div>
      <h3 className="card-title">
        <Link to={`/products/${product.id}`}>{product.name}</Link>
      </h3>
      <p className="card-text">{product.description}</p>
      <div className="card-meta">
        <span className="price">{formatPrice(product.price)}</span>
        <StockBadge stock={product.stock} />
      </div>
      <div className="card-actions">
        <Link className="btn btn-soft btn-sm" to={`/products/${product.id}`}>
          View
        </Link>
        <Link className="btn btn-soft btn-sm" to={`/products/${product.id}/edit`}>
          Edit
        </Link>
        <button
          type="button"
          className="btn btn-danger btn-sm"
          aria-label={`Delete ${product.name}`}
          onClick={() => onDelete(product)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
