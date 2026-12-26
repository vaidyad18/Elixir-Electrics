import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { forms, handoffLinks, validate } from '../src/lib/enquiry';

const fill = async () => {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Full name'), 'Test Buyer');
  await user.type(screen.getByLabelText('Phone'), '+91 98765 43210');
  await user.type(screen.getByLabelText('Email'), 'buyer@example.com');
  await user.type(screen.getByLabelText('Message'), 'Quote for 500 units');
  return user;
};

const renderForm = async (endpoint: string) => {
  vi.resetModules();
  vi.stubEnv('VITE_ENQUIRY_ENDPOINT', endpoint);
  const { EnquiryForm } = await import('../src/components/forms/EnquiryForm');
  render(<EnquiryForm kind="product" submitLabel="Submit" initialValues={{ product: 'Isolator Four Pole' }} />);
};

afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });

describe('validation', () => {
  it('requires every original required field', () => {
    expect(Object.keys(validate(forms.contact, {}))).toEqual(['full_name', 'email', 'phone_no', 'subject', 'message']);
    expect(Object.keys(validate(forms.distributor, {}))).toEqual(
      ['full_name', 'email', 'phone_no', 'city', 'state', 'year_in_trade', 'brochure_img', 'message'],
    );
  });
  it('checks email, phone and file', () => {
    const base = { full_name: 'A', message: 'B' };
    expect(validate(forms.quick, { ...base, email: 'a@b', phone_no: '12345' })).toHaveProperty('email');
    expect(validate(forms.quick, { ...base, email: 'a@b', phone_no: '12345' })).toHaveProperty('phone_no');
    expect(validate(forms.quick, { ...base, email: 'a@b.in', phone_no: '+91-8287052548' })).toEqual({});
    const exe = new File(['x'], 'x.exe', { type: 'application/x-msdownload' });
    expect(validate(forms.distributor, {}, exe).brochure_img).toMatch(/image or a PDF/);
  });
});

it('encodes the message for WhatsApp and email', () => {
  const links = handoffLinks('product', forms.product, { product: 'RCCB & MCB', full_name: 'Asha', message: 'Line 1\nLine 2' });
  expect(new URL(links.whatsapp).searchParams.get('text')).toBe('Product enquiry: RCCB & MCB\n\nProduct: RCCB & MCB\nFull name: Asha\nMessage: Line 1\nLine 2');
  expect(links.email).toContain('mailto:cm@elixirelectric.com?subject=Product%20enquiry%3A%20RCCB%20%26%20MCB');
});

describe('EnquiryForm without an endpoint', () => {
  beforeEach(() => renderForm(''));
  it('shows errors, focuses the first and does not proceed', async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByText('Enter your full name.')).toBeTruthy();
    expect(document.activeElement).toBe(screen.getByLabelText('Full name'));
  });
  it('says the message is not sent, and offers WhatsApp and email', async () => {
    const user = await fill();
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(screen.getByRole('status').textContent).toContain('not sent yet');
    expect(screen.getByRole('link', { name: 'Send on WhatsApp' }).getAttribute('href')).toContain('Isolator%20Four%20Pole');
    await user.click(screen.getByRole('button', { name: 'Edit message' }));
    expect((screen.getByLabelText('Full name') as HTMLInputElement).value).toBe('Test Buyer');
  });
});

describe('EnquiryForm with an endpoint', () => {
  beforeEach(() => renderForm('https://forms.example/enquiry'));
  it('posts the enquiry and confirms on a 2xx response', async () => {
    const post = vi.fn<(url: string, init: RequestInit) => Promise<Response>>(async () => new Response('{}', { status: 200 }));
    vi.stubGlobal('fetch', post);
    const user = await fill();
    await user.click(screen.getByRole('button', { name: 'Submit' }));
    expect(await screen.findByText('Enquiry sent')).toBeTruthy();
    const [url, init] = post.mock.calls[0]!;
    expect(url).toBe('https://forms.example/enquiry');
    expect((init.body as FormData).get('product')).toBe('Isolator Four Pole');
  });
  it.each([['server error', async () => new Response('', { status: 500 })], ['network failure', async () => { throw new TypeError('offline'); }]])(
    'reports a %s and keeps what was typed',
    async (_name, implementation) => {
      vi.stubGlobal('fetch', vi.fn(implementation));
      const user = await fill();
      await user.click(screen.getByRole('button', { name: 'Submit' }));
      expect((await screen.findByRole('alert')).textContent).toContain('was not sent');
      expect(screen.queryByText('Enquiry sent')).toBeNull();
      expect((screen.getByLabelText('Message') as HTMLTextAreaElement).value).toBe('Quote for 500 units');
    },
  );
});
