import type { CSSProperties } from 'react';
import { oems } from '../../data/company';
import { SwitchSymbol } from '../common/SwitchSymbol';
import { Reveal } from '../motion/Reveal';

/** The OEMs as outgoing feeders on a single-line diagram: one busbar, one breaker for each name. */
export const OemDiagram = () => (
  <Reveal variant="trace" className="shell">
    <h3 className="text-lg">OEMs we cater to</h3>
    <div className="trace-x mt-5 h-1.5 bg-green" />
    <ul className="grid grid-cols-5">
      {oems.map((o, i) => (
        <li key={o} className="group pb-6" style={{ '--i': i } as CSSProperties}>
          <SwitchSymbol kind="mcb" className="trace-y h-24 w-auto text-green md:h-32" />
          <span className="trace-fade mt-1 block text-[0.9375rem] leading-tight xs:text-[1.0625rem] sm:pl-3 sm:text-[1.75rem] font-semibold tracking-tight lg:text-[2.75rem]" style={{ fontStretch: '110%' }}>{o}</span>
        </li>
      ))}
    </ul>
  </Reveal>
);
