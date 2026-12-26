import type { CSSProperties } from 'react';
import { facility } from '../../data/company';
import { MeterNumber } from '../motion/MeterNumber';
import { Reveal } from '../motion/Reveal';
import { DeviceImage } from '../products/DeviceImage';

const [established, capacity, area, manpower] = facility.figures;

/** Poles move along the rail as the page scrolls: the assembly line behind the monthly figure. */
export const CapacitySection = () => (
  <section className="relative overflow-hidden bg-panel" aria-label="Manufacturing capacity">
    <Reveal as="dl" variant="stagger" className="shell grid grid-cols-2 gap-x-6 gap-y-10 pt-16 md:pt-24 lg:grid-cols-[1.7fr_1fr_1fr_1fr] lg:items-end">
      <div className="col-span-2 lg:col-span-1">
        <dt className="text-lg font-semibold">{capacity.label}</dt>
        <dd className="figure-xl mt-2"><MeterNumber value={capacity.value} /></dd>
        <dd className="mt-2 text-steel">{capacity.unit}</dd>
      </div>
      {[area, manpower, established].map((f) => (
        <div key={f.label} className="self-stretch border-l-3 border-green pl-5 lg:flex lg:flex-col lg:justify-end">
          <dt className="font-semibold">{f.label}</dt>
          <dd className="figure-lg mt-2">{f.label === 'Established' ? f.value : <MeterNumber value={f.value} />}</dd>
          <dd className="mt-2 min-h-[1.6em] text-steel">{'unit' in f && f.unit}</dd>
        </div>
      ))}
    </Reveal>
    <div aria-hidden="true" className="relative mt-12 mb-14 h-52 overflow-hidden md:mb-20 md:h-72" style={{ '--rail': '27%' } as CSSProperties}>
      <div className="rail" />
      <div className="line-travel absolute inset-y-0 left-0 flex w-max items-center gap-3 md:gap-5">
        {Array.from({ length: 24 }, (_, i) => <DeviceImage key={i} image={{ key: 'mcb-1p', alt: '' }} decorative className="h-44 w-auto max-w-none md:h-64" />)}
      </div>
    </div>
  </section>
);
