import type { CSSProperties } from 'react';
import { useReveal } from '../../hooks/useReveal';

/** A figure whose digits roll into place like the register of an energy meter. */
export const MeterNumber = ({ value }: { value: string }) => {
  const ref = useReveal<HTMLSpanElement>();
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={ref} aria-hidden="true" className="meter">
        {[...value].map((c, i) =>
          /\d/.test(c) ? <span key={i} className="meter-digit" style={{ '--d': c, '--i': i } as CSSProperties} /> : <span key={i}>{c === ' ' ? '\u00a0' : c}</span>,
        )}
      </span>
    </>
  );
};
