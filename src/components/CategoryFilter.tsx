import { FILTER_OPTIONS } from '../lib/products';
import type { CategoryFilterValue } from '../types';

interface CategoryFilterProps {
  value: CategoryFilterValue;
  onChange: (value: CategoryFilterValue) => void;
}

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
  return (
    <div className="d-flex flex-wrap gap-1" role="group" aria-label="Filter by category">
      {FILTER_OPTIONS.map((option) => (
        <button
          key={option}
          type="button"
          className={
            option === value
              ? 'btn btn-sm btn-light rounded-pill px-3 chip-btn chip-btn-on'
              : 'btn btn-sm btn-link text-body-secondary text-decoration-none rounded-pill px-3 chip-btn'
          }
          aria-pressed={option === value}
          onClick={() => onChange(option)}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
