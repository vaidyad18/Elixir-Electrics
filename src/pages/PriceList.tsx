import { PageHeader } from '../components/common/PageHeader';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { SplitHeading } from '../components/motion/SplitHeading';
import { products } from '../data/products';

export const PriceList = () => (
  <>
    <PageHeader title="Price list" trail={[{ label: 'Price list' }]}>
      <p>Prices are not published on this page. Tell us which products you need and we will reply with a quotation.</p>
    </PageHeader>
    <section className="shell grid gap-x-10 gap-y-10 py-14 md:py-24 lg:grid-cols-[1fr_2.6fr]">
      <SplitHeading className="title lg:sticky lg:top-32 lg:self-start">Request prices</SplitHeading>
      <EnquiryForm kind="product" submitLabel="Get a free quote" picker={products} />
    </section>
  </>
);
