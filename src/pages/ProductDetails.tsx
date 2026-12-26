import { useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button, ButtonAnchor } from '../components/common/Button';
import { RatingPlate } from '../components/common/RatingPlate';
import { SplitHeading } from '../components/motion/SplitHeading';
import { ProductGallery } from '../components/products/ProductGallery';
import { ProductGrid } from '../components/products/ProductGrid';
import { getCategory } from '../data/categories';
import { company } from '../data/company';
import { productImages } from '../data/images';
import { getProduct, relatedProducts } from '../data/products';
import { useEnquiry } from '../hooks/useEnquiry';
import { paths } from '../routes/paths';
import type { Product } from '../types';
import { NotFound } from './NotFound';

const row = 'grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3.5';

/** Split screen: the device stays in view on one side while its information scrolls on the other. */
const ProductView = ({ product }: { product: Product }) => {
  const { openEnquiry } = useEnquiry();
  const [photo, setPhoto] = useState(0);
  const { markings } = productImages[(product.images[photo] ?? product.images[0]).key];
  const related = relatedProducts(product);
  const whatsapp = `${company.whatsapp}?text=${encodeURIComponent(`Product enquiry: ${product.name}`)}`;

  return (
    <>
      <div className="grid lg:grid-cols-[1.2fr_1fr]">
        <div className="lg:sticky lg:top-20 lg:h-[calc(100svh-5rem)] lg:max-h-[62rem]">
          <ProductGallery product={product} index={photo} onSelect={setPhoto} />
        </div>
        <div className="px-[clamp(1.25rem,4vw,3.5rem)] pt-6 pb-16 lg:pr-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-86rem)/2+3.5rem))] lg:pb-24">
          <Breadcrumbs trail={[{ label: 'Products', to: paths.products }, { label: product.name }]} />
          <SplitHeading as="h1" onLoad className="mt-8 text-[clamp(1.875rem,1.2rem+2vw,3rem)] leading-[1.03] lg:mt-16">{product.name}</SplitHeading>
          <div className="on-load" style={{ '--delay': '200ms' } as CSSProperties}>
            <h2 className="mt-8 text-lg">Description</h2>
            <p className="lead mt-1.5">{product.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button arrow onClick={() => openEnquiry(product.name)}>Send enquiry</Button>
              <ButtonAnchor variant="outline" href={whatsapp} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</ButtonAnchor>
            </div>
          </div>
          <div className="mt-14">
            <h2 className="mb-3 text-lg">Printed on the unit shown</h2>
            <RatingPlate key={photo} rows={markings} />
            <p className="mt-3 text-[0.9375rem] text-steel">Read from the photograph. For other ratings and full technical data, send an enquiry.</p>
          </div>
          <dl className="mt-10 border-t border-line">
            <div className={row}>
              <dt className="text-steel">Category</dt>
              <dd className="flex flex-col items-start gap-1.5">
                {product.categories.map((slug) => <Link key={slug} to={paths.category(slug)} className="text-link">{getCategory(slug)?.name}</Link>)}
              </dd>
            </div>
            <div className={row}><dt className="text-steel">Brand</dt><dd>{company.brand}</dd></div>
            <div className={row}>
              <dt className="text-steel">Phone</dt><dd><a className="text-link inline-block py-1" href={company.phones[0].href}>{company.phones[0].display}</a></dd>
            </div>
          </dl>
        </div>
      </div>
      {related.length > 0 && (
        <section className="shell pt-16 pb-16 md:pt-28 md:pb-28">
          <SplitHeading className="display mb-10">Related products</SplitHeading>
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
};

export const ProductDetails = () => {
  const product = getProduct(useParams().slug);
  return product ? <ProductView key={product.slug} product={product} /> : <NotFound />;
};
