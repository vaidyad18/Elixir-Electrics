import { ViewTransition } from 'react';
import type { Product } from '../../types';
import { ProductCard } from './ProductCard';

/** Column spans out of 12. Rows change rhythm instead of repeating one cell size. */
const spans: Record<number, number[]> = {
  1: [7],
  2: [7, 5],
  4: [7, 5, 5, 7],
  5: [7, 5, 4, 4, 4],
  7: [7, 5, 4, 4, 4, 5, 7],
  8: [7, 5, 4, 4, 4, 4, 4, 4],
};
const spanClass: Record<number, string> = { 4: 'lg:col-span-4', 5: 'lg:col-span-5', 7: 'lg:col-span-7' };

/**
 * Cells sit edge to edge so that one rail runs behind each row.
 * Each cell is a ViewTransition: when the filter changes, remaining products travel to their new place.
 */
export const ProductGrid = ({ products, eagerCount = 0, headingLevel }: { products: Product[]; eagerCount?: number; headingLevel?: 'h2' | 'h3' }) => (
  <ul className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-12">
    {products.map((p, i) => (
      <ViewTransition key={p.slug} default="cell-move" enter="cell-in" exit="cell-out">
        <li className={`flex border-r border-b border-line ${spanClass[spans[products.length]?.[i] ?? 4]}`}>
          <ProductCard product={p} eager={i < eagerCount} headingLevel={headingLevel} />
        </li>
      </ViewTransition>
    ))}
  </ul>
);
