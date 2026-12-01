const priceFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const numberFormatter = new Intl.NumberFormat('en-US');

export const formatPrice = (value: number): string => priceFormatter.format(value);
export const formatNumber = (value: number): string => numberFormatter.format(value);

export type StockLevel = 'out' | 'low' | 'in';

export const LOW_STOCK_LIMIT = 5;

export const stockLevel = (stock: number): StockLevel =>
  stock === 0 ? 'out' : stock <= LOW_STOCK_LIMIT ? 'low' : 'in';

export const STOCK_LABELS: Record<StockLevel, string> = {
  out: 'Out of stock',
  low: 'Low stock',
  in: 'In stock',
};
