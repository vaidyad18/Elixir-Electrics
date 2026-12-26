import { getCategory } from '../data/categories';
import type { Product } from '../types';

const normalise = (s: string) => s.toLowerCase().replace(/v-safe/g, 'vsafe').replace(/[^a-z0-9]+/g, ' ').trim();

/** Matches products containing every word of the query in their name, description or categories. */
export function filterProducts(list: Product[], { query = '', category }: { query?: string; category?: string }) {
  const words = normalise(query).split(' ').filter(Boolean);
  return list.filter((p) => {
    if (category && !p.categories.includes(category)) return false;
    const text = normalise([p.name, p.description, 'vsafe', ...p.categories.map((c) => getCategory(c)?.name)].join(' '));
    return words.every((w) => text.includes(w));
  });
}
