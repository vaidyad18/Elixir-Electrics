import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Product } from '../../types';
import { ProductCard } from './ProductCard';

const control = 'flex size-13 items-center justify-center border border-ink transition-colors hover:bg-ink hover:text-white disabled:pointer-events-none disabled:border-line disabled:text-line';

/** Products along one continuous rail. Native scrolling with snap points: swipe, trackpad, keyboard or the two buttons. */
export const ProductRail = ({ products, heading }: { products: Product[]; heading: ReactNode }) => {
  const track = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el || !('IntersectionObserver' in window)) return;
    const [first, last] = [el.firstElementChild, el.lastElementChild];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => setEnds((s) => (e.target === first ? { ...s, start: e.isIntersecting } : { ...s, end: e.isIntersecting }))),
      { root: el, threshold: 0.95 },
    );
    if (first) io.observe(first);
    if (last) io.observe(last);
    return () => io.disconnect();
  }, []);

  const move = (direction: 1 | -1) => {
    const step = track.current?.firstElementChild?.getBoundingClientRect().width ?? 0;
    track.current?.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  return (
    <>
      <div className="shell mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        {heading}
        <div className="flex gap-2">
          <button type="button" aria-label="Previous products" disabled={ends.start} onClick={() => move(-1)} className={control}><ArrowLeft aria-hidden="true" /></button>
          <button type="button" aria-label="Next products" disabled={ends.end} onClick={() => move(1)} className={control}><ArrowRight aria-hidden="true" /></button>
        </div>
      </div>
      <ul ref={track} data-scroller aria-label="Products" className="product-rail">
        {products.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
      </ul>
    </>
  );
};
