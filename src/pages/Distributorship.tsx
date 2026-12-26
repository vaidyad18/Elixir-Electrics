import { PageHeader } from '../components/common/PageHeader';
import { RatingPlate } from '../components/common/RatingPlate';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { company, facility } from '../data/company';

export const Distributorship = () => (
  <>
    <PageHeader title="Distributorship" trail={[{ label: 'Distributorship' }]}>
      <p>Join us as a distributor of V-Safe switchgear. Tell us about your business and where you trade.</p>
    </PageHeader>
    <section className="shell grid gap-x-20 gap-y-14 py-14 md:py-20 lg:grid-cols-[1.35fr_1fr]">
      <div>
        <h2 className="title mb-7">Join us</h2>
        <EnquiryForm kind="distributor" submitLabel="Join us" />
      </div>
      <div className="self-start">
        <h2 className="mb-4 text-xl">The manufacturing unit</h2>
        <RatingPlate rows={facility.figures} size="lg" />
        <p className="mt-6">Prefer to talk first? Call <a href={company.phones[0].href} className="text-link">{company.phones[0].display}</a>.</p>
      </div>
    </section>
  </>
);
