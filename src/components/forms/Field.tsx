import type { FieldConfig } from '../../lib/enquiry';

interface Props {
  field: FieldConfig;
  id: string;
  value: string;
  error?: string;
  /** The value has been checked and is acceptable. */
  valid?: boolean;
  onBlur?: () => void;
  onChange: (value: string) => void;
  onFile: (file: File | null) => void;
}

export const Field = ({ field, id, value, error, valid, onBlur, onChange, onFile }: Props) => {
  const describedBy = [error && `${id}-error`, field.hint && `${id}-hint`].filter(Boolean).join(' ') || undefined;
  const shared = {
    id,
    name: field.name,
    className: 'field',
    onBlur,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    'aria-required': field.required || undefined,
  };
  const type = field.type ?? 'text';

  return (
    <div className={field.half ? 'sm:col-span-1' : 'sm:col-span-2'}>
      <label htmlFor={id} className="mb-1.5 block text-[0.9375rem] font-semibold">
        {field.label}
        {!field.required && <span className="font-normal opacity-75"> (optional)</span>}
        {valid && (
          <svg viewBox="0 0 20 20" aria-hidden="true" className="field-tick ml-1.5 inline size-4 align-[-0.1em]" fill="none" stroke="currentColor" strokeWidth="3">
            <path d="m3 10.5 5 5 9-11" pathLength="1" />
          </svg>
        )}
      </label>
      {type === 'textarea' ? (
        <textarea {...shared} rows={4} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : type === 'select' ? (
        <select {...shared} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="">Select a category</option>
          {field.options?.map((o) => <option key={o}>{o}</option>)}
        </select>
      ) : type === 'file' ? (
        <input {...shared} type="file" accept={field.accept} onChange={(e) => onFile(e.target.files?.[0] ?? null)} />
      ) : (
        <input {...shared} type={type} autoComplete={field.autoComplete} value={value} onChange={(e) => onChange(e.target.value)} />
      )}
      {field.hint && <p id={`${id}-hint`} className="mt-1 text-[0.9375rem] opacity-75">{field.hint}</p>}
      {error && <p id={`${id}-error`} className="form-error mt-1 text-[0.9375rem] font-medium">{error}</p>}
    </div>
  );
};
