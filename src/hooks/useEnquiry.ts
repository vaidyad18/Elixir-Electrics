import { createContext, useContext } from 'react';

interface EnquiryContextValue {
  /** Opens the enquiry dialog, with the product filled in when one is given. */
  openEnquiry: (product?: string) => void;
}

export const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error('useEnquiry must be used inside EnquiryProvider');
  return value;
}
