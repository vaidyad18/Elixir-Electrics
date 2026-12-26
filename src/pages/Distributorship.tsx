import { PageHeader } from '../components/common/PageHeader';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { MeterNumber } from '../components/motion/MeterNumber';
import { Reveal } from '../components/motion/Reveal';
import { SplitHeading } from '../components/motion/SplitHeading';
import { company, facility } from '../data/company';

export const Distributorship = () => (
  <>
    <PageHeader
      title="Distributorship"
      trail={[{ label: 'Distributorship' }]}
      tone="ink"
      devices={[{ key: 'isolator-4p', alt: '' }]}
    >
      <p>Join us as a distributor of V-Safe switchgear. Tell us about your business and where you trade.</p>
    </PageHeader>
    <section className="grid lg:grid-cols-[1fr_1.45fr]">
      <div className="modules bg-lime text-ink-deep [--hairline:rgb(41_49_51/0.13)]">
        <div className="px-[clamp(1.25rem,4vw,3.5rem)] py-14 md:py-20 lg:sticky lg:top-20 lg:pl-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-86rem)/2+3.5rem))]">
          <h2 className="text-2xl">The manufacturing unit</h2>
          <Reveal as="dl" variant="stagger" className="mt-8 grid grid-cols-2 gap-x-6 gap-y-9 lg:grid-cols-1">
            {facility.figures.map((f) => (
              <div key={f.label}>
                <dt className="font-semibold">{f.label}</dt>
                <dd className="rating mt-1.5 text-[clamp(1.625rem,8vw,2.125rem)] leading-none font-semibold md:text-[3rem]">
                  {f.label === 'Established' ? f.value : <MeterNumber value={f.value} />}
                </dd>
                {'unit' in f && <dd className="mt-1.5">{f.unit}</dd>}
              </div>
            ))}
          </Reveal>
          <p className="mt-10 border-t border-ink-deep/40 pt-6">
            Prefer to talk first? Call <a href={company.phones[0].href} className="text-link font-semibold [--link:var(--color-ink-deep)]">{company.phones[0].display}</a>.
          </p>
        </div>
      </div>
      <div className="px-[clamp(1.25rem,4vw,3.5rem)] py-14 md:py-20 lg:pr-[max(clamp(1.25rem,4vw,3.5rem),calc((100vw-86rem)/2+3.5rem))] lg:pl-20">
        <SplitHeading className="title mb-9">Join us</SplitHeading>
        <EnquiryForm kind="distributor" submitLabel="Join us" />
      </div>
    </section>
  </>
);
