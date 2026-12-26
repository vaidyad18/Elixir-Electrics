import { Link } from 'react-router';
import { RatingPlate } from '../components/common/RatingPlate';
import { CategoryIndex } from '../components/products/CategoryIndex';
import { ProductGrid } from '../components/products/ProductGrid';
import { EnquiryBand } from '../components/sections/EnquiryBand';
import { RangeHero } from '../components/sections/RangeHero';
import { facility, milestones, oems, profile } from '../data/company';
import { products } from '../data/products';
import { paths } from '../routes/paths';

export const Home = () => (
  <>
    <RangeHero />

    <section className="shell grid gap-x-20 gap-y-12 py-18 md:py-28 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <h2 className="title">From MCB components to complete switchgear</h2>
        <p className="lead mt-6 max-w-[58ch]">{profile}</p>
        <Link to={paths.about} className="text-link mt-5 inline-block py-1.5 font-semibold">Read about the company</Link>
        <h3 className="mt-10 text-lg">OEMs we cater to</h3>
        <ul className="mt-3 flex flex-wrap gap-x-9 gap-y-2 border-t border-line pt-4 text-2xl font-semibold text-steel">
          {oems.map((o) => <li key={o}>{o}</li>)}
        </ul>
      </div>
      <div className="self-start"><RatingPlate rows={facility.figures} size="lg" /></div>
    </section>

    <section className="shell grid gap-x-20 gap-y-8 pb-18 md:pb-28 lg:grid-cols-[1fr_2.2fr]">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <h2 className="title">Our categories</h2>
        <Link to={paths.categories} className="text-link mt-4 inline-block py-1.5 font-semibold">View all categories</Link>
      </div>
      <CategoryIndex />
    </section>

    <EnquiryBand />

    <section className="shell pt-18 pb-8 md:pt-28 md:pb-16">
      <div className="mb-9 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 className="title">Our products</h2>
        <Link to={paths.products} className="text-link py-1.5 font-semibold">View the product catalogue</Link>
      </div>
      <ProductGrid products={products} />
    </section>

    <section className="shell pb-18 md:pb-28">
      <div className="grid gap-x-16 gap-y-8 border-t-2 border-ink pt-9 lg:grid-cols-[1fr_1.4fr]">
        <h2 className="title max-w-[16ch]">We're thriving and building better products</h2>
        <dl className="grid grid-cols-3 gap-4">
          {milestones.map((m) => (
            <div key={m.label} className="flex flex-col-reverse justify-end">
              <dt className="text-steel">{m.label}</dt>
              <dd className="rating text-5xl leading-none font-semibold md:text-7xl">{m.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  </>
);
