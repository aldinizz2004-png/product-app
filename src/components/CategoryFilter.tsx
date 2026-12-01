import { FILTER_OPTIONS } from '../lib/products';
import type { CategoryFilterValue } from '../types';

interface CategoryFilterProps {
  value: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
}

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div className="chips" role="group" aria-label="Filter by category">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          className={option === value ? 'chip-btn chip-btn-on' : 'chip-btn'}
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
