import { Link, useParams } from 'react-router';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button, ButtonAnchor } from '../components/common/Button';
import { ProductGallery } from '../components/products/ProductGallery';
import { ProductGrid } from '../components/products/ProductGrid';
import { getCategory } from '../data/categories';
import { company } from '../data/company';
import { getProduct, relatedProducts } from '../data/products';
import { useEnquiry } from '../hooks/useEnquiry';
import { paths } from '../routes/paths';
import { NotFound } from './NotFound';

export const ProductDetails = () => {
  const product = getProduct(useParams().slug);
  const { openEnquiry } = useEnquiry();
  if (!product) return <NotFound />;
  const related = relatedProducts(product);
  const whatsapp = `${company.whatsapp}?text=${encodeURIComponent(`Product enquiry: ${product.name}`)}`;

  return (
    <>
      <div className="shell pt-6 pb-16 md:pb-24">
        <Breadcrumbs trail={[{ label: 'Products', to: paths.products }, { label: product.name }]} />
        <div className="mt-6 grid gap-x-16 gap-y-10 lg:grid-cols-[1.25fr_1fr] lg:grid-rows-[auto_1fr]">
          <div className="lg:col-start-2 lg:pt-6">
            <h1 className="title">{product.name}</h1>
            <h2 className="mt-7 text-lg">Description</h2>
            <p className="lead mt-1.5">{product.description}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button onClick={() => openEnquiry(product.name)}>Send enquiry</Button>
              <ButtonAnchor variant="outline" href={whatsapp} target="_blank" rel="noopener noreferrer">Ask on WhatsApp</ButtonAnchor>
            </div>
          </div>
          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1"><ProductGallery key={product.slug} product={product} /></div>
          <div className="lg:col-start-2">
            <dl className="border-t border-line">
              <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3">
                <dt className="text-steel">Category</dt>
                <dd className="flex flex-col items-start gap-1">
                  {product.categories.map((slug) => <Link key={slug} to={paths.category(slug)} className="text-link">{getCategory(slug)?.name}</Link>)}
                </dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3">
                <dt className="text-steel">Brand</dt><dd>{company.brand}</dd>
              </div>
              <div className="grid grid-cols-[7rem_1fr] gap-4 border-b border-line py-3">
                <dt className="text-steel">Phone</dt><dd><a className="text-link" href={company.phones[0].href}>{company.phones[0].display}</a></dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
      {related.length > 0 && (
        <section className="shell pb-8 md:pb-14">
          <h2 className="title mb-8 border-t border-line pt-10">Related products</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </>
  );
};
