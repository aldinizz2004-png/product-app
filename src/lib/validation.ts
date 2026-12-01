import { CATEGORIES } from '../types';
import type { FieldErrors, ParseResult, Product, ProductDraft, ProductInput } from '../types';

export const LIMITS = {
  nameMin: 2,
  nameMax: 60,
  priceMax: 1_000_000,
  stockMax: 100_000,
  descriptionMax: 300,
} as const;

export const FIELD_ORDER = ['name', 'category', 'price', 'stock', 'description'] as const;

export const emptyDraft = (): ProductDraft => ({
  name: '',
  category: CATEGORIES[0],
  price: '',
  stock: '',
  description: '',
});

export const toDraft = (product: Product): ProductDraft => ({
  name: product.name,
  category: product.category,
  price: String(product.price),
  stock: String(product.stock),
  description: product.description,
});

export const validateDraft = (draft: ProductDraft): ParseResult<ProductInput> => {
  const errors: FieldErrors = {};
  const name = draft.name.trim();
  const description = draft.description.trim();
  const price = Number(draft.price);
  const stock = Number(draft.stock);

  if (name.length < LIMITS.nameMin) errors.name = `Name must be at least ${LIMITS.nameMin} characters.`;
  else if (name.length > LIMITS.nameMax) errors.name = `Name must be ${LIMITS.nameMax} characters or fewer.`;

  if (draft.price.trim() === '') errors.price = 'Price is required.';
  else if (!Number.isFinite(price) || price <= 0) errors.price = 'Enter a price greater than 0.';
  else if (price > LIMITS.priceMax) errors.price = 'That price is too high.';

  if (draft.stock.trim() === '') errors.stock = 'Stock is required.';
  else if (!Number.isInteger(stock) || stock < 0) errors.stock = 'Stock must be a whole number, 0 or more.';
  else if (stock > LIMITS.stockMax) errors.stock = 'That stock level is too high.';

  if (description.length > LIMITS.descriptionMax) {
    errors.description = `Description must be ${LIMITS.descriptionMax} characters or fewer.`;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    value: { name, category: draft.category, price: Math.round(price * 100) / 100, stock, description },
  };
};
