import { CATEGORIES, SORT_KEYS } from '../types';
import type { Category, Product, SortKey } from '../types';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

export const isCategory = (value: unknown): value is Category =>
  typeof value === 'string' && (CATEGORIES as readonly string[]).includes(value);

export const isSortKey = (value: unknown): value is SortKey =>
  typeof value === 'string' && (SORT_KEYS as readonly string[]).includes(value);

export const isProduct = (value: unknown): value is Product =>
  isRecord(value) &&
  typeof value['id'] === 'number' &&
  Number.isInteger(value['id']) &&
  typeof value['name'] === 'string' &&
  isCategory(value['category']) &&
  typeof value['price'] === 'number' &&
  typeof value['stock'] === 'number' &&
  typeof value['description'] === 'string';

export const isProductList = (value: unknown): value is Product[] =>
  Array.isArray(value) && value.every(isProduct);
