import { PageHeader } from '../components/common/PageHeader';
import { company } from '../data/company';

/** The original pages carried a heading and no text. Legal wording has to come from the company, so none is written here. */
export const Legal = ({ title }: { title: string }) => (
  <>
    <PageHeader title={title} trail={[{ label: title }]} />
    <section className="shell py-14 md:py-20">
      <p className="lead max-w-[52ch]">
        The text of this page has not been published yet. For any question about it, write to{' '}
        <a href={`mailto:${company.email}`} className="text-link">{company.email}</a> or call{' '}
        <a href={company.phones[0].href} className="text-link">{company.phones[0].display}</a>.
      </p>
    </section>
  </>
);
