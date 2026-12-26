import { useParams } from 'react-router';
import { Button } from '../components/common/Button';
import { PageHeader } from '../components/common/PageHeader';
import { ProductGrid } from '../components/products/ProductGrid';
import { getCategory } from '../data/categories';
import { productsInCategory } from '../data/products';
import { useEnquiry } from '../hooks/useEnquiry';
import { paths } from '../routes/paths';
import { NotFound } from './NotFound';

export const CategoryDetails = () => {
  const category = getCategory(useParams().slug);
  const { openEnquiry } = useEnquiry();
  if (!category) return <NotFound />;
  return (
    <>
      <PageHeader title={category.name} trail={[{ label: 'Categories', to: paths.categories }, { label: category.name }]} />
      <section className="shell pt-12 pb-16 md:pt-18 md:pb-24">
        <h2 className="sr-only">Products in this category</h2>
        <ProductGrid products={productsInCategory(category.slug)} eagerCount={3} />
        <div className="mt-6 border-t border-line pt-8">
          <p className="mb-5">Need a rating or pole configuration that is not shown here?</p>
          <Button onClick={() => openEnquiry(category.name)}>Enquire about {category.name}</Button>
        </div>
      </section>
    </>
  );
};
