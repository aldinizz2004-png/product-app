import { STOCK_LABELS, stockLevel } from '../lib/format';

interface StockBadgeProps {
  stock: number;
}

export function StockBadge({ stock }: StockBadgeProps) {
  const level = stockLevel(stock);
  const text = level === 'out' ? STOCK_LABELS.out : `${STOCK_LABELS[level]}: ${stock}`;
  return <span className={`badge badge-${level}`}>{text}</span>;
}
