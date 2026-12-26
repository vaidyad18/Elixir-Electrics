import { Link } from 'react-router';
import { categories } from '../../data/categories';
import { products } from '../../data/products';
import { paths } from '../../routes/paths';

const Column = ({ title, to, links }: { title: string; to: string; links: { label: string; to: string }[] }) => (
  <div>
    <Link to={to} className="text-link text-lg font-semibold">{title}</Link>
    <ul className="mt-3 grid gap-x-10 sm:grid-cols-2">
      {links.map((l) => (
        <li key={l.to}>
          <Link to={l.to} className="block py-1.5 text-base leading-snug underline-offset-4 hover:underline">{l.label}</Link>
        </li>
      ))}
    </ul>
  </div>
);

export const ProductsMenu = () => (
  <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
    <Column title="All products" to={paths.products} links={products.map((p) => ({ label: p.name, to: paths.product(p.slug) }))} />
    <Column title="All categories" to={paths.categories} links={categories.map((c) => ({ label: c.name, to: paths.category(c.slug) }))} />
  </div>
);
