import { useState, type CSSProperties } from 'react';
import { Link } from 'react-router';
import { categories } from '../../data/categories';
import { productImages } from '../../data/images';
import { products } from '../../data/products';
import { paths } from '../../routes/paths';
import type { ProductImage } from '../../types';
import { DeviceImage } from '../products/DeviceImage';

interface Entry { label: string; to: string; image: ProductImage }

const productLinks: Entry[] = products.map((p) => ({ label: p.name, to: paths.product(p.slug), image: p.images[0] }));
const categoryLinks: Entry[] = categories.map((c) => ({ label: c.name, to: paths.category(c.slug), image: c.image }));

const Column = ({ title, to, links, order, onPreview }: { title: string; to: string; links: Entry[]; order: number; onPreview: (image: ProductImage) => void }) => (
  <div className="menu-item" style={{ '--i': order } as CSSProperties}>
    <Link to={to} className="text-link text-lg font-semibold">{title}</Link>
    <ul className="mt-3 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
      {links.map((l) => (
        <li key={l.to} onPointerEnter={() => onPreview(l.image)} onFocus={() => onPreview(l.image)}>
          <Link to={l.to} className="block py-1.5 text-base leading-snug underline-offset-4 transition-transform duration-300 hover:translate-x-1.5 hover:text-green">{l.label}</Link>
        </li>
      ))}
    </ul>
  </div>
);

/** `preview` adds a stage that shows the device under the pointer. */
export const ProductsMenu = ({ preview }: { preview?: boolean }) => {
  const [image, setImage] = useState<ProductImage>(products[0]!.images[0]);
  return (
    <div className={`grid gap-8 lg:gap-14 ${preview ? 'lg:grid-cols-[1fr_1fr_17rem]' : ''}`}>
      <Column title="All products" to={paths.products} links={productLinks} order={0} onPreview={setImage} />
      <Column title="All categories" to={paths.categories} links={categoryLinks} order={1} onPreview={setImage} />
      {preview && (
        <div aria-hidden="true" className="menu-item modules relative flex h-60 items-center justify-center overflow-hidden bg-panel" style={{ '--i': 2, '--module': '3rem' } as CSSProperties}>
          {productImages[image.key].mount === 'rail' && <div className="rail" />}
          <DeviceImage key={image.key} image={image} decorative className="h-44 w-auto animate-[clip-on_340ms_var(--ease-snap)]" />
        </div>
      )}
    </div>
  );
};
