import { Link } from 'react-router';

export interface Crumb { label: string; to?: string }

export const Breadcrumbs = ({ trail }: { trail: Crumb[] }) => (
  <nav aria-label="Breadcrumb">
    <ol className="flex flex-wrap items-center gap-x-2 text-[0.9375rem] text-steel">
      {[{ label: 'Home', to: '/' }, ...trail].map((c, i, all) => (
        <li key={c.label} className="flex items-center gap-x-2">
          {i > 0 && <span aria-hidden="true">/</span>}
          {c.to && i < all.length - 1 ? (
            <Link to={c.to} className="py-1 underline-offset-4 hover:text-ink hover:underline">{c.label}</Link>
          ) : (
            <span aria-current="page" className="py-1 text-ink">{c.label}</span>
          )}
        </li>
      ))}
    </ol>
  </nav>
);
