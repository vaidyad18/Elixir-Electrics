import { Search } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { paths } from '../../routes/paths';

export const SearchForm = ({ onSubmitted, autoFocus }: { onSubmitted?: () => void; autoFocus?: boolean }) => {
  const id = useId();
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `${paths.products}?q=${encodeURIComponent(q)}` : paths.products);
    setQuery('');
    onSubmitted?.();
  };

  return (
    <form role="search" onSubmit={onSubmit} className="flex">
      <label htmlFor={id} className="sr-only">Search products</label>
      <input id={id} type="search" value={query} autoFocus={autoFocus} onChange={(e) => setQuery(e.target.value)} placeholder="Search products" className="field min-w-0 border-r-0" />
      <button type="submit" aria-label="Search" className="flex w-13 shrink-0 items-center justify-center bg-ink text-white hover:bg-ink-deep">
        <Search aria-hidden="true" className="size-5" />
      </button>
    </form>
  );
};
