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

    <section className="overflow-hidden pt-16 pb-14 md:pt-28 md:pb-24">
      <div className="shell grid gap-x-10 gap-y-10 lg:grid-cols-12">
        <SplitHeading className="display lg:col-start-1 lg:col-end-7 lg:row-start-1">From MCB components to complete switchgear</SplitHeading>
        <Reveal variant="wipe" className="lg:col-start-7 lg:col-end-13 lg:row-span-2 lg:row-start-1">
          <div className="modules relative flex h-80 items-center justify-center overflow-hidden bg-panel md:h-[32rem]" style={{ '--rail': '9rem' } as CSSProperties}>
            <div className="rail" />
            <div className="drift flex items-center gap-4 md:gap-7" style={{ '--drift': '1.5rem' } as CSSProperties}>
              <DeviceImage image={{ key: 'mcb-2p', alt: 'V-Safe two pole MCB' }} className="h-56 w-auto drop-shadow-xl md:h-88" />
              <DeviceImage image={{ key: 'modular-1p', alt: 'V-Safe modular single pole MCB' }} className="h-40 w-auto drop-shadow-xl md:h-64" />
            </div>
          </div>
        </Reveal>
        <Reveal className="lg:col-start-1 lg:col-end-7 lg:row-start-2 lg:self-end lg:pr-10">
          <p className="lead">{profile}</p>
          <Link to={paths.about} className="text-link mt-5 inline-block py-1.5 font-semibold">Read about the company</Link>
        </Reveal>
      </div>
      <div className="pt-16 md:pt-24"><OemDiagram /></div>
    </section>

    <CapacitySection />
    <CategoryStage />

    <section className="pt-16 md:pt-28">
      <div className="shell mb-10 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
        <SplitHeading className="display">Our products</SplitHeading>
        <Link to={paths.products} className="text-link py-1.5 font-semibold">View the product catalogue</Link>
      </div>
      <ProductRail products={products} />
    </section>

    <section className="shell py-16 md:py-28">
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.1fr_1.4fr]">
        <div>
          <SplitHeading className="display">We're thriving and building better products</SplitHeading>
          <ButtonLink arrow to={paths.distributorship} variant="outline" className="mt-7">Distributorship</ButtonLink>
        </div>
        <dl className="grid grid-cols-3 border-t-2 border-ink">
          {milestones.map((m, i) => (
            <Reveal key={m.label} delay={i * 90} className={`flex flex-col-reverse justify-end pt-7 pr-2 ${i ? 'border-l border-line pl-4 md:pl-8' : ''}`}>
              <dt className="mt-3 text-steel md:text-lg">{m.label}</dt>
              <dd className="figure-lg"><MeterNumber value={m.value} /></dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>

    <EnquiryBand />
  </>
);
