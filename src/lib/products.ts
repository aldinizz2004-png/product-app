import type { CategoryFilterValue, Product, SortKey } from '../types';
import { CATEGORIES } from '../types';

export interface ProductQuery {
  search: string;
  category: CategoryFilterValue;
  sort: SortKey;
}

export interface ProductSummary {
  count: number;
  units: number;
  value: number;
}

export const FILTER_OPTIONS: readonly CategoryFilterValue[] = ['All', ...CATEGORIES];

export const SORT_LABELS: Record<SortKey, string> = {
  name: 'Name A to Z',
  'price-asc': 'Price low to high',
  'price-desc': 'Price high to low',
  stock: 'Stock low to high',
};

const comparers: Record<SortKey, (a: Product, b: Product) => number> = {
  name: (a, b) => a.name.localeCompare(b.name),
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  stock: (a, b) => a.stock - b.stock,
};

export const queryProducts = (products: readonly Product[], query: ProductQuery): Product[] => {
  const term = query.search.trim().toLowerCase();
  const matches = products.filter((product) => {
    const inCategory = query.category === 'All' || product.category === query.category;
    const inText =
      term === '' ||
      product.name.toLowerCase().includes(term) ||
      product.description.toLowerCase().includes(term) ||
      product.category.toLowerCase().includes(term);
    return inCategory && inText;
  });
  return matches.sort(comparers[query.sort]);
};

export const summarize = (products: readonly Product[]): ProductSummary =>
  products.reduce<ProductSummary>(
    (total, product) => ({
      count: total.count + 1,
      units: total.units + product.stock,
      value: total.value + product.price * product.stock,
    }),
    { count: 0, units: 0, value: 0 },
  );

export const findProduct = (products: readonly Product[], rawId: string | undefined): Product | undefined => {
  const id = Number(rawId);
  return Number.isInteger(id) ? products.find((product) => product.id === id) : undefined;
};

export const nextId = (products: readonly Product[]): number =>
  products.reduce((max, product) => Math.max(max, product.id), 0) + 1;
