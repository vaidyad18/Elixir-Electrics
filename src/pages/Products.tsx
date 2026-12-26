import { useSearchParams } from 'react-router';
import { Button } from '../components/common/Button';
import { PageHeader } from '../components/common/PageHeader';
import { ProductGrid } from '../components/products/ProductGrid';
import { categories, getCategory } from '../data/categories';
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
      <PageHeader title="Products" trail={[{ label: 'Products' }]} />
      <section className="shell pt-8 pb-10 md:pt-10 md:pb-20">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {[undefined, ...categories].map((c) => (
            <button
              key={c?.slug ?? 'all'}
              type="button"
              aria-pressed={category?.slug === c?.slug}
              onClick={() => chooseCategory(c?.slug)}
              className="min-h-11 rounded-sm border border-steel/60 px-4 py-2 text-base leading-tight hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
            >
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
          <div className="border-t border-line py-14">
            <p className="text-2xl font-semibold">No products match</p>
            <p className="mt-2">Try a shorter term such as “RCCB” or “isolator”, or go back to the full list.</p>
            <Button className="mt-6" onClick={() => setParams({})}>Show all products</Button>
          </div>
        )}
      </section>
    </>
  );
};
