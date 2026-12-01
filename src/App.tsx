import { useCallback, useRef, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useProducts } from './hooks/useProducts';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { ProductFormPage } from './pages/ProductFormPage';
import { ProductsPage } from './pages/ProductsPage';
import type { Notice, Product, ProductInput } from './types';

export default function App() {
  const { products, status, error, addProduct, updateProduct, deleteProduct, retry, resetData } = useProducts();
  const [notice, setNotice] = useState<Notice | null>(null);
  const noticeCount = useRef(0);

  const notify = useCallback((text: string) => {
    noticeCount.current += 1;
    setNotice({ id: noticeCount.current, text });
  }, []);

  const dismissNotice = useCallback(() => setNotice(null), []);

  const handleAdd = useCallback(
    (input: ProductInput) => {
      addProduct(input);
      notify(`"${input.name}" was added.`);
    },
    [addProduct, notify],
  );

  const handleUpdate = useCallback(
    (id: number, input: ProductInput) => {
      updateProduct(id, input);
      notify(`"${input.name}" was updated.`);
    },
    [updateProduct, notify],
  );

  const handleDelete = useCallback(
    (product: Product) => {
      deleteProduct(product.id);
      notify(`"${product.name}" was deleted.`);
    },
    [deleteProduct, notify],
  );

  const handleReset = useCallback(() => {
    resetData();
    notify('Demo data restored.');
  }, [resetData, notify]);

  const data = { products, status, error, onRetry: retry };

  return (
    <Routes>
      <Route element={<Layout notice={notice} onDismissNotice={dismissNotice} />}>
        <Route index element={<Navigate to="/products" replace />} />
        <Route path="products">
          <Route index element={<ProductsPage {...data} onDelete={handleDelete} onReset={handleReset} />} />
          <Route path="new" element={<ProductFormPage {...data} mode="add" onAdd={handleAdd} onUpdate={handleUpdate} />} />
          <Route path=":id" element={<ProductDetailsPage {...data} onDelete={handleDelete} />} />
          <Route
            path=":id/edit"
            element={<ProductFormPage {...data} mode="edit" onAdd={handleAdd} onUpdate={handleUpdate} />}
          />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
