import type { CSSProperties } from 'react';
import { facility } from '../../data/company';
import { MeterNumber } from '../motion/MeterNumber';
import { Reveal } from '../motion/Reveal';
import { DeviceImage } from '../products/DeviceImage';

const [established, capacity, area, manpower] = facility.figures;

/** Poles move along the rail as the page scrolls: the assembly line behind the monthly figure. */
export const CapacitySection = () => (
  <section className="relative overflow-hidden bg-panel" aria-label="Manufacturing capacity">
    <dl className="shell relative grid gap-x-10 pt-18 md:pt-24 lg:grid-cols-12">
      <Reveal className="lg:col-span-9">
        <dt className="text-xl font-semibold">{capacity.label}</dt>
        <dd className="figure-xl"><MeterNumber value={capacity.value} /></dd>
        <dd className="mt-2 text-xl md:text-2xl">{capacity.unit}</dd>
      </Reveal>
    </dl>
    <div aria-hidden="true" className="relative mt-10 h-56 overflow-hidden md:h-80" style={{ '--rail': '27%' } as CSSProperties}>
      <div className="rail" />
      <div className="line-travel absolute inset-y-0 left-0 flex w-max items-center gap-3 md:gap-5">
        {Array.from({ length: 22 }, (_, i) => <DeviceImage key={i} image={{ key: 'mcb-1p', alt: '' }} decorative className="h-48 w-auto max-w-none md:h-70" />)}
      </div>
    </div>
    <Reveal as="dl" variant="stagger" className="shell grid grid-cols-2 gap-y-8 pt-12 pb-18 md:grid-cols-3 md:pb-24">
      {[area, manpower, established].map((f) => (
        <div key={f.label} className="flex flex-col border-l-3 border-green pl-5 md:pl-7">
          <dt className="font-semibold">{f.label}</dt>
          <dd className="rating mt-2 text-[2.75rem] leading-none font-semibold md:text-[4.5rem]">
            {f.label === 'Established' ? f.value : <MeterNumber value={f.value} />}
          </dd>
          {'unit' in f && <dd className="mt-2 text-steel">{f.unit}</dd>}
        </div>
      ))}
    </Reveal>
  </section>
);
