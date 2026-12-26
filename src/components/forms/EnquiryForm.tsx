import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { company } from '../../data/company';
import {
  forms, handoffLinks, isEndpointConfigured, submitEnquiry, validate,
  type FieldConfig, type FormErrors, type FormKind, type FormValues,
} from '../../lib/enquiry';
import { Button, ButtonAnchor } from '../common/Button';
import { Field } from './Field';

interface Props { kind: FormKind; submitLabel: string; initialValues?: FormValues }

type Status = 'editing' | 'sending' | 'sent' | 'handoff' | 'failed';

/**
 * One form for every enquiry on the site.
 * With an endpoint configured it posts the enquiry and confirms only after the server accepts it.
 * Without one, or if posting fails, it offers the completed message through WhatsApp or email.
 */
export const EnquiryForm = ({ kind, submitLabel, initialValues = {} }: Props) => {
  const fields: FieldConfig[] = forms[kind];
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [values, setValues] = useState<FormValues>(initialValues);
  const [file, setFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('editing');

  useEffect(() => {
    if (status === 'sent' || status === 'handoff' || status === 'failed') statusRef.current?.focus();
  }, [status]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const found = validate(fields, values, file);
    setErrors(found);
    const firstInvalid = fields.find((f) => found[f.name]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }
    if (!isEndpointConfigured) {
      setStatus('handoff');
      return;
    }
    setStatus('sending');
    try {
      await submitEnquiry(kind, fields, values, file);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  const edit = (field: FieldConfig, value: string) => {
    setValues((v) => ({ ...v, [field.name]: value }));
    setErrors((prev) => ({ ...prev, [field.name]: undefined }));
  };

  if (status === 'sent') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-l-4 border-lime py-2 pl-5 outline-none">
        <p className="text-xl font-semibold">Enquiry sent</p>
        <p className="mt-2">We have received your message. For anything urgent, call {company.phones[0].display}.</p>
        <Button variant="outline" className="mt-5" onClick={() => { setValues(initialValues); setFile(null); setStatus('editing'); }}>
          Send another enquiry
        </Button>
      </div>
    );
  }

  const links = handoffLinks(kind, fields, values);
  const handoffActions = (
    <div className="mt-4 flex flex-wrap gap-3">
      <ButtonAnchor href={links.whatsapp} target="_blank" rel="noopener noreferrer">Send on WhatsApp</ButtonAnchor>
      <ButtonAnchor variant="outline" href={links.email}>Send by email</ButtonAnchor>
    </div>
  );

  if (status === 'handoff') {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border-l-4 border-lime py-2 pl-5 outline-none">
        <p className="text-xl font-semibold">Your message is ready, not sent yet</p>
        <p className="mt-2">
          Choose how to send it. Your details are already filled in, so you only need to press send.
          {file && ` Attach ${file.name} before you do.`}
        </p>
        {handoffActions}
        <button type="button" className="text-link mt-4 py-1.5 font-semibold" onClick={() => setStatus('editing')}>Edit message</button>
      </div>
    );
  }

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} className="grid gap-x-4 gap-y-4 sm:grid-cols-2">
      {status === 'failed' && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="border-l-4 border-danger py-1 pl-5 outline-none sm:col-span-2">
          <p className="font-semibold">Your enquiry was not sent</p>
          <p className="mt-1">The server did not accept it. Try again, or send the same message another way.</p>
          {handoffActions}
        </div>
      )}
      {fields.map((f) => (
        <Field
          key={f.name}
          field={f}
          id={`${id}-${f.name}`}
          value={values[f.name] ?? ''}
          error={errors[f.name]}
          onChange={(v) => edit(f, v)}
          onFile={(chosen) => { setFile(chosen); setErrors((prev) => ({ ...prev, [f.name]: undefined })); }}
        />
      ))}
      <div className="pt-1 sm:col-span-2">
        <Button type="submit" disabled={status === 'sending'} className="w-full sm:w-auto">
          {status === 'sending' ? 'Sending…' : submitLabel}
        </Button>
      </div>
    </form>
  );
};
