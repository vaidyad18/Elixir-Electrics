import { ButtonLink } from '../components/common/Button';
import { PageHeader } from '../components/common/PageHeader';
import { SwitchSymbol } from '../components/common/SwitchSymbol';
import { SearchForm } from '../components/navigation/SearchForm';
import { paths } from '../routes/paths';

export const NotFound = () => (
  <>
    <PageHeader title="Page not found" trail={[{ label: 'Page not found' }]}>
      <p>There is no page at this address. It may have moved when the site was rebuilt.</p>
    </PageHeader>
    <section className="shell flex flex-col pb-14 xs:flex-row xs:gap-10 md:gap-20 md:pb-24">
      {/* An open contact: nothing is connected here. */}
      <SwitchSymbol kind="mcb" state="open" className="h-36 w-auto shrink-0 self-start xs:h-60 text-green md:h-96" />
      <div className="min-w-0 grow pt-8 xs:pt-14 md:pt-20">
        <div className="max-w-xl"><SearchForm /></div>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink arrow to={paths.products}>View products</ButtonLink>
          <ButtonLink to={paths.home} variant="outline">Go to the homepage</ButtonLink>
        </div>
      </div>
    </section>
  </>
);
