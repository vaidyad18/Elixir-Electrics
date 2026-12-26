import { X } from 'lucide-react';
import { useCallback, useMemo, useRef, useState, type ReactNode } from 'react';
import { EnquiryContext } from '../../hooks/useEnquiry';
import { EnquiryForm } from './EnquiryForm';

export const EnquiryProvider = ({ children }: { children: ReactNode }) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  /** A new key per opening gives each enquiry a fresh form. */
  const [request, setRequest] = useState<{ key: number; product?: string } | null>(null);

  const openEnquiry = useCallback((product?: string) => {
    setRequest((r) => ({ key: (r?.key ?? 0) + 1, product }));
    dialogRef.current?.showModal();
  }, []);
  const value = useMemo(() => ({ openEnquiry }), [openEnquiry]);

  return (
    <EnquiryContext value={value}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="enquiry-title"
        className="enquiry w-full sm:w-[min(40rem,calc(100%-2rem))] overflow-y-auto bg-white p-0 text-ink"
        onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      >
        <div className="p-6 sm:p-9">
          <div className="mb-6 flex items-start justify-between gap-4">
            <h2 id="enquiry-title" className="text-2xl sm:text-3xl">Send enquiry</h2>
            <button type="button" aria-label="Close" onClick={() => dialogRef.current?.close()} className="-mt-1 -mr-2 flex size-11 items-center justify-center hover:bg-panel [&>svg]:transition-transform [&>svg]:duration-300 hover:[&>svg]:rotate-90">
              <X aria-hidden="true" />
            </button>
          </div>
          {request && (
            <EnquiryForm
              key={request.key}
              kind={request.product ? 'product' : 'quick'}
              submitLabel="Submit enquiry"
              initialValues={request.product ? { product: request.product } : undefined}
            />
          )}
        </div>
      </dialog>
    </EnquiryContext>
  );
};
