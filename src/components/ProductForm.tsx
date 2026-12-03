import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { isCategory } from '../lib/guards';
import { FIELD_ORDER, LIMITS, validateDraft } from '../lib/validation';
import { CATEGORIES } from '../types';
import type { Category, FieldErrors, FieldName, ProductDraft, ProductInput } from '../types';
import { Field } from './Field';

interface ProductFormProps {
  initial: ProductDraft;
  submitLabel: string;
  onSubmit: (input: ProductInput) => void;
  onCancel: () => void;
}

type TextField = 'name' | 'price' | 'stock' | 'description';

export function ProductForm({ initial, submitLabel, onSubmit, onCancel }: ProductFormProps) {
  const [draft, setDraft] = useState<ProductDraft>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  const clearError = (field: FieldName) => {
    setErrors((previous) => {
      const next = { ...previous };
      delete next[field];
      return next;
    });
  };

  const setText = (field: TextField, value: string) => {
    setDraft((previous) => ({ ...previous, [field]: value }));
    clearError(field);
  };

  const setCategory = (value: Category) => {
    setDraft((previous) => ({ ...previous, category: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateDraft(draft);
    if (!result.ok) {
      setErrors(result.errors);
      const firstInvalid = FIELD_ORDER.find((field) => result.errors[field] !== undefined);
      const control = firstInvalid ? event.currentTarget.elements.namedItem(firstInvalid) : null;
      if (control instanceof HTMLElement) control.focus();
      return;
    }
    onSubmit(result.value);
  };

  const handleReset = () => {
    setDraft(initial);
    setErrors({});
    nameRef.current?.focus();
  };

  const invalid = (field: FieldName): true | undefined => (errors[field] ? true : undefined);

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Field id="name" label="Name" error={errors.name}>
        <input
          ref={nameRef}
          id="name"
          name="name"
          className={`form-control${errors.name ? ' is-invalid' : ''}`}
          autoComplete="off"
          value={draft.name}
          aria-invalid={invalid('name')}
          aria-describedby="name-error"
          onChange={(event: ChangeEvent<HTMLInputElement>) => setText('name', event.target.value)}
        />
      </Field>

      <div className="row g-3">
        <div className="col-md-4">
          <Field id="category" label="Category">
          <select
            id="category"
            name="category"
            className="form-select"
            value={draft.category}
            onChange={(event: ChangeEvent<HTMLSelectElement>) => {
              if (isCategory(event.target.value)) setCategory(event.target.value);
            }}
          >
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </Field>
        </div>

        <div className="col-md-4">
          <Field id="price" label="Price (USD)" error={errors.price}>
          <input
            id="price"
            name="price"
            className={`form-control${errors.price ? ' is-invalid' : ''}`}
            inputMode="decimal"
            autoComplete="off"
            value={draft.price}
            aria-invalid={invalid('price')}
            aria-describedby="price-error"
            onChange={(event: ChangeEvent<HTMLInputElement>) => setText('price', event.target.value)}
          />
        </Field>
        </div>

        <div className="col-md-4">
          <Field id="stock" label="Stock" error={errors.stock}>
          <input
            id="stock"
            name="stock"
            className={`form-control${errors.stock ? ' is-invalid' : ''}`}
            inputMode="numeric"
            autoComplete="off"
            value={draft.stock}
            aria-invalid={invalid('stock')}
            aria-describedby="stock-error"
            onChange={(event: ChangeEvent<HTMLInputElement>) => setText('stock', event.target.value)}
          />
        </Field>
        </div>
      </div>

      <Field
        id="description"
        label="Description"
        hint={`${draft.description.length} / ${LIMITS.descriptionMax}`}
        error={errors.description}
      >
        <textarea
          id="description"
          name="description"
          className={`form-control${errors.description ? ' is-invalid' : ''}`}
          rows={5}
          value={draft.description}
          aria-invalid={invalid('description')}
          aria-describedby="description-error"
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setText('description', event.target.value)}
        />
      </Field>

      <div className="d-flex flex-wrap justify-content-end gap-2 mt-3">
        <button type="button" className="btn btn-outline-light rounded-pill px-4" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="btn btn-outline-light rounded-pill px-4" onClick={handleReset}>
          Reset
        </button>
        <button type="submit" className="btn btn-light rounded-pill px-4">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
