import { PageHeader } from '../components/common/PageHeader';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { company } from '../data/company';

export const Contact = () => (
  <>
    <PageHeader title="Contact us" trail={[{ label: 'Contact us' }]} />
    <section className="shell grid gap-x-20 gap-y-14 py-14 md:py-20 lg:grid-cols-[1fr_1.35fr]">
      <div className="grid content-start">
        <div className="border-t border-line py-6">
          <h2 className="text-lg">Phone</h2>
          <p className="mt-1">
            {company.phones.map((p) => <a key={p.href} href={p.href} className="block py-1 text-2xl font-semibold underline-offset-4 hover:underline">{p.display}</a>)}
          </p>
          <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="text-link mt-1 inline-block py-1.5 font-semibold">Message on WhatsApp</a>
        </div>
        <div className="border-t border-line py-6">
          <h2 className="text-lg">Email</h2>
          <a href={`mailto:${company.email}`} className="mt-1 block py-1 text-2xl font-semibold break-words underline-offset-4 hover:underline">{company.email}</a>
        </div>
        <div className="border-y border-line py-6">
          <h2 className="text-lg">Address</h2>
          <p className="mt-2 text-xl">{company.address.line1}<br />{company.address.line2}</p>
          <a href={company.mapLink} target="_blank" rel="noopener noreferrer" className="text-link mt-2 inline-block py-1.5 font-semibold">Open in Google Maps</a>
        </div>
      </div>
      <div>
        <h2 className="title mb-7">Send us a message</h2>
        <EnquiryForm kind="contact" submitLabel="Submit" />
      </div>
    </section>
    <iframe
      title={`Map showing ${company.shortName}, Mundka, New Delhi`}
      src={company.mapEmbed}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
      className="block h-[26rem] w-full border-0 bg-panel-deep"
    />
  </>
);
