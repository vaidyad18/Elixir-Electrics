import { company } from '../../data/company';

const link = 'inline-block py-0.5 underline-offset-4 hover:underline';

/** Address, phone and email, shown above the footer on every page as on the original site. */
export const ContactStrip = () => (
  <section aria-label="Contact details" className="border-t border-line bg-panel">
    <div className="shell grid gap-x-10 gap-y-7 py-10 md:grid-cols-[1.4fr_1fr_1fr] md:py-12">
      <div>
        <h2 className="text-lg">Address</h2>
        <a href={company.mapLink} target="_blank" rel="noopener noreferrer" className={`${link} mt-1.5`}>
          {company.address.line1}<br />{company.address.line2}
        </a>
      </div>
      <div>
        <h2 className="text-lg">Phone</h2>
        <p className="mt-1.5">{company.phones.map((p) => <span key={p.href} className="block"><a href={p.href} className={link}>{p.display}</a></span>)}</p>
      </div>
      <div>
        <h2 className="text-lg">Email</h2>
        <a href={`mailto:${company.email}`} className={`${link} mt-1.5`}>{company.email}</a>
      </div>
    </div>
  </section>
);
