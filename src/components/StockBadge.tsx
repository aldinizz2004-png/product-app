import { STOCK_LABELS, stockLevel } from '../lib/format';
import type { StockLevel } from '../lib/format';

interface StockBadgeProps {
  stock: number;
}

const BADGE_CLASS: Record<StockLevel, string> = {
  in: 'bg-success-subtle text-success-emphasis',
  low: 'bg-warning-subtle text-warning-emphasis',
  out: 'bg-danger-subtle text-danger-emphasis',
};

export function StockBadge({ stock }: StockBadgeProps) {
  const level = stockLevel(stock);
  const text = level === 'out' ? STOCK_LABELS.out : `${STOCK_LABELS[level]}: ${stock}`;
  return <span className={`badge rounded-pill fw-medium ${BADGE_CLASS[level]}`}>{text}</span>;
}
