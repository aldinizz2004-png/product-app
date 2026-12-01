export const CATEGORIES = ['Electronics', 'Accessories', 'Office', 'Home'] as const;
export type Category = (typeof CATEGORIES)[number];

export const SORT_KEYS = ['name', 'price-asc', 'price-desc', 'stock'] as const;
export type SortKey = (typeof SORT_KEYS)[number];

export type CategoryFilterValue = Category | 'All';

export interface Product {
  readonly id: number;
  name: string;
  category: Category;
  price: number;
  stock: number;
  description: string;
}

export type ProductInput = Omit<Product, 'id'>;

export interface ProductDraft {
  name: string;
  category: Category;
  price: string;
  stock: string;
  description: string;
}

export type FieldName = keyof ProductDraft;
export type FieldErrors = Partial<Record<FieldName, string>>;

export type ParseResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly errors: FieldErrors };

export type LoadStatus = 'loading' | 'ready' | 'error';

export interface DataProps {
  products: readonly Product[];
  status: LoadStatus;
  error: string;
  onRetry: () => void;
}

export interface Notice {
  readonly id: number;
  readonly text: string;
}
