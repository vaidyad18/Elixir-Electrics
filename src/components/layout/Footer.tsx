import { Link, useLocation } from 'react-router';
import { categories } from '../../data/categories';
import { company, profile } from '../../data/company';
import { footerNavigation } from '../../data/navigation';
import { paths } from '../../routes/paths';
import { EnquiryForm } from '../forms/EnquiryForm';
import { SplitHeading } from '../motion/SplitHeading';
import { ContactStrip } from './ContactStrip';

/** Pages whose main content is already a form do not repeat one in the footer. */
const pagesWithForm: string[] = [paths.contact, paths.distributorship, paths.priceList];

const NavColumn = ({ title, links }: { title: string; links: { label: string; to: string }[] }) => (
  <nav aria-label={title}>
    <h2 className="text-lg">{title}</h2>
    <ul className="mt-2 text-base">
      {links.map((l) => (
        <li key={l.to}><Link to={l.to} className="block py-1 leading-snug text-white/80 underline-offset-4 transition-transform duration-300 hover:translate-x-1.5 hover:text-white">{l.label}</Link></li>
      ))}
    </ul>
  </nav>
);

export const Footer = () => {
  const { pathname } = useLocation();
  const showForm = !pagesWithForm.includes(pathname.replace(/\/+$/, ''));
  return (
    <footer>
      <ContactStrip />
      <div className="on-dark bg-ink text-white">
        <div className="shell pt-10">
          <SplitHeading as="p" className="footer-name">{company.name}</SplitHeading>
        </div>
        <div className={`shell grid gap-x-8 gap-y-10 py-8 xl:gap-x-10 xs:grid-cols-2 ${showForm ? 'lg:grid-cols-[1.25fr_0.7fr_1fr_1.35fr]' : 'lg:grid-cols-[1.6fr_1fr_1fr]'}`}>
          <div className="xs:col-span-2 lg:col-span-1">
            <h2 className="text-lg">About industry</h2>
            <p className="mt-2 max-w-[62ch] text-base leading-normal text-white/80">{profile}</p>
            <Link to={paths.about} className="text-link mt-2 inline-block py-1.5 font-semibold">Read more about us</Link>
          </div>
          <NavColumn title="Useful links" links={footerNavigation} />
          <NavColumn title="Categories" links={categories.map((c) => ({ label: c.name, to: paths.category(c.slug) }))} />
          {showForm && (
            <section aria-labelledby="quick-enquiry" className="footer-form xs:col-span-2 lg:col-span-1">
              <h2 id="quick-enquiry" className="mb-3 text-lg">Quick enquiry</h2>
              <EnquiryForm key={pathname} kind="quick" submitLabel="Get a free quote" />
            </section>
          )}
        </div>
        <div className="border-t border-white/20">
          <div className="shell flex flex-wrap items-center gap-x-8 gap-y-2 py-3 text-[0.9375rem] text-white/80">
            <p className="mr-auto">© {company.shortName} 2019–{new Date().getFullYear()}. All rights reserved.</p>
            {company.social.map((s) => <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="py-1.5 hover:text-white hover:underline">{s.name}</a>)}
            <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="py-1.5 hover:text-white hover:underline">WhatsApp</a>
            <a href="#top" className="py-1.5 hover:text-white hover:underline">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
