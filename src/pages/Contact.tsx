import type { CSSProperties } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { TravelArrow } from '../components/common/Button';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { Reveal } from '../components/motion/Reveal';
import { SplitHeading } from '../components/motion/SplitHeading';
import { company } from '../data/company';

const action = 'group inline-flex items-center gap-2 py-1.5 font-semibold';

export const Contact = () => (
  <>
    <div className="modules relative overflow-hidden bg-lime text-ink-deep [--hairline:rgb(41_49_51/0.13)] [--muted:var(--color-ink-deep)]">
      <div className="shell grid gap-x-10 pt-6 pb-10 md:pb-16 lg:grid-cols-12">
        <div className="lg:col-span-12"><Breadcrumbs trail={[{ label: 'Contact us' }]} /></div>
        <SplitHeading as="h1" onLoad className="display-xl mt-10 lg:col-span-12 lg:mt-16">Contact us</SplitHeading>
        <div className="on-load mt-8 lg:col-span-8 lg:mt-12" style={{ '--delay': '180ms' } as CSSProperties}>
          <h2 className="text-lg">Phone</h2>
          {company.phones.map((p) => <a key={p.href} href={p.href} className="phone-xl mt-2">{p.display}</a>)}
          <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className={`${action} mt-4`}>Message on WhatsApp <TravelArrow /></a>
        </div>
        <div className="on-load mt-8 lg:col-span-4 lg:self-end" style={{ '--delay': '280ms' } as CSSProperties}>
          <h2 className="text-lg">Email</h2>
          <a href={`mailto:${company.email}`} className="mt-2 block py-1 text-2xl leading-tight font-semibold break-words underline-offset-4 hover:underline md:text-[1.75rem]">{company.email}</a>
        </div>
      </div>
    </div>

    <section className="shell grid gap-x-10 gap-y-8 py-14 md:py-28 lg:grid-cols-[1fr_1.5fr]">
      <SplitHeading className="display">Send us a message</SplitHeading>
      <EnquiryForm kind="contact" submitLabel="Submit" />
    </section>

    <section aria-label="Location" className="relative bg-panel-deep">
      <iframe
        title={`Map showing ${company.shortName}, Mundka, New Delhi`}
        src={company.mapEmbed}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="block h-[26rem] w-full border-0 md:h-[38rem]"
      />
      <Reveal className="bg-ink text-white md:absolute md:bottom-0 md:left-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-86rem)/2+3.5rem))]">
        <div className="on-dark p-7 md:p-10">
          <h2 className="text-lg">Address</h2>
          <p className="mt-3 text-2xl leading-snug font-semibold md:text-[2rem]">{company.address.line1}<br />{company.address.line2}</p>
          <a href={company.mapLink} target="_blank" rel="noopener noreferrer" className={`${action} mt-5 text-lime-light`}>Open in Google Maps <TravelArrow /></a>
        </div>
      </Reveal>
    </section>
  </>
);
