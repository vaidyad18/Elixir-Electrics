import type { CSSProperties } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { SwitchSymbol } from '../components/common/SwitchSymbol';
import { Reveal } from '../components/motion/Reveal';
import { SplitHeading } from '../components/motion/SplitHeading';
import { DeviceImage } from '../components/products/DeviceImage';
import { FeatureDiagram } from '../components/sections/FeatureDiagram';
import { ManufacturingChapters } from '../components/sections/ManufacturingChapters';
import { coreCompetence, facility, profile, qualityPolicy } from '../data/company';
import { ranges } from '../data/products';

/** The values named in the policy, marked where they occur in the original sentence. */
const policyParts = qualityPolicy.split(/(quality|partnership|work)/);

export const About = () => (
  <>
    <section className="on-dark modules relative isolate overflow-hidden bg-ink text-white">
      <div className="shell pt-6 [--muted:rgb(255_255_255/0.82)]">
        <Breadcrumbs trail={[{ label: 'About us' }]} />
        <SplitHeading as="h1" onLoad className="display-xl mt-10 lg:mt-16">About us</SplitHeading>
      </div>
      <div className="relative mt-6 lg:-mt-6">
        <p aria-hidden="true" className="about-year">{facility.figures[0].value}</p>
        <div className="device-row absolute inset-x-0 bottom-0 h-full" style={{ '--device': 'min(23rem, 24vw)' } as CSSProperties}>
          <div className="rail animate-[grow-x_1100ms_var(--ease-out)_backwards] opacity-100!" style={{ '--rail': 'calc(var(--device) * 0.27)', transformOrigin: 'left' } as CSSProperties} />
          <div className="shell relative flex h-full items-center justify-end gap-[2vw]">
            {ranges[0]?.devices.slice(3).map((d, i) => (
              <DeviceImage key={d.image.key} image={d.image} eager className="w-auto animate-[clip-on_520ms_var(--ease-snap)_backwards] drop-shadow-2xl" style={{ height: 'var(--device)', animationDelay: `${420 + i * 90}ms` }} />
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="shell grid gap-x-10 gap-y-6 py-18 md:py-32 lg:grid-cols-12">
      <SplitHeading className="text-xl leading-snug lg:col-span-3 lg:pt-3">Company profile</SplitHeading>
      <Reveal as="p" className="text-[1.5rem] leading-[1.35] font-medium md:text-[2.375rem] md:leading-[1.28] lg:col-span-9">{profile}</Reveal>
    </section>

    <section className="relative">
      <div className="shell pb-10 md:pb-16"><SplitHeading className="display max-w-[14ch]">Product manufacturing unit</SplitHeading></div>
      <ManufacturingChapters />
    </section>

    <section className="on-dark relative z-1 overflow-hidden bg-ink-deep text-white">
      <div className="shell grid gap-x-10 gap-y-8 py-20 md:py-36 lg:grid-cols-[auto_1fr] lg:gap-x-20">
        <Reveal variant="wipe" className="-mt-20 md:-mt-36"><SwitchSymbol kind="mcb" state="closed" className="h-44 w-auto text-lime md:h-full md:max-h-[34rem]" /></Reveal>
        <div>
          <SplitHeading className="text-xl">Quality policy</SplitHeading>
          <Reveal as="p" delay={120} className="mt-6 text-[1.75rem] leading-[1.2] font-semibold tracking-tight md:text-[3.5rem] md:leading-[1.12]">
            {policyParts.map((part, i) => (i % 2 ? <span key={i} className="text-lime">{part}</span> : part))}
          </Reveal>
        </div>
      </div>
    </section>

    <section className="shell relative z-1 grid gap-x-10 gap-y-8 bg-white py-18 md:py-32 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-32">
          <SplitHeading className="title">Core competence and business areas</SplitHeading>
          <p className="mt-5 max-w-[42ch]">Currently the company is engaged in manufacturing low voltage components, switchgear and protection devices such as:</p>
        </div>
      </div>
      <Reveal as="ul" variant="stagger" className="lg:col-span-7 lg:col-start-6">
        {coreCompetence.map((x) => (
          <li key={x} className="competence">{x}</li>
        ))}
      </Reveal>
    </section>

    <FeatureDiagram />
  </>
);
