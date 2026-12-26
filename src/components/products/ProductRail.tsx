import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import type { Product } from '../../types';
import { ProductCard } from './ProductCard';

/**
 * Products along one continuous rail across the window, with a button on each side.
 * Native scrolling with snap points, so swipe, trackpad and keyboard work too. The buttons wrap round at the ends.
 */
export const ProductRail = ({ products }: { products: Product[] }) => {
  const track = useRef<HTMLUListElement>(null);

  const move = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const step = el.firstElementChild?.getBoundingClientRect().width ?? el.clientWidth;
    const end = el.scrollWidth - el.clientWidth;
    const beyond = direction === 1 ? el.scrollLeft >= end - 2 : el.scrollLeft <= 2;
    el.scrollTo({ left: beyond ? (direction === 1 ? 0 : end) : el.scrollLeft + step * direction });
  };

  return (
    <div className="rail-frame">
      <button type="button" aria-label="Previous products" onClick={() => move(-1)} className="rail-button left-0"><ArrowLeft aria-hidden="true" /></button>
      <ul ref={track} data-scroller aria-label="Products" className="product-rail">
        {products.map((p) => <li key={p.slug}><ProductCard product={p} /></li>)}
      </ul>
      <button type="button" aria-label="Next products" onClick={() => move(1)} className="rail-button right-0"><ArrowRight aria-hidden="true" /></button>
    </div>
  );
};
