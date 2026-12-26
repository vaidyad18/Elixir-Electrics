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

    <section className="overflow-hidden py-10 md:py-12">
      <div className="shell grid gap-x-10 gap-y-5 lg:grid-cols-12">
        <SplitHeading className="home-title lg:col-start-1 lg:col-end-7 lg:row-start-1">From MCB components to complete switchgear</SplitHeading>
        <Reveal variant="wipe" className="lg:col-start-7 lg:col-end-13 lg:row-span-2 lg:row-start-1">
          <div className="modules relative flex h-56 items-center justify-center overflow-hidden bg-panel md:h-72" style={{ '--rail': '5rem' } as CSSProperties}>
            <div className="rail" />
            <div className="drift flex items-center gap-4 md:gap-7" style={{ '--drift': '0.75rem' } as CSSProperties}>
              <DeviceImage image={{ key: 'mcb-2p', alt: 'V-Safe two pole MCB' }} className="h-44 w-auto drop-shadow-xl md:h-58" />
              <DeviceImage image={{ key: 'modular-1p', alt: 'V-Safe modular single pole MCB' }} className="h-32 w-auto drop-shadow-xl md:h-42" />
            </div>
          </div>
        </Reveal>
        <Reveal className="lg:col-start-1 lg:col-end-7 lg:row-start-2 lg:pr-6">
          <p>{profile}</p>
          <Link to={paths.about} className="text-link mt-2 inline-block py-1.5 font-semibold">Read about the company</Link>
        </Reveal>
      </div>
      <div className="pt-8"><OemDiagram /></div>
    </section>

    <CapacitySection />
    <CategoryStage />

    <section className="pt-10 md:pt-12">
      <div className="shell mb-5 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
        <SplitHeading className="home-title">Our products</SplitHeading>
        <Link to={paths.products} className="text-link py-1.5 font-semibold">View the product catalogue</Link>
      </div>
      <ProductRail products={products} />
    </section>

    <section className="shell py-12 md:py-16">
      <div className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.1fr_1.4fr]">
        <div>
          <SplitHeading className="home-title">We're thriving and building better products</SplitHeading>
          <ButtonLink arrow to={paths.distributorship} variant="outline" className="mt-5">Distributorship</ButtonLink>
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
