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
    <form className="form" onSubmit={handleSubmit} noValidate>
      <Field id="name" label="Name" error={errors.name}>
        <input
          ref={nameRef}
          id="name"
          name="name"
          className="input"
          autoComplete="off"
          value={draft.name}
          aria-invalid={invalid('name')}
          aria-describedby="name-error"
          onChange={(event: ChangeEvent<HTMLInputElement>) => setText('name', event.target.value)}
        />
      </Field>

      <div className="form-grid">
        <Field id="category" label="Category">
          <select
            id="category"
            name="category"
            className="input"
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

        <Field id="price" label="Price (USD)" error={errors.price}>
          <input
            id="price"
            name="price"
            className="input"
            inputMode="decimal"
            autoComplete="off"
            value={draft.price}
            aria-invalid={invalid('price')}
            aria-describedby="price-error"
            onChange={(event: ChangeEvent<HTMLInputElement>) => setText('price', event.target.value)}
          />
        </Field>

        <Field id="stock" label="Stock" error={errors.stock}>
          <input
            id="stock"
            name="stock"
            className="input"
            inputMode="numeric"
            autoComplete="off"
            value={draft.stock}
            aria-invalid={invalid('stock')}
            aria-describedby="stock-error"
            onChange={(event: ChangeEvent<HTMLInputElement>) => setText('stock', event.target.value)}
          />
        </Field>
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
          className="input"
          rows={5}
          value={draft.description}
          aria-invalid={invalid('description')}
          aria-describedby="description-error"
          onChange={(event: ChangeEvent<HTMLTextAreaElement>) => setText('description', event.target.value)}
        />
      </Field>

      <div className="form-actions">
        <button type="button" className="btn btn-soft" onClick={onCancel}>
          Cancel
        </button>
        <button type="button" className="btn btn-soft" onClick={handleReset}>
          Reset
        </button>
        <button type="submit" className="btn btn-primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
