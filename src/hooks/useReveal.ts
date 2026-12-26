import { useCallback } from 'react';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let observer: IntersectionObserver | undefined;

/**
 * One shared observer. The first report decides: elements already on screen are left alone, elements further down
 * the page are set to "wait" (hidden by CSS) and to "in" when they arrive. Prerendered HTML therefore never hides
 * content, with or without JavaScript.
 */
const getObserver = () =>
  (observer ??= new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const el = target as HTMLElement;
        if (isIntersecting) {
          el.dataset.reveal = 'in';
          observer?.unobserve(el);
        } else el.dataset.reveal = 'wait';
      }
    },
    // The area reaches far above the window, so elements jumped over by a fast scroll count as arrived.
    { rootMargin: '1000000px 0px -10% 0px' },
  ));

export const useReveal = <T extends HTMLElement>() =>
  useCallback((el: T | null) => {
    if (!el || !('IntersectionObserver' in window) || reduced()) return;
    const io = getObserver();
    io.observe(el);
    return () => io.unobserve(el);
  }, []);
