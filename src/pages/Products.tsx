import { useSearchParams } from 'react-router';
import { Button } from '../components/common/Button';
import { SwitchSymbol } from '../components/common/SwitchSymbol';
import { PageHeader } from '../components/common/PageHeader';
import { ProductGrid } from '../components/products/ProductGrid';
import { categories, getCategory } from '../data/categories';
import { deviceKind } from '../data/images';
import { products } from '../data/products';
import { useHydrated } from '../hooks/useHydrated';
import { filterProducts } from '../lib/filterProducts';

export const Products = () => {
  const [params, setParams] = useSearchParams();
  const hydrated = useHydrated();
  const query = hydrated ? (params.get('q') ?? '') : '';
  const category = hydrated ? getCategory(params.get('category') ?? undefined) : undefined;
  const results = filterProducts(products, { query, category: category?.slug });

  const chooseCategory = (slug?: string) => {
    const next = new URLSearchParams(params);
    if (slug) next.set('category', slug);
    else next.delete('category');
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <PageHeader title="Products" trail={[{ label: 'Products' }]} tone="ink" devices={[{ key: 'mcb-2p', alt: '' }, { key: 'isolator-2p', alt: '' }]} />
      <section className="shell pt-8 pb-16 md:pt-12 md:pb-28">
        <div role="group" aria-label="Filter by category" data-scroller className="filter-row">
          {[undefined, ...categories].map((c) => (
            <button
              key={c?.slug ?? 'all'}
              type="button"
              aria-pressed={category?.slug === c?.slug}
              onClick={() => chooseCategory(c?.slug)}
              className="filter group"
            >
              <SwitchSymbol kind={c ? deviceKind(c.image.key) : 'mcb'} state={category?.slug === c?.slug ? 'closed' : 'auto'} className="h-9 w-auto" />
              {c?.name ?? 'All products'}
            </button>
          ))}
        </div>
        <div className="mt-6 mb-7 flex flex-wrap items-baseline gap-x-6 gap-y-1">
          <p role="status" className="text-steel">
            {results.length} {results.length === 1 ? 'product' : 'products'}
            {query && <> matching “{query}”</>}
          </p>
          {query && (
            <button type="button" className="text-link py-1" onClick={() => setParams(category ? { category: category.slug } : {})}>Clear search</button>
          )}
        </div>
        <h2 className="sr-only">Product list</h2>
        {results.length ? (
          <ProductGrid products={results} eagerCount={4} />
        ) : (
          <div className="border-t-2 border-ink py-14">
            <SwitchSymbol kind="mcb" state="open" className="mb-6 h-28 w-auto text-green" />
            <p className="title font-semibold">No products match</p>
            <p className="mt-2">Try a shorter term such as “RCCB” or “isolator”, or go back to the full list.</p>
            <Button className="mt-6" onClick={() => setParams({})}>Show all products</Button>
          </div>
        )}
      </section>
    </>
  );
};
