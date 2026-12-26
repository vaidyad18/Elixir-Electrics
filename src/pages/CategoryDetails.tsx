import { useParams } from 'react-router';
import { Button } from '../components/common/Button';
import { PageHeader } from '../components/common/PageHeader';
import { SplitHeading } from '../components/motion/SplitHeading';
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
      <PageHeader title={category.name} trail={[{ label: 'Categories', to: paths.categories }, { label: category.name }]} tone="ink" devices={[category.image]} />
      <section className="shell pt-10 pb-16 md:pt-16 md:pb-28">
        <h2 className="sr-only">Products in this category</h2>
        <ProductGrid products={productsInCategory(category.slug)} eagerCount={3} />
        <div className="mt-14 grid items-center gap-x-10 gap-y-6 md:mt-20 md:grid-cols-[1.6fr_auto]">
          <SplitHeading as="p" className="title max-w-[24ch] leading-[1.12]! font-semibold">Need a rating or pole configuration that is not shown here?</SplitHeading>
          <Button arrow onClick={() => openEnquiry(category.name)}>Enquire about {category.name}</Button>
        </div>
      </section>
    </>
  );
};
