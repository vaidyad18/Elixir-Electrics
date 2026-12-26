import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { ButtonLink } from '../components/common/Button';
import { MeterNumber } from '../components/motion/MeterNumber';
import { Reveal } from '../components/motion/Reveal';
import { SplitHeading } from '../components/motion/SplitHeading';
import { DeviceImage } from '../components/products/DeviceImage';
import { ProductRail } from '../components/products/ProductRail';
import { CapacitySection } from '../components/sections/CapacitySection';
import { CategoryStage } from '../components/sections/CategoryStage';
import { EnquiryBand } from '../components/sections/EnquiryBand';
import { OemDiagram } from '../components/sections/OemDiagram';
import { RangeHero } from '../components/sections/RangeHero';
import { milestones, profile } from '../data/company';
import { products } from '../data/products';
import { paths } from '../routes/paths';

export const Home = () => (
  <>
    <RangeHero />

    <section className="overflow-hidden pt-18 pb-14 md:pt-32 md:pb-24">
      <div className="shell grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <SplitHeading className="display relative z-1 lg:col-start-1 lg:col-end-10 lg:row-start-1">From MCB components to complete switchgear</SplitHeading>
        <Reveal variant="wipe" className="lg:col-start-7 lg:col-end-13 lg:row-span-2 lg:row-start-1 lg:pt-28">
          <div className="modules relative flex h-80 items-center justify-center overflow-hidden bg-panel md:h-[32rem]" style={{ '--rail': '9rem' } as CSSProperties}>
            <div className="rail" />
            <div className="drift flex items-center gap-4 md:gap-7" style={{ '--drift': '1.5rem' } as CSSProperties}>
              <DeviceImage image={{ key: 'mcb-2p', alt: 'V-Safe two pole MCB' }} className="h-56 w-auto drop-shadow-xl md:h-88" />
              <DeviceImage image={{ key: 'modular-1p', alt: 'V-Safe modular single pole MCB' }} className="h-40 w-auto drop-shadow-xl md:h-64" />
            </div>
          </div>
        </Reveal>
        <Reveal className="relative z-1 lg:col-start-1 lg:col-end-8 lg:row-start-2 lg:self-end lg:bg-white lg:pt-10 lg:pr-12">
          <p className="lead">{profile}</p>
          <Link to={paths.about} className="text-link mt-5 inline-block py-1.5 font-semibold">Read about the company</Link>
        </Reveal>
      </div>
      <div className="pt-16 md:pt-28"><OemDiagram /></div>
    </section>

    <CapacitySection />
    <CategoryStage />

    <section className="overflow-hidden pt-18 md:pt-32">
      <ProductRail
        products={products}
        heading={
          <div>
            <SplitHeading className="display">Our products</SplitHeading>
            <Link to={paths.products} className="text-link mt-4 inline-block py-1.5 font-semibold">View the product catalogue</Link>
          </div>
        }
      />
    </section>

    <section className="shell py-18 md:py-32">
      <div className="grid grid-cols-2 gap-x-10 gap-y-12 lg:grid-cols-12 lg:items-end">
        <dl className="contents">
          {milestones.map((m, i) => (
            <Reveal key={m.label} delay={i * 90} className={`flex flex-col-reverse ${['col-span-2 lg:col-span-7', 'lg:col-span-2', 'lg:col-span-3'][i]}`}>
              <dt className="mt-3 text-xl">{m.label}</dt>
              <dd className={i ? 'figure-lg' : 'figure-xl'}><MeterNumber value={m.value} /></dd>
            </Reveal>
          ))}
        </dl>
        <div className="flex flex-wrap items-center justify-between gap-6 border-t-2 border-ink pt-8 col-span-2 lg:col-span-12">
          <SplitHeading className="title max-w-[22ch]">We're thriving and building better products</SplitHeading>
          <ButtonLink arrow to={paths.distributorship} variant="outline">Distributorship</ButtonLink>
        </div>
      </div>
    </section>

    <EnquiryBand />
  </>
);
