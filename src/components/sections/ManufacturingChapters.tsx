import type { CSSProperties, ReactNode } from 'react';
import { facility } from '../../data/company';
import type { ProductImageKey } from '../../types';
import { MeterNumber } from '../motion/MeterNumber';
import { Reveal } from '../motion/Reveal';
import { DeviceImage } from '../products/DeviceImage';

const made: ProductImageKey[] = ['mcb-4p', 'isolator-4p', 'rccb-2p', 'changeover-4p', 'dp-enclosure'];
const [, , area, manpower] = facility.figures;

const Chapter = ({ tone, order, figure, children }: { tone: string; order: number; figure: ReactNode; children: ReactNode }) => (
  <div className={`chapter modules ${tone}`} style={{ '--n': order } as CSSProperties}>
    <div className="shell grid h-full items-center gap-x-16 gap-y-10 py-14 lg:grid-cols-2 lg:py-10">
      <div className={order % 2 ? 'lg:order-2' : ''}>{children}</div>
      <div aria-hidden="true">{figure}</div>
    </div>
  </div>
);

/** Four chapters that pin and cover one another on tall, wide screens. Elsewhere they simply follow each other. */
export const ManufacturingChapters = () => (
  <div>
    <Chapter
      tone="bg-panel"
      order={0}
      figure={
        <Reveal variant="stagger" className="relative flex flex-wrap items-center justify-center gap-x-5 gap-y-7">
          {made.map((key) => <DeviceImage key={key} image={{ key, alt: '' }} decorative className="h-32 w-auto drop-shadow-xl md:h-52" />)}
        </Reveal>
      }
    >
      <h3 className="text-xl">Unit of</h3>
      <p className="mt-4 text-[1.375rem] leading-snug font-semibold md:text-[2rem] md:leading-[1.25]">{facility.manufactures.join(' / ')}</p>
    </Chapter>

    <Chapter
      tone="on-dark bg-ink text-white"
      order={1}
      figure={
        /* A site outline with dimension lines, the way floor area is drawn. */
        <Reveal variant="trace">
          <svg viewBox="0 0 520 360" className="w-full" fill="none" stroke="currentColor" strokeWidth="2">
            <rect className="trace" x="70" y="20" width="430" height="260" pathLength="1" stroke="var(--color-lime)" strokeWidth="4" />
            <path className="trace" style={{ '--i': 4 } as CSSProperties} pathLength="1" d="M70 325h430" />
            <path className="trace" style={{ '--i': 5 } as CSSProperties} pathLength="1" d="M70 312v26" />
            <path className="trace" style={{ '--i': 5 } as CSSProperties} pathLength="1" d="M500 312v26" />
            <path className="trace" style={{ '--i': 6 } as CSSProperties} pathLength="1" d="M25 20v260" />
            <path className="trace" style={{ '--i': 7 } as CSSProperties} pathLength="1" d="M12 20h26M12 280h26" />
          </svg>
          <p className="rating trace-fade -mt-[52%] pb-[36%] pl-[14%] text-center text-[clamp(2.75rem,5.5vw,5rem)] leading-none font-semibold">
            <MeterNumber value={area.value} /><span className="block text-2xl font-normal">{area.unit}</span>
          </p>
        </Reveal>
      }
    >
      <p className="text-[1.1875rem] leading-normal font-medium md:text-[1.5rem] md:leading-[1.45]">{facility.paragraphs[0]}</p>
    </Chapter>

    <Chapter
      tone="bg-lime text-ink-deep [--hairline:rgb(41_49_51/0.13)]"
      order={2}
      figure={
        /* 50 marks of 10,000 poles: 5.0 lakh. */
        <div>
          <Reveal variant="trace" className="grid grid-cols-10 gap-x-3 gap-y-4 sm:grid-cols-25 sm:gap-x-2">
            {Array.from({ length: 50 }, (_, i) => (
              <span key={i} className="trace-y pole" style={{ '--i': (i % 25) * 0.35 } as CSSProperties} />
            ))}
          </Reveal>
          <p className="mt-4 text-base">Each mark is 10,000 MCB poles a month</p>
          <p className="rating mt-6 border-t border-ink-deep/40 pt-5 text-[2.75rem] leading-none font-semibold md:text-[3.5rem]">
            <MeterNumber value={manpower.value} /><span className="mt-1 block text-xl font-normal">{manpower.label}</span>
          </p>
        </div>
      }
    >
      <p className="text-[1.1875rem] leading-normal font-medium md:text-[1.5rem] md:leading-[1.45]">{facility.paragraphs[1]}</p>
    </Chapter>

    <Chapter
      tone="bg-white"
      order={3}
      figure={
        <Reveal variant="trace" className="hidden lg:block">
          <svg viewBox="0 0 520 340" className="w-full text-green" fill="none" stroke="currentColor" strokeWidth="3">
            {facility.disciplines.map((d, i) => (
              <path key={d} className="trace" style={{ '--i': i } as CSSProperties} pathLength="1" d={`M0 ${30 + i * 70}h${140 + i * 30}V170`} />
            ))}
            <path className="trace" style={{ '--i': 6 } as CSSProperties} pathLength="1" strokeWidth="8" d="M140 170h380" />
          </svg>
        </Reveal>
      }
    >
      <h3 className="text-xl">Engineering disciplines covered</h3>
      <p className="mt-4 text-[1.625rem] leading-[1.2] font-semibold md:text-[2.5rem]">{facility.disciplines.join(', ')} and others</p>
    </Chapter>
  </div>
);
