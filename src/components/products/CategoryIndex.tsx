import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { categories } from '../../data/categories';
import { productsInCategory } from '../../data/products';
import { paths } from '../../routes/paths';
import { DeviceImage } from './DeviceImage';

export const CategoryIndex = ({ headingLevel: Heading = 'h3' }: { headingLevel?: 'h2' | 'h3' }) => (
  <ul className="border-t border-line">
    {categories.map((c) => (
      <li key={c.slug} className="border-b border-line">
        <Link to={paths.category(c.slug)} className="group flex items-center gap-5 py-3 transition-colors hover:bg-panel md:gap-8">
          <span className="flex h-20 w-20 shrink-0 items-center justify-center md:h-24 md:w-28">
            <DeviceImage image={c.image} decorative className="max-h-full w-auto max-w-full" />
          </span>
          <span className="grow">
            <Heading className="text-xl md:text-2xl">{c.name}</Heading>
            <span className="mt-1 block text-base leading-snug text-steel">
              {productsInCategory(c.slug).map((p) => p.name).join(', ')}
            </span>
          </span>
          <ArrowRight aria-hidden="true" className="mr-3 size-6 shrink-0 text-green transition-transform group-hover:translate-x-1" />
        </Link>
      </li>
    ))}
  </ul>
);
