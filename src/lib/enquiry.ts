import { company } from '../data/company';
import { enquiryEndpoint } from './site';

export type FieldName =
  | 'full_name' | 'phone_no' | 'email' | 'message' | 'subject' | 'product'
  | 'city' | 'state' | 'year_in_trade' | 'category' | 'brochure_img';

export interface FieldConfig {
  name: FieldName;
  label: string;
  type?: 'text' | 'tel' | 'email' | 'textarea' | 'select' | 'file';
  required?: boolean;
  autoComplete?: string;
  options?: readonly string[];
  accept?: string;
  hint?: string;
  half?: boolean;
}

export type FormValues = Partial<Record<FieldName, string>>;
export type FormErrors = Partial<Record<FieldName, string>>;

const name: FieldConfig = { name: 'full_name', label: 'Full name', required: true, autoComplete: 'name' };
const phone: FieldConfig = { name: 'phone_no', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', half: true };
const email: FieldConfig = { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true };
const message: FieldConfig = { name: 'message', label: 'Message', type: 'textarea', required: true };

const maxFileBytes = 10 * 1024 * 1024;

export const forms = {
  quick: [name, phone, email, { ...message, label: 'Tell us about your project or idea' }],
  product: [{ name: 'product', label: 'Product', required: true }, name, phone, email, message],
  contact: [name, email, phone, { name: 'subject', label: 'Subject', required: true }, message],
  distributor: [
    name,
    email,
    phone,
    { name: 'city', label: 'City', required: true, autoComplete: 'address-level2', half: true },
    { name: 'state', label: 'State', required: true, autoComplete: 'address-level1', half: true },
    { name: 'year_in_trade', label: 'Years in trade', required: true, half: true },
    {
      name: 'category',
      label: 'Category',
      type: 'select',
      half: true,
      options: ['Electronics', 'Brass / Other Metal Parts', 'Powder', 'Packaging', 'Other'],
    },
    {
      name: 'brochure_img',
      label: 'Brochure',
      type: 'file',
      required: true,
      accept: 'image/*,.pdf',
      hint: 'Image or PDF, up to 10 MB',
    },
    message,
  ],
} satisfies Record<string, FieldConfig[]>;

export type FormKind = keyof typeof forms;

export function validate(fields: FieldConfig[], values: FormValues, file?: File | null): FormErrors {
  const errors: FormErrors = {};
  for (const f of fields) {
    const value = (values[f.name] ?? '').trim();
    if (f.type === 'file') {
      if (f.required && !file) errors[f.name] = 'Choose a file to attach.';
      else if (file && file.size > maxFileBytes) errors[f.name] = 'Choose a file smaller than 10 MB.';
      else if (file && !/^image\/|^application\/pdf$/.test(file.type)) errors[f.name] = 'Choose an image or a PDF.';
    } else if (f.required && !value) {
      errors[f.name] = f.type === 'textarea' ? 'Enter a message.' : `Enter your ${f.label.toLowerCase()}.`;
    } else if (value && f.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      errors[f.name] = 'Enter an email address like name@company.com.';
    } else if (value && f.type === 'tel' && !/^\+?\d{10,15}$/.test(value.replace(/[\s().-]/g, ''))) {
      errors[f.name] = 'Enter a phone number with at least 10 digits.';
    }
  }
  if (errors.phone_no?.startsWith('Enter your')) errors.phone_no = 'Enter your phone number.';
  if (errors.email?.startsWith('Enter your')) errors.email = 'Enter your email address.';
  if (errors.product) errors.product = 'Enter a product name.';
  if (errors.subject) errors.subject = 'Enter a subject.';
  return errors;
}

const titles: Record<FormKind, string> = {
  quick: 'Website enquiry',
  product: 'Product enquiry',
  contact: 'Website message',
  distributor: 'Distributorship application',
};

export function subjectLine(kind: FormKind, values: FormValues) {
  const detail = values.product || values.subject;
  return detail ? `${titles[kind]}: ${detail}` : titles[kind];
}

/** Links that carry the completed message to WhatsApp or the visitor's email app. */
export function handoffLinks(kind: FormKind, fields: FieldConfig[], values: FormValues) {
  const subject = subjectLine(kind, values);
  const body = fields
    .filter((f) => f.type !== 'file' && values[f.name]?.trim())
    .map((f) => `${f.name === 'message' ? 'Message' : f.label}: ${values[f.name]?.trim()}`)
    .join('\n');
  return {
    whatsapp: `${company.whatsapp}?text=${encodeURIComponent(`${subject}\n\n${body}`)}`,
    email: `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`,
  };
}

export const isEndpointConfigured = Boolean(enquiryEndpoint);

/** Posts the form. Resolves only when the server confirms receipt with a 2xx response. */
export async function submitEnquiry(
  kind: FormKind,
  fields: FieldConfig[],
  values: FormValues,
  file?: File | null,
  endpoint = enquiryEndpoint,
) {
  const data = new FormData();
  data.append('form', kind);
  data.append('subject_line', subjectLine(kind, values));
  data.append('page', window.location.href);
  for (const f of fields) {
    if (f.type === 'file') {
      if (file) data.append(f.name, file);
    } else {
      data.append(f.name, (values[f.name] ?? '').trim());
    }
  }
  const response = await fetch(endpoint, {
    method: 'POST',
    body: data,
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(file ? 60_000 : 20_000),
  });
  if (!response.ok) throw new Error(`Enquiry endpoint returned ${response.status}`);
}
