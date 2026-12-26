import type { CSSProperties } from 'react';
import { features } from '../../data/company';
import { Reveal } from '../motion/Reveal';
import { SplitHeading } from '../motion/SplitHeading';
import { DeviceImage } from '../products/DeviceImage';

const half = Math.ceil(features.length / 2);

const Side = ({ items, right }: { items: readonly string[]; right?: boolean }) => (
  <Reveal as="ul" variant="trace" className="flex flex-col justify-around">
    {items.map((f, i) => (
      <li key={f} className={`relative py-4 text-lg leading-snug font-medium lg:py-5 lg:text-xl ${right ? 'lg:pl-6' : 'lg:pr-6'}`} style={{ '--i': i } as CSSProperties}>
        {f}
        <span aria-hidden="true" className={`trace-x absolute inset-x-0 bottom-0 h-0.5 bg-green ${right ? '' : 'lg:origin-right'}`} />
      </li>
    ))}
  </Reveal>
);

/** Features as call-outs either side of the device, like an annotated drawing. */
export const FeatureDiagram = () => (
  <section className="overflow-hidden bg-panel">
    <div className="shell py-18 md:py-28">
      <SplitHeading className="display lg:text-center">Features</SplitHeading>
      <div className="mt-10 grid gap-x-0 lg:mt-16 lg:grid-cols-[1fr_auto_1fr]">
        <Side items={features.slice(0, half)} />
        <div className="relative order-first flex justify-center pb-8 lg:order-none lg:px-10 lg:pb-0">
          <DeviceImage image={{ key: 'mcb-1p', alt: 'V-Safe single pole MCB' }} className="h-72 w-auto drop-shadow-2xl md:h-[31rem]" />
        </div>
        <Side items={features.slice(half)} right />
      </div>
    </div>
  </section>
);
