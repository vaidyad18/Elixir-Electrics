import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router';
import { renderHead } from '../lib/seo';

/** On client navigation: update the document head, scroll to the top and move focus to the new page. */
export function usePageEffects() {
  const { pathname } = useLocation();
  const previous = useRef(pathname);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove());
    document.head.insertAdjacentHTML('beforeend', renderHead(pathname));
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname]);
}
