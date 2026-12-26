import { PageHeader } from '../components/common/PageHeader';
import { CategoryIndex } from '../components/products/CategoryIndex';

export const Categories = () => (
  <>
    <PageHeader title="Categories" trail={[{ label: 'Categories' }]} />
    <section className="shell py-12 md:py-18"><CategoryIndex headingLevel="h2" /></section>
  </>
);
