import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import logo from '../../assets/images/vsafe-logo.webp';
import { company } from '../../data/company';
import { mainNavigation } from '../../data/navigation';
import { useEnquiry } from '../../hooks/useEnquiry';
import { Button } from '../common/Button';
import { ProductsMenu } from './ProductsMenu';
import { SearchForm } from './SearchForm';

const item = 'nav-item flex h-full items-center text-base font-medium';

export const Header = () => {
  const { openEnquiry } = useEnquiry();
  const { pathname } = useLocation();
  const [panel, setPanel] = useState<'products' | 'search' | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const productsActive = /^\/(products|categories)/.test(pathname);
  const toggle = (name: 'products' | 'search') => setPanel((p) => (p === name ? null : name));

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setPanel(null);
      headerRef.current?.querySelector<HTMLElement>(`[aria-controls="${panel}-panel"]`)?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setPanel(null);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [panel]);

  const closeDrawer = () => drawerRef.current?.close();
  const closeOnLink = (close: () => void) => (e: MouseEvent) => {
    if ((e.target as Element).closest('a')) close();
  };

  return (
    <>
      <section aria-label="Contact shortcuts" className="on-dark hidden bg-ink text-white lg:block">
        <div className="shell flex h-10 items-center gap-8 text-[0.9375rem]">
          {company.phones.map((p) => <a key={p.href} href={p.href} className="underline-offset-4 hover:underline">{p.display}</a>)}
          <a href={`mailto:${company.email}`} className="underline-offset-4 hover:underline">{company.email}</a>
          <a href={company.whatsapp} target="_blank" rel="noopener noreferrer" className="ml-auto underline-offset-4 hover:underline">WhatsApp</a>
        </div>
      </section>
      <header ref={headerRef} className="site-header sticky top-0 z-30 border-b border-line bg-white">
        <div className="shell flex h-18 items-center gap-8 lg:h-20">
          <Link to="/" aria-label={`V-Safe by ${company.name}, home`} className="shrink-0">
            <img src={logo} width={348} height={100} alt="V-Safe" className="h-9 w-auto lg:h-10" />
          </Link>
          <nav aria-label="Main" className="ml-auto hidden h-full lg:block">
            <ul className="flex h-full gap-6 xl:gap-8" onClick={closeOnLink(() => setPanel(null))}>
              {mainNavigation.map((n) => (
                <li key={n.to} className="h-full">
                  {n.hasMenu ? (
                    <button type="button" aria-expanded={panel === 'products'} aria-controls="products-panel" onClick={() => toggle('products')} data-active={productsActive || undefined} className={`${item} gap-1`}>
                      {n.label}
                      <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-300 ${panel === 'products' ? 'rotate-180' : ''}`} />
                    </button>
                  ) : (
                    <NavLink to={n.to} end className={item}>{n.label}</NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-1 lg:ml-0 lg:gap-3">
            <button type="button" aria-label="Search products" aria-expanded={panel === 'search'} aria-controls="search-panel" onClick={() => toggle('search')} className="flex size-11 items-center justify-center hover:bg-panel">
              <Search aria-hidden="true" className="size-5" />
            </button>
            <div className="hidden lg:block"><Button onClick={() => openEnquiry()}>Enquiry</Button></div>
            <button type="button" aria-label="Open menu" onClick={() => { setPanel(null); drawerRef.current?.showModal(); }} className="-mr-2 flex size-11 items-center justify-center hover:bg-panel lg:hidden">
              <Menu aria-hidden="true" />
            </button>
          </div>
        </div>
        <div id="products-panel" hidden={panel !== 'products'} onClick={closeOnLink(() => setPanel(null))} className="menu-panel absolute inset-x-0 top-full border-b border-line bg-white">
          <div className="shell py-9"><ProductsMenu preview /></div>
        </div>
        <div id="search-panel" hidden={panel !== 'search'} className="menu-panel absolute inset-x-0 top-full border-b border-line bg-white">
          <div className="shell max-w-3xl py-6">{panel === 'search' && <SearchForm autoFocus onSubmitted={() => setPanel(null)} />}</div>
        </div>
        <div aria-hidden="true" className="read-progress absolute inset-x-0 -bottom-px h-[3px] bg-lime" />
      </header>

      <dialog
        ref={drawerRef}
        aria-label="Menu"
        onClick={(e) => { if (e.target === e.currentTarget) closeDrawer(); else closeOnLink(closeDrawer)(e); }}
        className="drawer m-0 ml-auto h-dvh max-h-none w-[min(24rem,100%)] max-w-none overflow-y-auto bg-white p-0 text-ink lg:hidden"
      >
        <div className="flex h-18 items-center justify-between border-b border-line px-5">
          <span className="text-lg font-semibold">Menu</span>
          <button type="button" aria-label="Close menu" onClick={closeDrawer} className="-mr-2 flex size-11 items-center justify-center hover:bg-panel"><X aria-hidden="true" /></button>
        </div>
        <nav aria-label="Mobile" className="px-5 pt-5 pb-10">
          <SearchForm onSubmitted={closeDrawer} />
          <ul className="mt-4">
            {mainNavigation.map((n) => (
              <li key={n.to} className="border-b border-line">
                {n.hasMenu ? (
                  <details open={productsActive}>
                    <summary className="flex items-center justify-between py-3.5 text-xl font-medium [&::-webkit-details-marker]:hidden">
                      {n.label}<ChevronDown aria-hidden="true" className="size-5" />
                    </summary>
                    <div className="pb-6"><ProductsMenu /></div>
                  </details>
                ) : (
                  <NavLink to={n.to} end className={({ isActive }) => `block py-3.5 text-xl font-medium ${isActive ? 'text-green' : ''}`}>{n.label}</NavLink>
                )}
              </li>
            ))}
          </ul>
          <Button className="mt-7 w-full" onClick={() => { closeDrawer(); openEnquiry(); }}>Enquiry</Button>
          <p className="mt-6 grid gap-1">
            {company.phones.map((p) => <a key={p.href} href={p.href} className="py-1.5">{p.display}</a>)}
            <a href={`mailto:${company.email}`} className="py-1.5">{company.email}</a>
          </p>
        </nav>
      </dialog>
    </>
  );
};
