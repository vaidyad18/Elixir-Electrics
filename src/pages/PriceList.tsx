import { PageHeader } from '../components/common/PageHeader';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { products } from '../data/products';

export const PriceList = () => (
  <>
    <PageHeader title="Price list" trail={[{ label: 'Price list' }]}>
      <p>Prices are not published on this page. Tell us which products you need and we will reply with a quotation.</p>
    </PageHeader>
    <section className="shell grid gap-x-20 gap-y-14 py-14 md:py-20 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <h2 className="title mb-7">Request prices</h2>
        <EnquiryForm kind="product" submitLabel="Get a free quote" />
      </div>
      <div>
        <h2 className="mb-4 text-xl">Products you can ask about</h2>
        <ul className="border-t border-line">
          {products.map((p) => <li key={p.slug} className="border-b border-line py-3">{p.name}</li>)}
        </ul>
      </div>
    </section>
  </>
);
