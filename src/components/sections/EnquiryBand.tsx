import industrial from '../../assets/images/industrial.webp';
import { company } from '../../data/company';
import { useEnquiry } from '../../hooks/useEnquiry';
import { Button } from '../common/Button';
import { DeviceImage } from '../products/DeviceImage';

export const EnquiryBand = () => {
  const { openEnquiry } = useEnquiry();
  return (
    <section className="on-dark relative overflow-hidden bg-ink-deep text-white">
      <img src={industrial} alt="" width={1600} height={960} loading="lazy" className="absolute inset-0 size-full object-cover opacity-25 grayscale" />
      <div className="shell relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <h2 className="title max-w-[22ch]">A company involved in Electrical Circuit Breaker and Double Pole Enclosure With MCB</h2>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={company.phones[0].href} className="text-2xl font-semibold underline-offset-4 hover:underline md:text-3xl">{company.phones[0].display}</a>
            <Button onClick={() => openEnquiry()}>Get enquiry</Button>
          </div>
        </div>
        <div className="flex items-end justify-center gap-8 lg:justify-end">
          <DeviceImage image={{ key: 'mcb-3p', alt: 'V-Safe three pole MCB' }} className="h-44 w-auto md:h-64" />
          <DeviceImage image={{ key: 'dp-enclosure', alt: 'V-Safe enclosure with double pole MCB' }} className="h-48 w-auto md:h-72" />
        </div>
      </div>
    </section>
  );
};
