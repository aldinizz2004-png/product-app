import { useCallback, useEffect, useState } from 'react';
import { isProductList } from '../lib/guards';
import { nextId } from '../lib/products';
import type { LoadStatus, Product, ProductInput } from '../types';

const STORAGE_KEY = 'product-app.products';
const SEED_URL = '/products.json';

const readStored = (): Product[] | null => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return null;
    const parsed: unknown = JSON.parse(raw);
    return isProductList(parsed) ? parsed : null;
  } catch {
    return null;
  }
};

const writeStored = (products: readonly Product[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch {
    return;
  }
};

const clearStored = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
};

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<LoadStatus>('loading');
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const stored = readStored();

    if (stored !== null) {
      setProducts(stored);
      setStatus('ready');
    } else {
      setStatus('loading');
      fetch(SEED_URL, { signal: controller.signal })
        .then(async (response) => {
          if (!response.ok) throw new Error(`The server answered with status ${response.status}.`);
          const data: unknown = await response.json();
          if (!isProductList(data)) throw new Error('The product data is not in the expected format.');
          setProducts(data);
          setStatus('ready');
        })
        .catch((cause: unknown) => {
          if (cause instanceof DOMException && cause.name === 'AbortError') return;
          setError(cause instanceof Error ? cause.message : 'Could not load the products.');
          setStatus('error');
        });
    }

    return () => controller.abort();
  }, [attempt]);

  useEffect(() => {
    if (status === 'ready') writeStored(products);
  }, [products, status]);

  const addProduct = useCallback((input: ProductInput) => {
    setProducts((previous) => [...previous, { ...input, id: nextId(previous) }]);
  }, []);

  const updateProduct = useCallback((id: number, input: ProductInput) => {
    setProducts((previous) => previous.map((product) => (product.id === id ? { ...input, id } : product)));
  }, []);

  const deleteProduct = useCallback((id: number) => {
    setProducts((previous) => previous.filter((product) => product.id !== id));
  }, []);

  const retry = useCallback(() => {
    setStatus('loading');
    setAttempt((count) => count + 1);
  }, []);

  const resetData = useCallback(() => {
    clearStored();
    setStatus('loading');
    setAttempt((count) => count + 1);
  }, []);

  return { products, status, error, addProduct, updateProduct, deleteProduct, retry, resetData };
}
