import { ArrowUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

/** Appears after the first screenful. An observer on a marker does the work, not a scroll listener. */
export const BackToTop = () => {
  const marker = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!marker.current || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(([e]) => setShown(!!e && !e.isIntersecting));
    io.observe(marker.current);
    return () => io.disconnect();
  }, []);

  return (
    <>
      <div ref={marker} aria-hidden="true" className="pointer-events-none absolute top-0 h-[110vh] w-px" />
      <a href="#top" aria-label="Back to top of page" data-shown={shown || undefined} className="to-top no-print group">
        <svg viewBox="0 0 52 52" aria-hidden="true" className="absolute inset-0 size-full -rotate-90" fill="none" strokeWidth="3">
          <circle className="to-top-ring" cx="26" cy="26" r="24" pathLength="1" stroke="var(--color-lime)" />
        </svg>
        <ArrowUp aria-hidden="true" className="size-5 transition-transform duration-300 group-hover:-translate-y-1" />
      </a>
    </>
  );
};
