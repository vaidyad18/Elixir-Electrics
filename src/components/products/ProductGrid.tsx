import { Link } from 'react-router';
import { productImages } from '../../data/images';
import { useEnquiry } from '../../hooks/useEnquiry';
import { paths } from '../../routes/paths';
import type { Product } from '../../types';
import { DeviceImage } from './DeviceImage';

const ProductCell = ({ product, eager }: { product: Product; eager?: boolean }) => {
  const { openEnquiry } = useEnquiry();
  const image = product.images[0];
  return (
    <li className="group flex flex-col">
      <div className="relative flex h-60 items-center justify-center bg-panel">
        {productImages[image.key].mount === 'rail' && <div className="rail" />}
        <DeviceImage
          image={image}
          eager={eager}
          decorative
          className="h-44 w-auto transition-transform duration-200 group-hover:-translate-y-1.5"
        />
      </div>
      <div className="flex grow flex-col pt-5 pr-6 pb-10">
        <h3 className="text-xl leading-snug">
          <Link to={paths.product(product.slug)} className="underline-offset-4 hover:underline">{product.name}</Link>
        </h3>
        {product.description !== product.name && (
          <p className="mt-2 text-base leading-normal text-steel">{product.description}</p>
        )}
        <div className="mt-auto flex gap-6 pt-4 text-base font-semibold">
          <Link to={paths.product(product.slug)} aria-label={`View product: ${product.name}`} className="text-link py-1.5">View product</Link>
          <button type="button" aria-label={`Enquire about ${product.name}`} onClick={() => openEnquiry(product.name)} className="text-link py-1.5">
            Enquire
          </button>
        </div>
      </div>
    </li>
  );
};

/** Cells sit edge to edge so that one rail runs behind the whole row. */
export const ProductGrid = ({ products, eagerCount = 0 }: { products: Product[]; eagerCount?: number }) => (
  <ul className="grid sm:grid-cols-2 xl:grid-cols-4">
    {products.map((p, i) => <ProductCell key={p.slug} product={p} eager={i < eagerCount} />)}
  </ul>
);
