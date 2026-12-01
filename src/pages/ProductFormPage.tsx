import { Link, useNavigate, useParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { GlassPanel } from '../components/GlassPanel';
import { ProductForm } from '../components/ProductForm';
import { StatusGate } from '../components/StatusGate';
import { findProduct } from '../lib/products';
import { emptyDraft, toDraft } from '../lib/validation';
import type { DataProps, ProductInput } from '../types';

interface ProductFormPageProps extends DataProps {
  mode: 'add' | 'edit';
  onAdd: (input: ProductInput) => void;
  onUpdate: (id: number, input: ProductInput) => void;
}

export function ProductFormPage({ mode, products, status, error, onRetry, onAdd, onUpdate }: ProductFormPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = mode === 'edit' ? findProduct(products, id) : undefined;
  const editing = mode === 'edit';

  const backPath = product === undefined ? '/products' : `/products/${product.id}`;

  const handleSubmit = (input: ProductInput) => {
    if (product !== undefined) {
      onUpdate(product.id, input);
      navigate(`/products/${product.id}`);
      return;
    }
    onAdd(input);
    navigate('/products');
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title">{editing ? 'Edit product' : 'Add product'}</h1>
          <p className="page-sub">
            {editing ? 'Update the details and save your changes.' : 'Fill in the details of the new product.'}
          </p>
        </div>
      </div>

      <StatusGate status={status} error={error} onRetry={onRetry}>
        {editing && product === undefined ? (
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
          <GlassPanel className="form-panel">
            <ProductForm
              key={product?.id ?? 'new'}
              initial={product === undefined ? emptyDraft() : toDraft(product)}
              submitLabel={editing ? 'Save changes' : 'Add product'}
              onSubmit={handleSubmit}
              onCancel={() => navigate(backPath)}
            />
          </GlassPanel>
        )}
      </StatusGate>
    </>
  );
}
