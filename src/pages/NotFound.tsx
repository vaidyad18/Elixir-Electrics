import { ButtonLink } from '../components/common/Button';
import { PageHeader } from '../components/common/PageHeader';
import { SearchForm } from '../components/navigation/SearchForm';
import { paths } from '../routes/paths';

export const NotFound = () => (
  <>
    <PageHeader title="Page not found" trail={[{ label: 'Page not found' }]}>
      <p>There is no page at this address. It may have moved when the site was rebuilt.</p>
    </PageHeader>
    <section className="shell py-14 md:py-20">
      <div className="max-w-xl"><SearchForm /></div>
      <div className="mt-6 flex flex-wrap gap-3">
        <ButtonLink to={paths.products}>View products</ButtonLink>
        <ButtonLink to={paths.home} variant="outline">Go to the homepage</ButtonLink>
      </div>
    </section>
  </>
);
