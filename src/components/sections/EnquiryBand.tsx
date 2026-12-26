import type { CSSProperties } from 'react';
import industrial from '../../assets/images/industrial.webp';
import { company } from '../../data/company';
import { useEnquiry } from '../../hooks/useEnquiry';
import { Button } from '../common/Button';
import { Reveal } from '../motion/Reveal';
import { SplitHeading } from '../motion/SplitHeading';
import { DeviceImage } from '../products/DeviceImage';

export const EnquiryBand = () => {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="relative bg-lime text-ink-deep">
      <div className="absolute inset-0 overflow-hidden">
        <img src={industrial} alt="" width={1600} height={960} loading="lazy" className="swell size-full object-cover opacity-20 mix-blend-multiply grayscale" />
      </div>
      <div className="shell relative grid items-end gap-x-10 gap-y-10 pt-16 md:pt-24 lg:grid-cols-[1.7fr_1fr]">
        <div className="pb-4 md:pb-24">
          <SplitHeading className="title max-w-[24ch]">A company involved in Electrical Circuit Breaker and Double Pole Enclosure With MCB</SplitHeading>
          <Reveal>
            <a href={company.phones[0].href} className="phone-xl phone-home mt-8">{company.phones[0].display}</a>
            <Button arrow variant="ink" className="mt-7" onClick={() => openEnquiry()}>Get enquiry</Button>
          </Reveal>
        </div>
        <div className="relative flex h-72 items-end justify-center gap-6 md:h-[30rem] lg:-mt-40 lg:justify-end">
          <div className="drift" style={{ '--drift': '2.5rem' } as CSSProperties}>
            <DeviceImage image={{ key: 'mcb-3p', alt: 'V-Safe three pole MCB' }} className="h-56 w-auto drop-shadow-2xl md:h-80" />
          </div>
          <div className="drift -translate-y-6" style={{ '--drift': '5rem' } as CSSProperties}>
            <DeviceImage image={{ key: 'dp-enclosure', alt: 'V-Safe enclosure with double pole MCB' }} className="h-64 w-auto drop-shadow-2xl md:h-96" />
          </div>
        </div>
      </div>
    </section>
  );
};
